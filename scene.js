// All scenery is drawn on a low-resolution pixel grid, then enlarged without interpolation.
const $ = (s) => document.querySelector(s);
const world = $("#world"),
  screen = world?.getContext("2d", { alpha: false });
let c,
  W,
  H,
  X,
  Y,
  mob,
  night = false,
  seed = 312,
  wind = 1,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
let ground,
  sky,
  clouds,
  land,
  turf,
  foreground,
  grass = [],
  glints = [],
  drift = 0,
  t = 0,
  wave = -10,
  gust = 0;
const { sin, cos, floor, round, abs, pow, max, min, PI, sqrt } = Math;
function rand() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 4294967296;
}
function r(a, b) {
  return a + (b - a) * rand();
}
function rect(x, y, w, h, k) {
  c.fillStyle = k;
  c.fillRect(round(x), round(y), round(w), round(h));
}
function oval(x, y, a, b, k) {
  for (let i = -floor(b); i <= floor(b); i++) {
    let j = round(a * sqrt(1 - (i * i) / (b * b)));
    rect(x - j, y + i, 2 * j + 1, 1, k);
  }
}
function line(x, y, u, v, k, d = 1) {
  let n = max(1, abs(round(u - x)), abs(round(v - y)));
  for (let i = 0; i <= n; i++)
    rect(x + ((u - x) * i) / n, y + ((v - y) * i) / n, d, d, k);
}
function grad(y, h, colors) {
  let g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
  rect(0, y, W, h, g);
}
function layer(paint, pad = 0) {
  let el = document.createElement("canvas");
  el.width = W + pad * 2;
  el.height = H;
  c = el.getContext("2d");
  c.translate(pad, 0);
  paint();
  return el;
}
function bank(x, y, size) {
  const colors = night
    ? ["#48569d", "#555da3", "#6267a5", "#7985be", "#9fa1cc"]
    : ["#94d1f9", "#b9e5ff", "#d6f2ff", "#fffbed", "#fffef7"];
  let list = [];
  for (let i = 0; i < 35; i++) {
    let a = r(-0.95, 0.95),
      z = r(0.09, 0.32) * (1 - a * a * 0.67),
      b = (1 - abs(a)) * (0.34 + 0.14 * cos(a * 8)) + r(-0.08, 0.08);
    list.push([a, -b, z]);
  }
  list.push(
    [0, -0.46, 0.325],
    [-0.32, -0.29, 0.23],
    [0.28, -0.21, 0.34],
    [0.04, -0.2, 0.43],
  );
  for (let i = 0; i < 66; i++) {
    let [a, b, z] = list[floor(rand() * 37)],
      f = r(0, 6.28);
    list.push([a + z * cos(f), b + z * sin(f), r(0.025, 0.101)]);
  }
  for (let [a, b, z] of list)
    oval(x + a * size, y + b * size, size * z, size * z, colors[4]);
  for (let [a, b, z] of list)
    if (z > 0.07)
      oval(
        x + (a + 0.045) * size,
        y + (b + 0.065) * size,
        size * z * 0.93,
        size * z * 0.91,
        colors[3],
      );
  for (let [a, b, z] of list)
    if (b > -0.34)
      oval(
        x + (a + 0.08) * size,
        y + (b + 0.08) * size,
        size * z,
        size * z,
        colors[2],
      );
  for (let [a, b, z] of list)
    if (b > -0.14)
      oval(
        x + (a + 0.09) * size,
        y + (b + 0.09) * size,
        size * z,
        size * z * 0.85,
        colors[1],
      );
  for (let i = 0; i < 46; i++)
    rect(
      x + r(-1.3, 1.16) * size,
      y + r(-0.06, 0.17) * size,
      r(2, size * 0.36),
      r(1, 3),
      colors[floor(r(1, 5))],
    );
}
function cliff(x, y, w, h, col, top) {
  for (let i = -w; i <= w; i++) {
    let a = i / w,
      k = pow(max(0, 1 - a * a), 0.7),
      j =
        y -
        round(
          h * k * (0.85 + 0.13 * sin(a * 6) + 0.06 * sin(a * 17) + r(0, 0.07)),
        );
    rect(x + i, j, 1, y - j + 1, col);
    rect(x + i, j, 1, max(1, (y - j) * 0.19), top);
  }
}
function house(x, y, d) {
  rect(x, y, 6 * d, 4 * d, "#e8e6ce");
  rect(x + 5 * d, y, 2 * d, 4 * d, "#76a8c9");
  rect(x - d, y, 9 * d, d, "#c66a57");
  rect(x, y - d, 7 * d, d, "#ffab63");
  rect(x + d, y + 2 * d, d, 2 * d, "#4c7b99");
  rect(x + 4 * d, y + 2 * d, d, d, "#4884a6");
}
function beacon(x, y, h) {
  const red = "#e74738",
    dark = "#35446a";
  for (let j = 0; j < h; j++) {
    let w = round(3 + (3 * j) / h);
    rect(
      x - w,
      y + j - h,
      2 * w + 1,
      1,
      j > h * 0.23 && j < h * 0.46 ? red : "#fffbee",
    );
    rect(
      x + w - 2,
      y + j - h,
      3,
      1,
      j > h * 0.23 && j < h * 0.46 ? "#b43144" : "#a8c3d3",
    );
  }
  y -= h;
  rect(x - 6, y, 13, 2, dark);
  rect(x - 4, y - 7, 9, 7, dark);
  rect(x - 3, y - 5, 7, 4, "#ffed88");
  rect(x, y - 6, 1, 6, dark);
  for (let j = 0; j < 5; j++) rect(x - 5 + j, y - 7 - j, 11 - 2 * j, 1, red);
  rect(x, y - 14, 1, 4, dark);
  rect(x - 1, y + 5, 2, 3, dark);
  rect(x - 1, y + 19, 2, 4, dark);
}
function sail(x, y, s) {
  for (let i = 1; i < 11 * s; i++)
    rect(x - i * 0.61, y + i - 13 * s, i * 0.61, 1, "#fffdf1");
  for (let i = 1; i < 8 * s; i++)
    rect(x + 1, y + i - 10 * s, i * 0.54, 1, "#ffdaa1");
  rect(x - 6 * s, y - 2 * s, 11 * s, s, "#346189");
  rect(x - 5 * s, y - s, 9 * s, s, "#e36a3c");
  rect(x - 7 * s, y, 15 * s, 1, "#a0fffb");
}
function rock(x, y, d) {
  oval(x, y, d, d * 0.66, "#163d48");
  oval(x - 1, y - d * 0.19, d * 0.91, d * 0.56, "#36606b");
  oval(x - 2, y - d * 0.35, d * 0.75, d * 0.42, "#62888a");
  rect(x - d * 0.4, y - d * 0.7, d * 0.6, 1, "#b8c4a5");
}
function buildScene() {
  seed = 23047;
  grass = [];
  glints = [];
  let w = world.clientWidth,
    h = world.clientHeight;
  mob = w / h < 1.02;
  H = mob ? 329 : 288;
  W = round((H * w) / h);
  world.width = W;
  world.height = H;
  X = round(W * (mob ? 0.61 : 0.706));
  let sea = mob ? 202 : 181;
  ground = (x) =>
    round(
      (mob ? 256 : 218) -
        13 * cos(((x - X) / W) * 7) -
        (12 * (x - X)) / W +
        3 * sin(((x - X) / W) * 17) -
        (mob ? 13 * Math.exp(-(((x - X + 29) / 22) ** 2)) : 0),
    );
  Y = ground(X);
  Object.assign($("#traveler").style, {
    left: (100 * (X - 16)) / W + "%",
    top: (100 * (Y - 57)) / H + "%",
    width: 3000 / W + "%",
    height: 5800 / H + "%",
  });
  sky = layer(() => {
    grad(
      0,
      sea,
      night
        ? ["#101c45", "#263778", "#745d9a", "#ed978b"]
        : ["#499ff4", "#75caff", "#a7e5ff", "#f9f9d1"],
    );
    if (night) {
      for (let i = 0; i < 190; i++)
        rect(rand() * W, r(0, sea), 1, 1, "#ffeec9");
      oval(W * 0.77, 57, 15, 15, "#fff5b8");
      oval(W * 0.77 - 6, 51, 14, 14, "#253576");
    }
  });
  clouds = layer(() => {
    for (let i = 0; i < 18; i++)
      rect(r(0, W), r(50, 158), r(6, 43), 1, night ? "#9880ac50" : "#ffffff45");
    bank(W * 0.92, sea - 26, mob ? 61 : 139);
    bank(W * 0.69, sea - 17, mob ? 43 : 75);
    bank(W * 0.49, sea - 7, 42);
    bank(-12, sea - 18, mob ? 61 : 89);
    bank(W * 0.22, sea + 2, 45);
    if (!mob) {
      bank(W * 0.55, 83, 22);
      bank(W * 0.06, 58, 25);
    }
  }, 24);
  land = layer(() => {
    grad(sea, H - sea, ["#2887ca", "#24b3dd", "#43e3e5", "#82fff0"]);
    for (let i = 0; i < 550; i++) {
      let x = r(0, W),
        y = r(sea, H),
        d = r(1, 9);
      rect(x, y, d, 1, rand() < 0.5 ? "#a8fff957" : "#0959b839");
      if (i % 3 === 0) glints.push([x, y, d, rand() * 6]);
    }
    for (let x = -5; x < W; x += 32)
      cliff(x, sea, r(17, 49), r(3, 13), "#68bbe2", "#82cae6");
    cliff(W * 0.06, sea + 6, W * 0.18, 21, "#4b98cc", "#68bccc");
    cliff(W * 0.95, sea + 5, W * 0.32, 19, "#5292bb", "#71bbba");
    if (!mob) {
      sail(W * 0.34, sea + 19, 1.1);
      sail(W * 0.54, sea + 9, 0.68);
    }
    let lx = round(W * (mob ? 0.905 : 0.886)),
      ly = sea - 26;
    cliff(W * 0.945, sea + 11, W * 0.18, 36, "#477294", "#3e9e77");
    cliff(W * 0.99, sea + 16, W * 0.17, 28, "#376383", "#69b849");
    for (let i = 0; i < 85; i++) {
      let x = r(lx - 12, W),
        y = ly + 11 + r(0, 9);
      oval(
        x,
        y,
        r(2, 6),
        r(3, 9),
        ["#267782", "#26876b", "#55ac5a", "#7ab843"][i % 4],
      );
    }
    for (let i = 0; i < (mob ? 3 : 12); i++)
      house(r(lx - 14, W - 3), ly + r(8, 17), 1);
    beacon(lx, ly + 6, mob ? 19 : 29);
    for (let i = 0; i < 22; i++)
      rect(r(W * 0.72, W), r(sea + 12, sea + 19), r(2, 18), 1, "#c0ffff");
    for (let x = 0; x < W * 0.31; x++) {
      let y =
        sea +
        28 +
        pow(x / (W * 0.31), 2) * 49 +
        sin(x * 0.24) * 1.5 +
        rand() * 2;
      rect(x, y, 1, 96, "#257b82");
      rect(x, y, 1, 7, "#42a382");
    }
    if (!mob)
      for (let i = 0; i < 24; i++) {
        let x = r(0, W * 0.22);
        house(x, sea + 29 + pow(x / (W * 0.31), 2) * 49 + r(-4, 5), 1);
      }
  });
  turf = layer(() => {
    for (let x = 0; x < W; x++) {
      let y = ground(x) + floor(rand() * 3);
      rect(x, y, 1, H - y, "#83be32");
      rect(x, y, 1, 4, "#c1e448");
    }
    for (let i = 0; i < W * 5; i++) {
      let x = r(0, W),
        y = r(ground(x) + 5, H),
        d = r(1, 11);
      oval(
        x,
        y,
        d,
        d * r(0.1, 0.42),
        ["#beda34", "#63aa35", "#97c828", "#4ba238", "#70b633"][i % 5],
      );
    }
    for (let i = 0; i < W * 5; i++) {
      let x = r(0, W),
        y = r(ground(x) + 2, H),
        a = (y - ground(x)) / 70;
      let h = r(1, 6) + max(0, a * 7);
      let palette =
        y > H - 20
          ? ["#15534c", "#0e604b", "#207747", "#277e42"]
          : y > H - 40
            ? ["#388c3e", "#268644", "#57a52a", "#80b836"]
            : ["#8cc12b", "#bad639", "#5ca334", "#d1e844"];
      line(x, y, x + h * 0.45, y - h, palette[i % 4], i % 3 ? 1 : 2);
      if (i % 6 === 0) grass.push([x, y, h, palette[(i + 1) % 4], rand()]);
    }
    for (let dx = -34; dx <= 23; dx++)
      rect(
        X + dx,
        Y + round((2 * dx * dx) / 900) - 1,
        1,
        max(10, ground(X + dx) - Y + 6),
        "#86c338",
      );
    for (let i = 0; i < 120; i++) {
      let dx = r(-33, 22);
      rect(
        X + dx,
        Y + round((2 * dx * dx) / 900) + r(-2, 9),
        r(1, 4),
        1,
        i % 2 ? "#a1d53c" : "#609d39",
      );
    }
    oval(X, Y, 19, 2, "#327938");
    oval(X + 10, Y + 1, 13, 1, "#327938");
  });
  foreground = layer(() => {
    for (let i = 0; i < 50; i++) {
      let x = r(0, W);
      if (abs(x - X) < 44) continue;
      let y = r(ground(x) + 11, H + 5);
      rock(x, y, r(1, 6));
    }
    for (let [x, y, d] of [
      [0, H, 24],
      [W * 0.14, H - 9, 11],
      [W * 0.82, H - 10, 10],
      [W, H - 14, 22],
    ])
      rock(x, y, d);
    for (let i = 0; i < W * 2; i++) {
      let x = r(0, W),
        y = r(max(ground(x) + 2, H - 44), H + 9);
      let h = r(3, 15);
      line(
        x,
        y,
        x + h * 0.38,
        y - h,
        ["#0f5747", "#266839", "#418b2f", "#7cb938"][i % 4],
        2,
      );
    }
  });
}

