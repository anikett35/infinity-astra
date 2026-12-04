/*
 * Renders the page's 3D artwork to PNG files: pale satin rings, frosted glass and glossy blue parts,
 * shot close with a soft depth of field. Our own geometry and shading; nothing is taken from the theme's files.
 * Run from the web folder:  node scripts/render-art.js            (all pictures)
 *                           node scripts/render-art.js soft-loop   (one picture)
 */
const path = require("path");
const os = require("os");
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads");

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
const norm = (a) => mul(a, 1 / len(a));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

/* ---------- materials: colour on the lit side, on the shaded side, and deep in a crease ---------- */

const SATIN = { lit: hex("#fbfdff"), shade: hex("#c9d8fd"), deep: hex("#a9bff8"), gloss: 0.35 };
const MILK = { lit: hex("#eef4ff"), shade: hex("#b4c8fc"), deep: hex("#93adf5"), gloss: 0.35 };
const SKY = { lit: hex("#cfe0ff"), shade: hex("#86abff"), deep: hex("#6a90f5"), gloss: 0.45 };
const BLUE = { lit: hex("#6fa0ff"), shade: hex("#2a63f5"), deep: hex("#1744d6"), gloss: 0.8 };
const GLASS = { glass: true, lit: hex("#eaf2ff"), shade: hex("#9db8fb"), deep: hex("#809ef3"), gloss: 0.8, body: 0.56 };

const CLEAR = { ...GLASS, clear: true, body: 0.16, edge: hex("#4d86ff") };
const TINT = { ...SKY, glass: true, clear: true, body: 0.5, edge: hex("#2f6bff") };

/* paler glass, for shapes that overlap many times */
const AIRY = { ...CLEAR, body: 0.06, edge: hex("#9bbcff") };

/* ---------- shapes ---------- */

const disc = (c, n, R, H, mat, group, e) => ({ type: "disc", c, n: norm(n), R, H, e: e ?? H * 0.92, mat, group, b: Math.hypot(R, H) + 0.05 });
const ball = (c, R, mat) => ({ type: "ball", c, R, mat, b: R + 0.05 });
const box = (c, half, e, turn, mat) => ({ type: "box", c, half, e, cos: Math.cos(turn), sin: Math.sin(turn), mat, b: len(half) + 0.05 });
const ring = (c, n, R, tube, mat) => ({ type: "ring", c, n: norm(n), R, tube, mat, b: R + tube + 0.05 });
const prism = (c, base, height, depth, e, turn, roll, mat, group) => ({
  type: "prism", c, base, height, depth, e, cos: Math.cos(turn), sin: Math.sin(turn), cr: Math.cos(roll), sr: Math.sin(roll), mat, group,
  b: Math.hypot(base, height, depth) + 0.05,
});
const pie = (c, R, H, half, turn, e, mat) => ({
  type: "pie", c, R, H, e, cs: [Math.sin(half), Math.cos(half)], cos: Math.cos(turn), sin: Math.sin(turn), mat, b: Math.hypot(R, H) + 0.05,
});
const pipe = (c, a, d, R, mat, group) => ({ type: "pipe", c, a, d, R, mat, group, b: len(sub(a, c)) + R + 0.1 });

