// Page-specific content and shared project, article and search dialogs.
const encodeText = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const dialog = $("dialog"),
  detail = $("#detail");
const link = (url, title) =>
  '<a class="btn" target="_blank" rel="noopener" href="' +
  encodeText(url) +
  '">' +
  title +
  " ↗</a>";
const imageTag = (url, alt) =>
  url
    ? '<img class="art" src="' +
      encodeText(url) +
      '" alt="' +
      encodeText(alt) +
      '">'
    : "";
const art = (id) =>
  '<canvas class="art" width="240" height="108" aria-hidden="true" data-art="' +
  id +
  '"></canvas>';
function illustrate() {
  for (let node of document.querySelectorAll("[data-art]")) {
    if (node.dataset.painted) continue;
    node.dataset.painted = "1";
    let id = Number(node.dataset.art),
      prev = c,
      oldSeed = seed;
    c = node.getContext("2d");
    seed = id + 17;
    let g = c.createLinearGradient(0, 0, 0, 108);
    g.addColorStop(
      0,
      [
        "#3146a4",
        "#4bb8e6",
        "#ff9472",
        "#814cbe",
        "#066f86",
        "#6daee5",
        "#47308c",
      ][id],
    );
    g.addColorStop(
      1,
      [
        "#dbacfa",
        "#eafffc",
        "#ffe793",
        "#ffbad5",
        "#98ffe1",
        "#ffeeba",
        "#f89d96",
      ][id],
    );
    rect(0, 0, 240, 108, g);
    for (let i = 0; i < 40; i++) {
      let x = r(0, 238),
        y = r(0, 72);
      rect(x, y, 1, 1, "#fffde9");
      if (i % 6 === 0) {
        rect(x - 2, y, 5, 1, "#fffbe9");
        rect(x, y - 2, 1, 5, "#fffbe9");
      }
    }
    oval(184, 35, 18, 18, "#ffebb1");
    for (let x = 0; x < 240; x += 8) {
      let h = r(9, 31);
      rect(x, 108 - h, 9, h, "#3b4798");
      for (let j = 0; j < 3; j++) rect(x + 2 * j + 1, 111 - h, 1, 2, "#ffe49f");
    }
    if (id === 5) {
      rect(43, 46, 154, 49, "#e58e55");
      rect(40, 44, 160, 5, ink);
      rect(101, 29, 38, 66, "#f4b978");
      rect(99, 27, 42, 4, ink);
      for (let y = 0; y < 13; y++)
        rect(98 + y * 1.5, 26 - y, 44 - y * 3, 1, "#37476b");
      for (let i of [52, 69, 86, 149, 166, 183])
        for (let h of [57, 75]) rect(i, h, 7, 10, "#d1ecfc");
      oval(120, 47, 10, 10, "#fff3cd");
      rect(120, 39, 1, 9, ink);
      rect(120, 47, 5, 1, ink);
      rect(111, 72, 18, 23, ink);
      for (let i of [26, 211]) {
        rect(i, 55, 4, 45, ink);
        oval(i, 50, 14, 24, "#cc5525");
        oval(i - 2, 44, 12, 19, "#ffae38");
      }
      rect(0, 94, 240, 14, "#735566");
    } else if (id === 6) {
      for (let x = 0; x < 240; x++) {
        let h = round(80 + 10 * cos(x / 31));
        rect(x, h, 1, 108 - h, "#367369");
      }
      for (let x of [14, 48, 185, 216])
        for (let j = 0; j < 52; j++) {
          let w = round(j * 0.29);
          rect(x - w, 39 + j, w * 2 + 1, 1, "#193c5a");
        }
      for (let j = 0; j < 33; j++) {
        let w = round(j * 0.93);
        rect(113 - w, 58 + j, w * 2 + 1, 1, "#ffb444");
        rect(113 + w, 58 + j, 32, 1, "#e67647");
      }
      for (let j = 0; j < 22; j++)
        rect(112 - round(j * 0.58), 70 + j, round(j * 1.16) + 1, 1, "#59304f");
    } else if (id === 2) {
      for (let x = 0; x < 240; x += 17) {
        let h = round(r(15, 52));
        rect(x, 94 - h, 15, h, "#453e76");
        rect(x, 94 - h, 3, h, "#613b67");
        for (let i = x + 5; i < x + 14; i += 4)
          for (let j = 98 - h; j < 87; j += 6)
            if (rand() > 0.32) rect(i, j, 2, 3, "#ffc771");
      }
      rect(0, 89, 240, 19, ink);
      for (let i = 0; i < 12; i++) rect(i * 23, 100, 13, 2, "#fff9d2");
      rect(81, 72, 71, 16, ink);
      rect(93, 58, 36, 16, ink);
      rect(96, 61, 30, 14, "#aae4f9");
      rect(110, 61, 2, 13, ink);
      rect(84, 74, 65, 11, "#ffb521");
      rect(145, 76, 5, 4, "white");
      for (let k of [97, 136]) {
        oval(k, 87, 7, 7, ink);
        oval(k, 87, 3, 3, "#b7bfd1");
      }
    } else if (id === 1) {
      for (let [x, y, w] of [
        [60, 53, 116],
        [92, 23, 52],
      ]) {
        rect(x, y, w, 100 - y, "#2b628e");
        rect(x + 2, y + 2, w - 4, 96 - y, "#fffbea");
        for (let u = x + 6; u < x + w - 7; u += 10)
          for (let j = max(y + 5, 54); j < 90; j += 12)
            rect(u, j, 5, 7, "#69b9d1");
      }
      rect(113, 29, 10, 22, "#ff5057");
      rect(107, 35, 22, 10, "#ff5057");
      rect(109, 79, 18, 20, "#235b8d");
      for (let x of [58, 179]) {
        rect(x, 74, 3, 27, "#733d45");
        oval(x, 68, 9, 17, "#168463");
        oval(x - 3, 66, 6, 14, "#52c562");
      }
    } else {
      let x = id === 3 ? 83 : 120;
      if (id === 0 || id === 4) {
        rect(71, 20, 98, 64, ink);
        rect(74, 23, 92, 58, "#fff9d7");
        rect(79, 28, 82, 45, ink);
        rect(111, 83, 18, 9, ink);
        rect(95, 92, 50, 4, ink);
        rect(133, 76, 15, 2, "#6786b2");
      }
      if (id === 4) {
        for (let i = 0; i < 5; i++) {
          rect(
            87 + (i % 3) * 6,
            35 + i * 7,
            r(22, 56),
            3,
            ["#ffbc31", "#76f4db", "#fd8e86"][i % 3],
          );
        }
      } else {
        let y = id === 3 ? 50 : 37;
        rect(x - 20, y, 41, 29, ink);
        rect(x - 18, y + 2, 37, 25, "#ffefd3");
        rect(x - 15, y + 6, 31, 15, ink);
        rect(x, y - 6, 2, 7, ink);
        oval(x + 1, y - 6, 2, 2, "#ffae37");
        for (let dx of [-8, 6]) rect(x + dx, y + 10, 3, 7, "#6ef6ed");
        if (id === 3) {
          rect(111, 26, 52, 29, ink);
          rect(114, 29, 46, 23, "#fff6d1");
          rect(116, 51, 7, 6, "#fff6d1");
          for (let j = 0; j < 3; j++) rect(124 + j * 11, 38, 5, 5, ink);
        } else
          for (let dx of [-31, 29]) {
            rect(x + dx, y + 9, 3, 10, "#7affd6");
            rect(x + dx - 3, y + 12, 9, 3, "#7affd6");
          }
      }
    }
    c = prev;
    seed = oldSeed;
  }
}
function liveLink(p) {
  if (!p.site) return "";
  const tip = p.repo === "test-agent-platform" ? "工作台需访问密钥" : "仅供演示，不构成诊断";
  return '<a class="btn primary live" target="_blank" rel="noopener noreferrer" href="' +
    encodeText(p.site) + '" title="' + tip + '">访问网站 ↗</a>';
}
function card(p) {
  const id = projects.indexOf(p);
  const detailUrl = "#project/" + id;
  const destination = p.site
    ? 'href="' + encodeText(p.site) + '" target="_blank" rel="noopener noreferrer"'
    : 'href="' + detailUrl + '"';
  return '<article class="work"><a class="cover" ' + destination +
    ' aria-label="' + encodeText(p.name) + (p.site ? ' 在线访问' : ' 项目详情') + '">' +
    art(id) + '</a><div class="description"><strong><a ' + destination + '>' +
    encodeText(p.name) + ' ↗</a></strong><span>' + encodeText(p.summary) +
    '</span><small>' + encodeText(p.tech) + '</small><div class="actions">' +
    liveLink(p) + '<a class="more" href="' + detailUrl + '">项目详情 →</a></div></div></article>';
}
function rowLink(p) {
  return '<a class="post" href="#project/' + projects.indexOf(p) +
    '"><small>项目作品</small><strong>' + p.name + '</strong><b>↗</b></a>';
}
function filter(name) {
  $("#works").innerHTML = projects
    .filter((p) => name === "全部" || p.category === name)
    .map(card)
    .join("");
  for (let b of $("#filters").children)
    b.setAttribute("aria-pressed", b.textContent === name);
  illustrate();
}
if ($("#filters")) {
for (let tag of ["全部", ...new Set(projects.map((p) => p.category))]) {
  const btn = document.createElement("button");
  btn.textContent = tag;
  btn.onclick = () => filter(tag);
  $("#filters").append(btn);
}
filter("全部");
}
for (let [key, slots] of Object.entries(memories)) {
  if (key !== current) continue;
  if (!slots.length) {
    document.querySelector("#"+key+" .slots").innerHTML = '<p class="empty-note">还没有公开的记录，敬请期待。</p>';
    continue;
  }
  const actual = slots.filter(o => !o.placeholder);
  $("#" + key + " .slots").innerHTML = (actual.length ? actual : slots)
    .map(
      (o, i) =>
        '<div class="slot">' +
        (key === "life" && !o.image ? art(5 + i % 2) : imageTag(o.image, o.title)) +
        "<h3>" +
        encodeText(o.title) +
        "</h3><p>" +
        encodeText(o.text) +
        "</p></div>",
    )
    .join("");
}
illustrate();
if ($("#bio")) $("#bio").innerHTML =
  imageTag(profile.photo, profile.name) +
  "<h3>" +
  encodeText(profile.name) +
  "</h3><p>" +
  encodeText(profile.intro) +
  "</p><p>" +
  encodeText(
    [profile.school, profile.major].filter(Boolean).join(" · ") ||
      "",
  ) +
  "</p>" +
  link(github, "GitHub 主页") +
  (profile.email ? link("mailto:" + profile.email, "联系我") : "") +
  (profile.resume ? link(profile.resume, "个人简历") : "");