const ink = "#152842",
  palette = {
    k: ink,
    b: "#263b57",
    w: "#fffbe5",
    o: "#f59c19",
    y: "#ffe354",
    a: "#c96729",
    b2: "#98543e",
    d: "#67443a",
    f: "#ffcb94",
    p: "#ef936b",
    r: "#df3436",
    h: "#ff5946",
    s: "#bf332b",
    t: "#54869a",
    l: "#8dc7cc",
  };
const head = [
  "     kkkkkk",
  "    kwwwwwwk",
  "   kwyyyyyook",
  "  kwyyyyyyyook",
  "  kyyyyyyoookk",
  "  koooooookbbk",
  "kkoookkkkkbkbkk",
  " kkkkffkffkbbk",
  "   kfkfffpkkbk",
  "   kfkffppbbk",
  "   kffppkkbk",
  "    kkkkkkk",
];
const bodyMap = [
  "   kkkkkkkkk",
  "  khhhhhhhhrk",
  "  krrrrrrrsskkk",
  "   kksskkkadddak",
  "   kykkoykaaaaak",
  "  kyyookdkdyyyak",
  "  kyyooydkdaaaak",
  "  kyookydkdddddk",
  "  kkkkoydktaaadk",
  "  kffkyodktaaadk",
  "   kkoyookddddk",
  "   kkkkkkkkkkk",
  "    kbtbkkbbk",
  "    kbbkkkbbk",
  "    kkkk kkkk",
  "   kdddk kddk",
  "  kwwwwkkwwwk",
  "  kkkkkkkkkkk",
];
const cat = [
  " k    k",
  "kwk  kwk",
  "kwwkkwwk",
  "kwwwwwwk",
  "kkwwwkwk",
  "kwwpwwwk",
  " kwwwwk",
  " krhhhk",
  " kwwwwwk",
  " kwwwwwk",
  "kwwwwwwk",
  "kkkkkkkk",
];
function sprite(map, x, y, d) {
  map.forEach((row, j) =>
    [...row].forEach((s, i) => {
      if (palette[s]) rect(x + i * d, y + j * d, d, d, palette[s]);
    }),
  );
}
function walker() {
  let hop = t - wave,
    hi = hop >= 0 && hop < 2,
    sway = round(sin(t * 2.2)),
    u = X - 15,
    v = Y - 57 - (hi ? round(3 * abs(sin(hop * PI))) : 0);
  let len = mob ? 21 : 38;
  for (let i = 0; i < len; i++) {
    let f = i / len;
    let dy =
      sin(i * 0.25 - drift * 5) * 3 * f +
      f * (wind === 0 ? 16 : -5 + sin(drift * 4) * 3);
    let x = u + 23 + i,
      y = v + 25 + dy;
    rect(x, y, 1, 5 - f * 2, "#a72231");
    rect(x, y, 1, 3 - f, "#f74134");
    rect(x, y, 1, 1, "#ff7650");
  }
  sprite(bodyMap, u, v + 22, 2);
  sprite(head, u, v + sway, 2);
  if (hi) {
    let x = u - 5 + sin(hop * 15) * 3;
    line(u + 6, v + 33, x, v + 26, ink, 6);
    line(u + 7, v + 34, x + 1, v + 27, "#ffc52c", 4);
    rect(x, v + 23, 6, 5, ink);
    rect(x + 1, v + 24, 4, 3, palette.f);
    rect(X - 6, v - 13, 12, 9, ink);
    rect(X - 4, v - 6, 4, 4, ink);
    rect(X - 5, v - 12, 10, 7, "#fff9dd");
    rect(X - 3, v - 6, 2, 3, "#fff9dd");
    rect(X - 3, v - 10, 2, 2, ink);
    rect(X + 1, v - 10, 2, 2, ink);
  }
  let catX = X - 26;
  line(catX + 6, Y - 2, catX + 12, Y - 3 + sin(t * 3), ink, 3);
  line(catX + 6, Y - 1, catX + 12, Y - 2 + sin(t * 3), "#fffbe5");
  sprite(cat, catX, Y - 12, 1);
}
function birds() {
  for (let i = 0; i < 6; i++) {
    let x = W * 0.62 + (mob ? -22 : 0) + i * 13 - 22 * sin(t * 0.18),
      y = (mob ? 136 : 87) + sin(i * 2) * 9 + i * 3 + sin(t + i) * 2;
    let b = sin(t * 4 + i * 3) * 2;
    line(x - 3, y - b, x, y, ink);
    line(x, y, x + 3, y - b, ink);
  }
}
function flowers() {
  for (let [x, y, h, z, k] of grass) {
    let m =
      (sin(x * 0.053 - drift * 3 + y * 0.02) + 0.65 * sin(drift * 4 + k)) *
      1.2 *
      wind;
    let dx = h * (0.33 + m * 0.11 + gust * 0.38);
    line(x, y, x + dx, y - h, night ? "#215053" : z);
    if (k > 0.63 && y > ground(x) + 8) {
      let d = y > H - 27 ? 2 : 1,
        j = x + dx,
        q = y - h;
      let col = k > 0.94 ? "#ff8842" : k > 0.8 ? "#fffede" : "#ffed4b";
      rect(j - d, q, d * 3, d, col);
      rect(j, q - d, d, d * 3, col);
      rect(j, q, d, d, "#ffb119");
    }
  }
}
function draw() {
  c = screen;
  c.drawImage(sky, 0, 0);
  c.drawImage(clouds, round(-24 + sin(drift * 0.09) * 15), 0);
  c.drawImage(land, 0, 0);
  for (let [x, y, w, p] of glints)
    if (sin(p + t * 2) > 0)
      rect(x + sin(t + p) * 3, y, w * sin(p + 2 * t), 1, "#e3ffff");
  birds();
  c.drawImage(turf, 0, 0);
  if (night) {
    for (let a of [land, turf]) {
      if (!a.dim) {
        let b = layer(() => {});
        let cx = b.getContext("2d");
        cx.drawImage(a, 0, 0);
        cx.globalCompositeOperation = "source-atop";
        cx.fillStyle = "#15184f9c";
        cx.fillRect(0, 0, W, H);
        a.dim = b;
        c = screen;
      }
      c.drawImage(a.dim, 0, 0);
    }
    rect(
      round(W * (mob ? 0.905 : 0.886)) - 3,
      (mob ? 202 : 181) - 26 + 6 - (mob ? 19 : 29) - 5,
      6,
      4,
      "#ffea81",
    );
  }
  walker();
  if (night) {
    if (!foreground.dim) {
      let dim = layer(() => {});
      let ctx = dim.getContext("2d");
      ctx.drawImage(foreground, 0, 0);
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = "#131644a8";
      ctx.fillRect(0, 0, W, H);
      foreground.dim = dim;
      c = screen;
    }
    c.drawImage(foreground.dim, 0, 0);
  } else c.drawImage(foreground, 0, 0);
  flowers();
  if (night) {
    for (let i = 0; i < 32; i++)
      if (sin(i + t) > 0)
        rect((i * 87) % W, Y - 17 + sin(t + i) * 14, 1, 1, "#ffff77");
  }
  if (wind || gust)
    for (let i = 0; i < 21; i++) {
      let x =
        (W + 40) * ((i * 0.38197 + drift * (0.034 + (i % 3) * 0.01)) % 1) - 20;
      let y = H * (0.4 + 0.57 * (((i * 37) % 43) / 43)) + 7 * sin(t + i);
      if (i % 4 === 0) {
        for (let j = 0; j < 20; j++)
          rect(x + j, y + sin((x + j) * 0.1 + i) * 1.3, 1, 1, "#ffffff99");
      } else {
        let color = i % 2 ? "#81b534" : "#ffed72";
        rect(x, y, 3, 1, color);
        rect(x + 1, y + round(sin(i + drift * 5)), 2, 1, color);
      }
    }
}
let last = 0,
  loop,
  visible = true;