function distance(o, p) {
  const x = p[0] - o.c[0];
  const y = p[1] - o.c[1];
  const z = p[2] - o.c[2];
  if (o.type === "disc") {
    const h = x * o.n[0] + y * o.n[1] + z * o.n[2];
    const r = Math.sqrt(Math.max(x * x + y * y + z * z - h * h, 0));
    const a = r - o.R + o.e;
    const b = Math.abs(h) - o.H + o.e;
    return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - o.e;
  }
  if (o.type === "ring") {
    const h = x * o.n[0] + y * o.n[1] + z * o.n[2];
    const radial = Math.sqrt(Math.max(x * x + y * y + z * z - h * h, 0));
    return Math.hypot(radial - o.R, h) - o.tube;
  }
  if (o.type === "prism") {
    const u0 = o.cos * x - o.sin * z;
    const w = o.sin * x + o.cos * z;
    const u = Math.abs(o.cr * u0 + o.sr * y);
    const v = o.height / 2 - (-o.sr * u0 + o.cr * y);
    /* isosceles triangle, apex at v = 0, base at v = height */
    const qx = o.base;
    const qy = o.height;
    const k = clamp((u * qx + v * qy) / (qx * qx + qy * qy));
    const ax = u - qx * k;
    const ay = v - qy * k;
    const bx = u - qx * clamp(u / qx);
    const by = v - qy;
    const d1 = Math.min(ax * ax + ay * ay, bx * bx + by * by);
    const inside = v >= 0 && v <= qy && u * qy <= v * qx;
    const d2 = inside ? -Math.sqrt(d1) : Math.sqrt(d1);
    const dz = Math.abs(w) - o.depth;
    return Math.min(Math.max(d2, dz), 0) + Math.hypot(Math.max(d2, 0), Math.max(dz, 0)) - o.e;
  }
  if (o.type === "pie") {
    const u = Math.abs(o.cos * x - o.sin * z);
    const w = o.sin * x + o.cos * z;
    const l = Math.hypot(u, w) - (o.R - o.e);
    const t = clamp(u * o.cs[0] + w * o.cs[1], 0, o.R - o.e);
    const m = Math.hypot(u - o.cs[0] * t, w - o.cs[1] * t);
    const d2 = Math.max(l, m * Math.sign(o.cs[1] * u - o.cs[0] * w));
    const dy = Math.abs(y) - (o.H - o.e);
    return Math.min(Math.max(d2, dy), 0) + Math.hypot(Math.max(d2, 0), Math.max(dy, 0)) - o.e;
  }
  if (o.type === "ball") return Math.sqrt(x * x + y * y + z * z) - o.R;
  if (o.type === "box") {
    const u = o.cos * x - o.sin * z;
    const w = o.sin * x + o.cos * z;
    const a = Math.abs(u) - o.half[0] + o.e;
    const b = Math.abs(y) - o.half[1] + o.e;
    const c = Math.abs(w) - o.half[2] + o.e;
    return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0) - o.e;
  }
  const pa = sub(p, o.a);
  const ab = sub(o.d, o.a);
  const t = clamp(dot(pa, ab) / dot(ab, ab));
  return len(sub(pa, mul(ab, t))) - o.R;
}

/* Parts of one group melt into each other; everything else keeps its own edge. */
const MELT = 0.07;
function field(list, p) {
  let best = 1e9;
  let hit = null;
  let nearest = 1e9;
  let group = 1e9;
  for (const o of list) {
    const d = distance(o, p);
    if (o.group) {
      const h = clamp(0.5 + (0.5 * (group - d)) / MELT);
      group = group > 1e8 ? d : group + (d - group) * h - MELT * h * (1 - h);
    } else if (d < best) {
      best = d;
    }
    if (d < nearest) {
      nearest = d;
      hit = o;
    }
  }
  return [Math.min(best, group), hit];
}

/* ---------- scenes ---------- */

/* Offer pictures: clear glass on a pale ground. */
const wide = (items, eye) => ({
  items,
  eye,
  target: [0, 0, 0],
  fov: 26,
  width: 960,
  height: 640,
  samples: 3,
  back: ["#f1f8ff", "#f8faff", "#ecf0ff"],
});

/* loans: a glass house, its door in blue, and a short stack of coins */
const objFinance = () => {
  const t = 0.5;
  const front = (y, out) => [-0.7 + Math.sin(t) * out, y, Math.cos(t) * out];
  return wide(
    [
      box([-0.7, -0.75, 0], [1.3, 0.92, 1.0], 0.16, t, AIRY),
      prism([-0.7, 0.78, 0], 1.72, 1.2, 1.12, 0.12, t, 0, CLEAR),
      box(front(-1.08, 1.02), [0.3, 0.56, 0.06], 0.06, t, TINT),
      ...[0, 1, 2].map((i) => disc([2.15, -1.5 + i * 0.36, 0.7], [0, 1, 0], 0.78, 0.15, i === 2 ? TINT : CLEAR, null, 0.13)),
    ],
    [1.4, 2.4, 12.4],
  );
};