function updateProgress() {
  const height = dialog.scrollHeight - dialog.clientHeight;
  dialog.style.setProperty(
    "--read",
    height > 4 ? (100 * dialog.scrollTop) / height + "%" : "0%",
  );
}
dialog.onscroll = updateProgress;
function openPanel(content) {
  detail.innerHTML = content;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  updateProgress();
  illustrate();
}
function showProject(id) {
  const p = projects[id];
  if (!p) return;
  const text = p.features.map(([a,b]) => "<h3>"+a+"</h3><p>"+b+"</p>").join("");
  const notice = p.repo === 'test-agent-platform'
    ? "工作台需要独立访问密钥。公网地址使用 HTTP，请勿通过该链接提交密钥。"
    : "演示请使用虚构数据，勿输入真实个人信息。";
  openPanel('<div class="tag">'+p.category+'</div><h2>'+p.name+'</h2>'+art(id)+
    '<p>'+p.summary+'</p>'+text+'<p class="tag">'+p.tech+'</p>'+liveLink(p)+
    link(github+p.repo,"GitHub 源码")+(p.site?'<p class="site-note">'+notice+'</p>':''));
}
function search() {
  openPanel(
    '<h2>搜索</h2><input aria-label="搜索关键词" placeholder="输入项目、技术或文章关键词"><div id="hits"></div>',
  );
  let input = $("#detail input");
  input.oninput = () => {
    let key = input.value.trim().toLowerCase(),
      hits = [];
    for (let p of projects) {
      let common = [p.name, p.category, p.tech, p.repo];
      if (
        [...common, p.summary, p.features].join(" ").toLowerCase().includes(key)
      )
        hits.push(rowLink(p));
    }
    for (const a of blogIndex.slice().reverse()) {
      if ([a.title,...a.tags,a.keywords].join(" ").toLowerCase().includes(key))
        hits.push('<a class="post" href="posts.html?id='+a.id+'"><small>'+
          a.tags[0]+'</small><strong>'+encodeText(a.title)+'</strong><b>↗</b></a>');
    }
    $("#hits").innerHTML =
      hits.join("") || "<p>没有找到相关内容，试试 Java 或智能体。</p>";
  };
  input.oninput();
  input.focus();
}
function route() {
  let [type, num] = location.hash.slice(1).split("/");
  if (type === "search") search();
  else if (type === "project" && projects[Number(num)]) showProject(Number(num));
  else if (type === "article") location.replace("posts.html");
  else if (dialog.open) dialog.close();
}
function exitPanel() {
  dialog.close();
  history.replaceState(null, "", location.href.split("#")[0]);
}
$("#search").onclick = () => (location.hash = "search");
$("#close").onclick = exitPanel;
dialog.oncancel = (e) => {
  e.preventDefault();
  exitPanel();
};
dialog.onclick = (e) => {
  if (e.target === dialog) {
    let b = dialog.getBoundingClientRect();
    if (
      e.clientX < b.left ||
      e.clientX > b.right ||
      e.clientY < b.top ||
      e.clientY > b.bottom
    )
      exitPanel();
  }
};
document.addEventListener("keydown", (e) => {

  if (
    e.key === "/" &&
    !e.ctrlKey &&
    !e.metaKey &&
    e.target.tagName !== "INPUT"
  ) {
    e.preventDefault();
    location.hash = "search";
  }
});
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const appear = new IntersectionObserver((entries) => {
    for (let e of entries)
      if (e.isIntersecting) {
        e.target.animate(
          [
            { opacity: 0, transform: "translateY(23px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 490, easing: "ease-out" },
        );
        appear.unobserve(e.target);
      }
  });
  document
    .querySelectorAll(".wrap h1, .work, .slot")
    .forEach((el) => appear.observe(el));
}

addEventListener("hashchange", route);
route();