function animate(now) {
  if (now - last > 39) {
    let dt = min(0.09, (now - last) / 1000);
    last = now;
    t += dt;
    gust = max(0, gust - dt);
    drift += dt * (wind + gust * 2);
    draw();
  }
  if (!paused && visible) loop = requestAnimationFrame(animate);
}
function motion() {
  cancelAnimationFrame(loop);
  $("#pause").textContent = paused ? "▶" : "Ⅱ";
  $("#pause").title = paused ? "播放动画" : "暂停动画";
  $("#pause").setAttribute("aria-label", $("#pause").title);
  if (!paused && visible) loop = requestAnimationFrame(animate);
}
const preference="starsky:night"
function setTheme(value){
 night=value;
 document.body.classList.toggle("night", night);
  $("#theme svg").innerHTML = night
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
    : '<path d="M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z"/>';

 if(world){buildScene();draw()}
}
$("#theme").onclick=()=>{
 setTheme(!night)
 try{localStorage.setItem(preference,String(night))}catch{}
}
function restoreTheme(){
 try{if((localStorage.getItem(preference)==="true")!==night)setTheme(!night)}catch{}
}
addEventListener("pageshow",restoreTheme)
restoreTheme()
if(world){
$("#pause").onclick = () => {
  paused = !paused;
  motion();
};
$("#wind").onclick = () => {
  wind = wind === 1 ? 2 : wind === 2 ? 0 : 1;
  gust = wind ? 1 : 0;
  $("#wind span").textContent = ["无风", "微风", "强风"][wind];
  draw();
};
$("#traveler").onclick = () => {
  wave = t;
  gust = 1;
  if (paused) {
    paused = false;
    motion();
  }
};

let ac;
$("#sound").onclick = async () => {
  if (!ac) {
    ac = new AudioContext();
    const audio = ac.createBuffer(1, ac.sampleRate * 6, ac.sampleRate),
      samples = audio.getChannelData(0);
    for (let j = 0; j < samples.length; j++)
      samples[j] =
        (Math.random() * 2 - 1) *
        (0.15 + 0.08 * sin((j / samples.length) * 2 * PI));
    const src = ac.createBufferSource(),
      filter = ac.createBiquadFilter();
    src.buffer = audio;
    src.loop = true;
    filter.type = "lowpass";
    filter.frequency.value = 680;
    src.connect(filter).connect(ac.destination);
    src.start();
    await ac.resume();
  } else if (ac.state === "running") await ac.suspend();
  else await ac.resume();
  let active = ac.state === "running";
  $("#sound").setAttribute("aria-pressed", active);
  $("#sound svg path").setAttribute(
    "d",
    "M3 9h4l5-4v14l-5-4H3z" +
      (active ? "M16 9q3 3 0 6M19 6q6 6 0 12" : "M16 9l6 6m0-6-6 6"),
  );
};
new IntersectionObserver((entries) => {
  visible = entries[0].isIntersecting;
  motion();
}).observe(world);
new ResizeObserver(() => {
  buildScene();
  draw();
}).observe(world);
buildScene();
draw();
motion();
}