/* investments: three glass bars and a blue line rising over them */
const objInvest = () => {
  const pts = [[-2.5, -0.55], [-1.2, 0.35], [-0.2, -0.05], [1.45, 1.45]];
  const z = 1.0;
  const [p, q] = [pts[2], pts[3]];
  const dir = norm([q[0] - p[0], q[1] - p[1], 0]);
  const roll = -(Math.PI / 2 - Math.atan2(dir[1], dir[0]));
  return wide(
    [
      ...[0.75, 1.15, 1.6].map((h, i) => box([-1.6 + i * 1.35, -1.75 + h, 0], [0.5, h, 0.5], 0.14, 0.3, i === 2 ? CLEAR : AIRY)),
      ...pts.slice(1).map((e, i) => {
        const s = pts[i];
        return pipe([(s[0] + e[0]) / 2, (s[1] + e[1]) / 2, z], [s[0], s[1], z], [e[0], e[1], z], 0.15, TINT, "line");
      }),
      prism([q[0] + dir[0] * 0.32, q[1] + dir[1] * 0.32, z], 0.42, 0.72, 0.15, 0.1, 0, roll, TINT, "line"),
    ],
    [0.8, 1.2, 12.4],
  );
};

/* Company pictures: clear glass on a pale square tile. */
const tile = (items, eye = [0, 1.2, 11.5]) => ({
  items,
  eye,
  target: [0, 0, 0],
  fov: 28,
  width: 600,
  height: 600,
  samples: 4,
  back: ["#f1f8ff", "#f6f9ff", "#eef2ff"],
});

/* the group: three office buildings side by side, with rows of windows */
const tlGroup = () => {
  const t = 0.45;
  const items = [];
  const building = (c, half, rows, mat) => {
    items.push(box(c, half, 0.14, t, mat));
    for (let i = 0; i < rows; i++) {
      for (const u of [-half[0] * 0.45, half[0] * 0.45]) {
        const y = c[1] + half[1] - 0.42 - i * 0.48;
        const w = half[2] + 0.01;
        items.push(box([c[0] + Math.cos(t) * u + Math.sin(t) * w, y, c[2] - Math.sin(t) * u + Math.cos(t) * w], [half[0] * 0.28, 0.15, 0.04], 0.03, t, TINT));
      }
    }
  };
  building([-0.85, -0.55, 0.2], [0.62, 1.05, 0.62], 4, AIRY);
  building([0.4, 0.05, -0.2], [0.72, 1.65, 0.72], 6, CLEAR);
  building([1.7, -0.8, 0.3], [0.56, 0.8, 0.56], 3, AIRY);
  return tile(items, [0, 2.4, 11.4]);
};

/* advisory: a light bulb, an idea */
const tlAdvisory = () =>
  tile([
    ball([0, 0.55, 0], 1.25, CLEAR),
    ball([0, 0.55, 0], 0.36, TINT),
    ...[0, 1, 2].map((i) => disc([0, -0.86 - i * 0.3, 0], [0, 1, 0], 0.58 - i * 0.04, 0.12, i === 2 ? TINT : AIRY, null, 0.1)),
  ], [0, 1.4, 11.4]);

/* mutual fund: a pie chart with one share lifted out */
const tlFund = () =>
  tile(
    [
      pie([0, 0, 0], 1.75, 0.3, 1.25, 0, 0.12, AIRY),
      pie([0, 0, 0], 1.75, 0.3, 0.9, 2.25, 0.12, CLEAR),
      pie([Math.sin(4.15) * 0.32, 0.28, Math.cos(4.15) * 0.32], 1.75, 0.3, 0.82, 4.15, 0.12, TINT),
    ],
    [0, 6.2, 8.6],
  );

/* wealth: a safe with a round dial */
const tlWealth = () => {
  const t = -0.45;
  const f = [Math.sin(t), 0, Math.cos(t)];
  return tile(
    [
      box([0, 0, 0], [1.45, 1.4, 0.95], 0.22, t, AIRY),
      ring(mul(f, 1.0), f, 0.62, 0.11, TINT),
      ball(mul(f, 0.98), 0.2, TINT),
    ],
    [0.6, 1.6, 11.6],
  );
};

