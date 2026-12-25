(() => {
  const root = document.querySelector("#articles");
  const params = new URLSearchParams(location.search);
  const all = blogIndex.slice().reverse();
  const byId = id => all.find(a => a.id === id);
  const views = {featured:"精选文章",timeline:"成长时间线",topics:"技术分类",all:"全部文章"};
  const tags = [...new Set(blogIndex.flatMap(a => a.tags))];
  const view = Object.hasOwn(views,params.get("view")) ? params.get("view") : "featured";
  const topic = tags.includes(params.get("tag")) ? params.get("tag") : "";
  const query = params.get("q") || "";
  const esc = encodeText;
  function url(values) {
    const p = new URLSearchParams();
    for (const [k,v] of Object.entries(values)) if(v) p.set(k,v);
    return "posts.html?" + esc(p.toString());
  }
  const currentList = () => ({view,tag:topic,q:query});
  const toArticle = id => url({...currentList(),id});
  const tagLink = t => '<a class="pill" href="'+url({view:"topics",tag:t})+'">'+t+'</a>';
  function row(a, i, timeline) {
    const note = milestones[a.id];
    return `<a class="entry" href="${toArticle(a.id)}">
      <div>${timeline?'<small>第 '+(i+1)+' 站 · '+note.stage+'</small>':''}
      <strong>${esc(a.title)}</strong>${timeline?'<p>'+note.intro+'</p>':''}</div>
      <span>${a.tags.join(" · ")}</span><b>↗</b></a>`;
  }
  function listing() {
    const items = view==="featured" ? featuredIds.map(byId) :
      view==="timeline" ? blogIndex.filter(a=>milestones[a.id]) :
      view==="topics" ? all.filter(a=>!topic||a.tags.includes(topic)) :
      all.filter(a=>[a.title,a.keywords,...a.tags].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
    root.innerHTML = `<div class="skybook">
      <div><small>刘嘉豪　/　开发手记</small><h1>技术博客</h1>
      <p>从第一个 Java 窗口，到能记住对话的智能体。</p>
      <a href="posts.html?view=timeline">沿着 10 个节点回看成长 →</a></div>
      <div class="orbit" aria-hidden="true"><b>${all.length}</b><span>篇文章</span></div></div>
      <div class="shelf">${Object.entries(views).map(([k,v])=>'<a aria-current="'+(view===k?'page':'false')+'" href="posts.html?view='+k+'">'+v+'</a>').join('')}</div>
      ${view==="topics"?'<div class="topics">'+["",...tags].map(t=>'<a class="pill" aria-current="'+(topic===t?'page':'false')+'" href="'+url({view,tag:t})+'">'+(t||"全部")+' · '+all.filter(a=>!t||a.tags.includes(t)).length+'</a>').join("")+'</div>':''}
      ${view==="all"?'<form class="lookup" action="posts.html"><input type="hidden" name="view" value="all"><input name="q" type="search" aria-label="搜索博客" placeholder="查找标题或技术关键词" value="'+esc(query)+'"><button>查找</button></form>':''}
      <div class="count">${topic||views[view]}　/　${items.length} 篇 <a href="https://blog.csdn.net/lalalalom?type=blog" target="_blank" rel="noopener">CSDN 主页 ↗</a></div>
      <div class="${view==='featured'?'cards':view==='timeline'?'trail':'catalog'}">${items.map((a,i)=>{
        if(view!=='featured') return row(a,i,view==='timeline');
        const intro = a.intro ?? milestones[a.id].intro;
        return `<a class="pick" href="${toArticle(a.id)}"><small>0${i+1}　 /　${a.tags[0]}</small>
          <strong>${esc(a.title)}</strong><p>${esc(intro)}</p><b>阅读 →</b></a>`;
      }).join('') || '<p>没有匹配的文章。<a href="posts.html?view=all">清除查询 →</a></p>'}</div>`;
  }
  // Only construct inert, known article elements. Original strings never enter innerHTML.
  const allowed = new Set("DIV P SPAN STRONG H3 H4 A OL LI UL CODE BR HR I FONT FIGURE FIGCAPTION TABLE TR TH TD H2 ASIDE SUB SUP".split(" "));
  function restore(n) {
    if (typeof n === "string") return document.createTextNode(n);
    const [tag,value,alt] = n;
    if (tag === "IMG") {
      const img = document.createElement("img");
      img.src = "blog-images/"+encodeURIComponent(value.split("/").pop());
      img.alt = alt; img.loading = "lazy";
      return img;
    }
    if(tag==="PRE") {
      const pre=document.createElement("pre");
      const code=document.createElement("code");
      code.textContent=value;
      pre.append(code);
      return pre;
    }
    if (tag==="EQUATION") {
      const line=document.createElement("div");
      line.className="mathline";
      line.append(restore(["I",value]));
      return line;
    }
    if (!allowed.has(tag)) throw Error("未知正文节点");
    const el=document.createElement(tag);
    for(const child of value) el.append(restore(child));
    return el;
  }
  function reading(a) {
    const note=milestones[a.id];
    const source = id => "https://blog.csdn.net/lalalalom/article/details/"+id;
    const chapters = a.parts || [a];
    document.title=a.title+" · 刘嘉豪";
    const path=note?blogIndex.filter(x=>milestones[x.id]):blogIndex;
    const i=path.indexOf(a);
    const adjacent=(x,label)=>x?'<a href="'+toArticle(x.id)+'">'+label+'<br>'+esc(x.title)+'</a>':'<span></span>';
    root.innerHTML=`<div class="reader">
      <div class="readerbar"><a href="${url(currentList())}">← ${views[view]}</a>
      ${note?'<button id="mode" aria-pressed="true">只看原文</button>':''}</div>
      <div class="byline">${a.tags.map(tagLink).join(" ")}</div>
      <h1>${esc(a.title)}</h1>
      <div class="source">刘嘉豪　·　${a.lab ? "个人实验记录" : `${a.parts ? "三章合订" : `<a href="${source(a.id)}" target="_blank" rel="noopener">CSDN 原文 ↗</a>`}　·　<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>`}</div>
      ${note?`<aside class="supplement"><small>阅读补充 · 流程图</small>
      <h3>${note.stage}</h3><p>${note.intro}</p><ol class="flow">${note.flow.map(x=>'<li>'+x+'</li>').join("")}</ol>
      <a href="#experiment">跳到文后实验 ↓</a></aside>`:''}
      ${a.parts ? `<div class="chapters" aria-label="本篇目录">${a.parts.map((part,i)=>
        `<a href="#part-${part.id}"><b>0${i+1}</b> ${esc(part.label)}</a>`).join("")}</div>` : ""}
      <article id="original"></article>
      ${note?`<aside class="supplement" id="experiment"><small>阅读补充 · 独立代码示例</small><h3>${note.demo}</h3>
      ${decisionGraphic(a.id)}<pre><code>${esc(note.code)}</code></pre><p>${note.explain}</p></aside>`:''}
      <div class="count">${note?"成长时间线":"全部文章"}　/　${i+1} · ${path.length}<a href="#articles">回到顶部 ↑</a></div>
      <div class="adjacent">${adjacent(path[i-1],"← 上一篇")}${adjacent(path[i+1],"下一篇 →")}</div></div>`;
    const original = document.querySelector("#original");
    chapters.forEach((part,index)=>{
      if(a.parts){
        const heading = document.createElement("div");
        heading.className = "chapter";
        heading.id = "part-"+part.id;
        heading.innerHTML = `<h3>0${index+1}　${esc(part.label)}</h3><a target="_blank" rel="noopener" href="${source(part.id)}">CSDN 原文 ↗</a>`;
        original.append(heading);
      }
      const body = restore((a.lab ? labPosts : blogArchive).find(x=>x.id===part.id).tree);
      body.dataset.source = part.id;
      original.append(body);
    });
    if(a.lab) {
      original.classList.add("lab");
      const menu=document.createElement("details");
      const label=document.createElement("summary");
      label.textContent="章节与附录";
      menu.append(label);
      original.querySelectorAll("h2,h3").forEach((heading,index)=>{
        heading.id="section-"+index;
        const link=document.createElement("a");
        link.href="#"+heading.id;
        link.textContent=heading.textContent;
        menu.append(link);
      });
      original.prepend(menu);
      for(const img of original.querySelectorAll("figure img")){
        const link=document.createElement("a");
        link.href=img.src;
        link.target="_blank";
        link.rel="noopener";
        img.replaceWith(link);
        link.append(img);
      }
    }
    if(note) {
      const toggle=document.querySelector("#mode");
      function mode(original) {
        for(const block of root.querySelectorAll(".supplement")) block.hidden=original;
        toggle.textContent=original?"显示补充":"只看原文";
        toggle.setAttribute("aria-pressed",String(!original));
      }
      mode(localStorage.getItem("blog-original")==="1");
      toggle.onclick=()=>{
        const original=toggle.getAttribute("aria-pressed")==="true";
        mode(original);
        localStorage.setItem("blog-original",original?"1":"0");
        if(original&&location.hash==="#experiment") history.replaceState(null,"",location.pathname+location.search);
      };
    }
  }
  const requested=params.get("id");
  const series=all.find(a=>a.parts?.some(p=>p.id===requested));
  const a=series || byId(requested);
  if(series) {
    params.set("id",series.id);
    location.replace("posts.html?"+params.toString()+"#part-"+requested);
    return;
  }
  if(a) reading(a); else listing();
})();
