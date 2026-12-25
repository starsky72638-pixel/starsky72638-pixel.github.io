// 各页面共用顶部导航，直接打开本地文件也可以切换。
const sections = {"home":"首页","projects":"项目作品","posts":"技术博客","experiments":"趣味实验","journey":"经历荣誉","life":"大学生活","about":"关于我"};
const current = document.body.dataset.page;
const fileFor = key => (key === 'home' ? 'index' : key) + '.html';
const header = document.querySelector('header');
header.innerHTML = `<div class="top">
<a class="brand" href="index.html" aria-label="刘嘉豪 首页"><svg viewBox="0 0 28 24" width="44" shape-rendering="crispEdges"><path fill="#152b4b" d="M11 1h6v4h2v3h6v2h2v4h-3v3h-2v6h-6v-2h-4v2H6v-6H4v-3H1v-4h2V8h6V5h2z"/><path fill="#ffb72b" d="M12 3h4v3h2v4h7v3h-3v2h-2v6h-3v-2h-6v2H8v-6H6v-2H3v-3h7V6h2z"/><path fill="#ffe466" d="M12 3h4v4h1v3h6v2h-3v2h-2v3h-8v2H8v-5H6v-2H3v-2h7V6h2z"/><path fill="#172941" d="M11 11h2v4h-2zm5 0h2v4h-2z"/><path fill="#fff9ca" d="M12 5h2v3h-2z"/></svg>刘嘉豪</a>
<nav aria-label="主导航"></nav>
<div class="tools">
<button id="search" title="搜索项目和文章（/）" aria-label="搜索"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg></button>
<button id="theme" title="切换昼夜" aria-label="切换昼夜"><svg viewBox="0 0 24 24"><path d="M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z"/></svg></button>
</div>
</div>`;
const shortLabels=['首页','项目','博客','实验','经历','生活','关于'];
document.querySelector("nav").innerHTML = Object.entries(sections).map(([key,title],i)=>
  `<a href="${fileFor(key)}" aria-label="${title}" ${current===key?'aria-current="page"':''}><span>${title}</span><b>${shortLabels[i]}</b></a>`
).join('');
if(current==='home' && Object.hasOwn(sections,location.hash.slice(1)) && location.hash!=='#home'){
 location.replace(fileFor(location.hash.slice(1)));
}
document.body.insertAdjacentHTML('beforeend',`<dialog aria-label="内容详情"><div class="dialogbar"><span>刘嘉豪</span><button aria-label="关闭" id="close">×</button></div><div id="detail"></div></dialog>`);