/* finance: a stack of coins */
const tlFinance = () =>
  tile(
    [-1.15, -0.4, 0.35, 1.2].map((y, i) => disc([i === 3 ? 0.3 : 0, y, 0], [i === 3 ? 0.22 : 0, 1, 0], 1.55, 0.3, i === 3 ? TINT : AIRY, null, 0.22)),
    [0, 4.4, 10.8],
  );

/* Partner cards: the same glass, a little lower in the frame so the card text sits under it. */

/* partners: two people, side by side */
const ptPeople = () => {
  const person = (x, z, k, head, body) => [
    ball([x, 0.75 * k, z], 0.62 * k, head),
    disc([x, -0.95 * k, z], [0, 1, 0], 1.05 * k, 0.72 * k, body, null, 0.55 * k),
  ];
  return tile([...person(-0.95, -0.3, 0.92, AIRY, AIRY), ...person(0.85, 0.35, 1.0, TINT, CLEAR)], [0, 1.6, 11.6]);
};

/* branches: one office building with rows of windows and a blue door */
const ptBranches = () => {
  const t = 0.45;
  const half = [1.05, 1.75, 0.8];
  const face = (u, y, w) => [Math.cos(t) * u + Math.sin(t) * w, y, -Math.sin(t) * u + Math.cos(t) * w];
  const items = [box([0, 0, 0], half, 0.16, t, AIRY)];
  for (let i = 0; i < 4; i++) {
    for (const u of [-0.5, 0, 0.5]) items.push(box(face(u, 1.25 - i * 0.62, half[2] + 0.01), [0.16, 0.17, 0.04], 0.03, t, CLEAR));
  }
  items.push(box(face(0, -1.38, half[2] + 0.02), [0.3, 0.38, 0.05], 0.05, t, TINT));
  return tile(items, [0.4, 1.6, 11.4]);
};

/* cities: a map pin standing over a flat disc */
const ptCities = () =>
  tile(
    [
      disc([0, -1.75, 0], [0, 1, 0], 1.6, 0.1, AIRY, null, 0.08),
      ring([0, -1.62, 0], [0, 1, 0], 0.9, 0.06, AIRY),
      ball([0, 0.75, 0], 1.15, CLEAR),
      ball([0, 0.75, 0], 0.42, TINT),
      prism([0, -0.45, 0], 0.98, 1.7, 0.62, 0.14, 0, Math.PI, CLEAR),
    ],
    [0, 1.8, 11.4],
  );

/* News cards: the same glass, one picture per event. */

/* a stage microphone on its stand */
const evStage = () =>
  tile(
    [
      disc([0, -1.85, 0], [0, 1, 0], 1.15, 0.12, AIRY, null, 0.1),
      pipe([0, -0.9, 0], [0, -1.8, 0], [0, 0.05, 0], 0.11, AIRY),
      ring([0, 0.55, 0], [0, 0, 1], 0.78, 0.07, AIRY),
      disc([0, 0.95, 0], [0, 1, 0], 0.5, 0.75, CLEAR, null, 0.48),
      ball([0, 1.55, 0], 0.62, TINT),
    ],
    [0, 1.4, 11.4],
  );

/* a meeting: a round table with people around it */
const evMeet = () => {
  const items = [disc([0, -0.6, 0], [0, 1, 0], 1.45, 0.14, CLEAR, null, 0.12)];
  [-2.3, -1.15, 0, 1.15, 2.3].forEach((a, i) => {
    const x = Math.sin(a) * 1.95;
    const z = -Math.cos(a) * 1.95 * 0.9;
    items.push(ball([x, 0.55, z], 0.38, i === 2 ? TINT : AIRY));
    items.push(disc([x, -0.35, z], [0, 1, 0], 0.55, 0.42, i === 2 ? CLEAR : AIRY, null, 0.32));
  });
  return tile(items, [0, 4.6, 10.4]);
};

