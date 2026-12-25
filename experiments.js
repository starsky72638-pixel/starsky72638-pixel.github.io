(() => {
  const el = id => document.getElementById(id);
  const steps = [...document.querySelectorAll("[data-step]")];
  const samples = [...document.querySelectorAll("[data-example]")];
  const file = el("photo"), preview = el("stage-image"), output = el("prediction");
  const feedback = el("feedback"), next = el("advance"), choose = el("choose");
  const hints = ["", "绿色框为候选车牌区域。", "观察校正后的字符基线。", "核对首尾字符是否保留完整。",
    "白色为前景笔画。", "检查各字符切片，再点击下一步进行匹配。"];
  let index = 0, worker, busy=false;
  const history = [];
  function controls() {
    for (const b of steps) {
      const n = Number(b.dataset.step);
      b.disabled = busy || !index || n > index + 1;
      if (n === index) b.setAttribute("aria-current","step");
      else b.removeAttribute("aria-current");
    }
    next.disabled = busy || !index || index >= 6;
    choose.disabled = busy;
    for (const b of samples) b.disabled = busy;
    el("picture").setAttribute("aria-busy",String(busy));
  }
  function clear() {
    worker?.terminate();
    worker=null;busy=false;
    index=0;history.length=0;
    file.value="";
    preview.width=preview.height=1;
    preview.hidden=output.hidden=true;
    output.textContent=feedback.textContent="";
    el("sample-list").hidden=false;
    el("stage-title").textContent="选择一张图片开始识别";
    controls();
  }
  function show(data) {
    index=data.step;
    el("sample-list").hidden=true;
    const title=steps[index-1].textContent;
    el("stage-title").textContent=index+" / 6　"+title;
    preview.width=data.width;preview.height=data.height;
    const rgba=new Uint8ClampedArray(data.pixels.buffer);
    preview.getContext("2d").putImageData(new ImageData(rgba,data.width,data.height),0,0);
    preview.setAttribute("aria-label",title);
    preview.hidden=false;
    output.hidden=index!==6;
    output.textContent=index===6?data.number:"";
    feedback.textContent=index===6?"匹配分数　"+data.scores.join(" · ")+"　请核对原图":hints[index];
    controls();
  }
  function fail(message) {
    clear();
    feedback.textContent=message;
  }
  function go(n,source) {
    if (busy || n<1 || n>6 || n>index+1) return;
    if(history[n]) { show(history[n]); return; }
    busy=true;
    controls();
    feedback.textContent=n===1?"正在加载本地识别引擎并定位车牌…":"正在处理…";
    worker.postMessage({step:n,source});
  }
  function start(item) {
    clear();
    if(location.protocol==="file:") return fail("请在 IDE 运行 run_ide.py，或通过网站访问此实验。");
    if(!window.Worker || !window.WebAssembly) return fail("浏览器不支持 WebAssembly，请使用新版浏览器。");
    try {
      worker=new Worker("plate/worker.js");
      worker.onerror=()=>fail("加载失败，请检查网络后重试。");
      worker.onmessage=({data})=>{
        if(data.error) return fail(data.error);
        busy=false;history[data.step]=data;
        if(data.step===6) {worker.terminate();worker=null;}
        show(data);
      };
      go(1,item);
    } catch {fail("无法启动本地识别引擎。");}
  }
  for(const b of steps) b.onclick=()=>go(+b.dataset.step);
  for(const b of samples) b.onclick=()=>start(b.dataset.example);
  choose.onclick=()=>file.click();
  file.onchange=()=>{if(file.files[0]) start(file.files[0]);};
  next.onclick=()=>go(index+1);
  el("leave").onclick=clear;
  addEventListener("pagehide",clear);
  clear();
})();
