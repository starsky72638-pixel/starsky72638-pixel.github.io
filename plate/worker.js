// The only network reads are the static engine and the two bundled samples.
let engine;
async function wasm() {
  if (!engine) {
    importScripts("platevision.js");
    engine = await PlateVision({printErr: () => {}});
  }
  return engine;
}

async function preparePhoto(source) {
  let file = source;
  if (typeof source === "string") {
    if (!["01","02"].includes(source)) throw Error("无效的示例。");
    const response = await fetch("./"+source+".jpg");
    if (!response.ok) throw Error("示例图片暂时无法加载，请选择本机图片。");
    file = await response.blob();
  }
  if (!file.size || file.size>6291456) throw Error("请选择不超过 6 MB 的图片。");
  const header = new Uint8Array(await file.slice(0,12).arrayBuffer());
  const native = (header[0]===255 && header[1]===216) || (header[0]===137 && header[1]===80);
  const fallback = (header[0]===66 && header[1]===77) ||
    (String.fromCharCode(...header.slice(8,12))==="WEBP");
  if(!native && !fallback) throw Error("请选择 JPG、PNG、BMP 或 WebP 图片。");
  let bitmap;
  try {bitmap = await createImageBitmap(file);}
  catch {throw Error("图片损坏或浏览器无法读取，请重新选择。");}
  const {width:w,height:h}=bitmap;
  try {
    if(w*h>12000000 || Math.max(w,h)>6000 || Math.min(w,h)<32)
      throw Error("请使用 1200 万像素以内、边长 32 至 6000 像素的照片。");
    if(!native) {
      const canvas = new OffscreenCanvas(w,h);
      canvas.getContext("2d").drawImage(bitmap,0,0);
      file = await canvas.convertToBlob({type:"image/png"});
      if(file.size>6291456) throw Error("转换后的图片超过 6 MB，请改用 JPEG。");
    }
  } finally {bitmap.close();}
  return new Uint8Array(await file.arrayBuffer());
}

const errors = {order:"请重新选择图片并按顺序操作。",detect:"未定位到车牌，请换一张清晰的车辆照片。",
  correct:"无法矫正，请换一张车牌边缘清楚的照片。",segment:"字符分割失败，请换一张图片。",
  templates:"模板加载失败，请重新加载页面。",recognize:"未能匹配字符。"};
let busy=false;
self.onmessage=async ({data:{step,source}})=>{
  if (busy) return;
  busy=true;
  try {
    if(step===1) {
      const bytes=await preparePhoto(source);
      const m=await wasm();
      const ptr=m._malloc(bytes.length);
      if(!ptr) throw Error("可用内存不足，请尝试更小的图片。");
      try {
        m.HEAPU8.set(bytes,ptr);
        if(!m._loadPhoto(ptr,bytes.length)) throw Error("无法解码该图片。");
      } finally {m._free(ptr);}
    }
    const m=await wasm();
    const data=JSON.parse(m.UTF8ToString(m._advance(step)));
    if(data.error) throw Error(errors[data.error] || "这一步未能完成，请重新选择图片。");
    const pos=m._pixels(), size=data.width*data.height*4;
    const pixels=m.HEAPU8.slice(pos,pos+size);
    self.postMessage({...data,step,pixels},[pixels.buffer]);
  } catch(err) {
    self.postMessage({error:err instanceof Error && /[一-龥]/.test(err.message) ? err.message : "浏览器识别引擎加载失败，请刷新或切换到新版浏览器。"});
  } finally {busy=false;}
};