/* ideas: a glowing bulb over a spark of small glass balls */
const evIdeas = () =>
  tile(
    [
      ball([0, 0.35, 0], 1.15, CLEAR),
      ball([0, 0.35, 0], 0.32, TINT),
      ...[0, 1, 2].map((i) => disc([0, -1.0 - i * 0.28, 0], [0, 1, 0], 0.52 - i * 0.04, 0.11, i === 2 ? TINT : AIRY, null, 0.09)),
      ...[[-1.9, 1.3], [1.85, 1.5], [-1.6, -0.9], [1.7, -0.6], [0, 2.25]].map(([x, y], i) => ball([x, y, 0.2], 0.2 + (i % 2) * 0.08, i === 1 ? TINT : AIRY)),
    ],
    [0, 1.2, 11.4],
  );

/* Vision steps: wide pictures that sit at the right of the open card. */
const panel = (items, eye) => ({ ...tile(items, eye), width: 720, height: 600 });

/* strategy: a target of glass rings with a blue ball at its centre */
const apStrategy = () =>
  panel(
    [
      ...[1.7, 1.2, 0.7].map((R, i) => ring([0, 0, -0.1 * i], [0, 0.18, 1], R, 0.12, i === 2 ? CLEAR : AIRY)),
      disc([0, 0, -0.25], [0, 0.18, 1], 1.75, 0.08, AIRY, null, 0.06),
      ball([0, 0, 0.35], 0.42, TINT),
    ],
    [0.8, 1.2, 11.2],
  );

/* growth: glass steps rising to the right, a blue ball on the top step */
const apGrowth = () =>
  panel(
    [
      ...[0.45, 0.85, 1.3].map((h, i) => box([-1.3 + i * 1.3, -1.6 + h, 0], [0.62, h, 0.62], 0.14, 0.35, i === 2 ? CLEAR : AIRY)),
      ball([1.3, 1.45, 0], 0.5, TINT),
    ],
    [0.6, 1.8, 11.4],
  );

const scenes = {
  "biz-group": tlGroup,
  "biz-advisory": tlAdvisory,
  "biz-fund": tlFund,
  "biz-finance": tlFinance,
  "biz-wealth": tlWealth,
  "obj-finance": objFinance,
  "obj-invest": objInvest,
  "pt-people": ptPeople,
  "pt-branches": ptBranches,
  "pt-cities": ptCities,
  "ev-stage": evStage,
  "ev-meet": evMeet,
  "ev-ideas": evIdeas,
  "ap-strategy": apStrategy,
  "ap-growth": apGrowth,
};

/* ---------- ray marching ---------- */

/* Only the shapes whose bounding sphere the ray crosses. */
function along(items, ro, rd, pad, skip) {
  const list = [];
  let near = 1e9;
  let far = 0;
  for (const o of items) {
    if (skip && skip.includes(o)) continue;
    const oc = sub(ro, o.c);
    const b = dot(oc, rd);
    const h = b * b - (dot(oc, oc) - (o.b + pad) ** 2);
    if (h < 0) continue;
    const s = Math.sqrt(h);
    if (-b + s < 0) continue;
    list.push(o);
    near = Math.min(near, Math.max(-b - s, 0));
    far = Math.max(far, -b + s);
  }
  return { list, near, far };
}

function march(items, ro, rd, skip) {
  const { list, near, far } = along(items, ro, rd, 0.22, skip);
  if (!list.length) return null;
  for (let t = near, k = 0; k < 360 && t <= far; k++) {
    const p = add(ro, mul(rd, t));
    const [d, hit] = field(list, p);
    if (d < 0.0016) return { t, p, hit, list };
    t += Math.max(d * 0.9, 0.0016);
  }
  return null;
}

const KEY = norm([-0.45, 0.8, 0.5]);
const SIDE = norm([0.85, 0.1, 0.25]);

function backdrop(s, u, v) {
  const [left, middle, right] = s.colors;
  const c = u < 0.5 ? mix(left, middle, smooth(0, 0.5, u)) : mix(middle, right, smooth(0.5, 1, u));
  return s.floor === undefined && !s.fog ? c : mix(c, mul(c, 0.985), smooth(0.55, 1, v));
}

/* Soft pale shadow under things that stand on a floor. */
function ground(s, ro, rd, back) {
  if (s.floor === undefined || rd[1] >= -0.01) return back;
  const t = (s.floor - ro[1]) / rd[1];
  const p = add(ro, mul(rd, t));
  let open = 1;
  const { list, far } = along(s.items, p, KEY, 0.8);
  for (let d = 0.05, i = 0; i < 24 && list.length && d < far; i++) {
    const h = field(list, add(p, mul(KEY, d)))[0];
    open = Math.min(open, clamp(0.35 + (1.8 * h) / d));
    d += clamp(h, 0.08, 0.6);
  }
  const contact = clamp(field(s.items, add(p, [0, 0.45, 0]))[0] / 0.55);
  const shade = 1 - Math.min(open, 0.45 + 0.55 * contact);
  return mix(back, [back[0] * 0.8, back[1] * 0.85, back[2] * 0.975], shade * 0.7);
}

function surface(s, m, rd) {
  const { p, hit, list } = m;
  const e = 0.003;
  const solo = hit.group ? list.filter((o) => o.group) : [hit];
  const d = (x, y, z) => field(solo, [p[0] + x, p[1] + y, p[2] + z])[0];
  const n = norm([d(e, 0, 0) - d(-e, 0, 0), d(0, e, 0) - d(0, -e, 0), d(0, 0, e) - d(0, 0, -e)]);

  const around = s.items.filter((o) => o !== hit && !(o.mat.glass && hit.mat.glass) && len(sub(o.c, p)) < o.b + 0.8);
  if (hit.group) around.push(hit);
  let occ = 0;
  for (let i = 1; i <= 4; i++) {
    const h = 0.16 * i;
    if (around.length) occ += Math.max(h - field(around, add(p, mul(n, h)))[0], 0) / i;
  }
  const ao = clamp(1 - occ * 1.25);

  /* light wraps around the shape, so nothing turns grey */
  const wrap = clamp(dot(n, KEY) * 0.62 + 0.38 + n[1] * 0.1);
  let c = mix(hit.mat.shade, hit.mat.lit, smooth(0.02, 0.92, wrap));
  c = mix(hit.mat.deep, c, 0.2 + 0.8 * ao);
  const facing = Math.max(-dot(n, rd), 0);
  const rim = Math.pow(1 - facing, 2.6);
  const half = norm(sub(KEY, rd));
  const half2 = norm(sub(SIDE, rd));
  const spec = Math.pow(Math.max(dot(n, half), 0), 55) + 0.45 * Math.pow(Math.max(dot(n, half2), 0), 28);
  c = mix(c, [0.93, 0.96, 1], rim * 0.55);
  c = mix(c, [1, 1, 1], clamp(spec * hit.mat.gloss * 0.8));
  return { c, n, rim, spec, ao };
}

function colour(s, ro, rd, back, depth, rand, skip) {
  const m = march(s.items, ro, rd, skip);
  if (!m) return { c: ground(s, ro, rd, back), t: null };
  const look = surface(s, m, rd);
  let c = look.c;
  if (m.hit.mat.glass) {
    /* frosted glass: what lies behind, bent and scattered, under a pale body */
    const rough = m.hit.mat.clear ? 0.006 : 0.05;
    const bent = norm([
      rd[0] - look.n[0] * 0.2 + (rand() - 0.5) * rough,
      rd[1] - look.n[1] * 0.2 + (rand() - 0.5) * rough,
      rd[2] - look.n[2] * 0.2 + (rand() - 0.5) * rough,
    ]);
    const through = [...(skip || []), m.hit];
    const behind = depth < (m.hit.mat.clear ? 5 : 2) ? colour(s, add(m.p, mul(bent, 0.02)), bent, back, depth + 1, rand, through).c : back;
    const body = clamp(m.hit.mat.body + look.rim * 0.5);
    c = mix(mul(behind, 0.985), look.c, body);
    if (m.hit.mat.clear) {
      c = mix(mul(behind, 0.99), look.c, m.hit.mat.body);
      const side = Math.pow(1 - Math.max(-dot(look.n, rd), 0), 0.9);
      c = mix(c, m.hit.mat.edge, clamp(side * 0.92));
      c = mix(c, m.hit.mat.edge, clamp((m.p[0] * 0.12 - m.p[1] * 0.2) * 0.5, 0, 0.22));
      c = mix(c, [1, 1, 1], clamp(smooth(0.84, 1, side) * 0.6 + look.spec * 0.8));
    } else {
      c = mix(c, [1, 1, 1], clamp(look.rim * 0.5 + look.spec * 0.35));
    }
  }
  return { c, t: m.t };
}

function render(name, from, step) {
  const s = scenes[name]();
  s.colors = s.back.map(hex);
  const forward = norm(sub(s.target, s.eye));
  const right = norm(cross(forward, [0, 1, 0]));
  const up = cross(right, forward);
  const scale = Math.tan((s.fov * Math.PI) / 360);
  const aspect = s.width / s.height;
  const SS = s.samples;
  const rows = [];

  for (let y = from; y < s.height; y += step) {
    let seed = (y + 1) * 9973;
    const rand = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
    const row = new Uint8Array(s.width * 3);
    const blur = new Uint8Array(s.width);
    const solid = new Uint8Array(s.width);
    for (let x = 0; x < s.width; x++) {
      const sum = [0, 0, 0];
      let depth = 0;
      let hits = 0;
      for (let i = 0; i < SS * SS; i++) {
        const px = (x + ((i % SS) + 0.5) / SS) / s.width;
        const py = (y + (Math.floor(i / SS) + 0.5) / SS) / s.height;
        const rd = norm(add(forward, add(mul(right, (px * 2 - 1) * scale * aspect), mul(up, (1 - py * 2) * scale))));
        const back = backdrop(s, px, py);
        const out = colour(s, s.eye, rd, back, 0, rand);
        let c = out.c;
        if (out.t !== null) {
          if (s.fog) c = mix(c, back, smooth(s.fog[0], s.fog[1], out.t) * s.fog[2]);
          depth += out.t;
          hits++;
        }
        sum[0] += c[0];
        sum[1] += c[1];
        sum[2] += c[2];
      }
      for (let i = 0; i < 3; i++) row[x * 3 + i] = Math.round(clamp(sum[i] / (SS * SS)) * 255);
      if (hits && s.focus) {
        solid[x] = 1;
        blur[x] = Math.round(smooth(s.zone, s.zone + s.range, Math.abs(depth / hits - s.focus)) * 255);
      }
    }
    rows.push([y, row, blur, solid]);
  }
  return rows;
}

/* ---------- run ---------- */

if (!isMainThread) {
  parentPort.postMessage(render(workerData.name, workerData.from, workerData.step));
} else {
  const sharp = require(path.resolve("node_modules/sharp"));
  const threads = Math.max(1, os.cpus().length - 1);
  (async () => {
    for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(scenes)) {
      const { width, height } = scenes[name]();
      const image = Buffer.alloc(width * height * 3);
      const amount = Buffer.alloc(width * height);
      const solid = Buffer.alloc(width * height);
      const started = Date.now();
      await Promise.all(
        Array.from(
          { length: threads },
          (_, from) =>
            new Promise((resolve, reject) => {
              const worker = new Worker(__filename, { workerData: { name, from, step: threads } });
              worker.on("message", (rows) => {
                for (const [y, row, blur, mask] of rows) {
                  image.set(row, y * width * 3);
                  amount.set(blur, y * width);
                  solid.set(mask, y * width);
                }
                resolve();
              });
              worker.on("error", reject);
            }),
        ),
      );

      /* depth of field: blend towards a blurred copy where the shape is far from the focus distance */
      const raw = { width, height, channels: 3 };
      const soft = await sharp(image, { raw }).blur(width / 220).raw().toBuffer();
      const spread = await sharp(amount, { raw: { width, height, channels: 1 } }).blur(width / 200).raw().toBuffer({ resolveWithObject: true });
      const step = spread.info.channels;
      for (let i = 0; i < width * height; i++) {
        const t = (solid[i] ? amount[i] : Math.max(amount[i], spread.data[i * step])) / 255;
        if (!t) continue;
        for (let k = 0; k < 3; k++) image[i * 3 + k] = Math.round(image[i * 3 + k] * (1 - t) + soft[i * 3 + k] * t);
      }

      await sharp(image, { raw }).png({ compressionLevel: 9 }).toFile(`public/img/${name}.png`);
      console.log(name, `${width}x${height}`, `${Math.round((Date.now() - started) / 1000)}s`);
    }
  })();
}
