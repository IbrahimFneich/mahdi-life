(() => {
// يحضر الموسم كلّ سنة (Kamal al-Din 2:440 nos. 8, 10; al-Kafi 1:331 no. 7, 1:332 no. 15, 1:337-338 no. 6).
// «ويرونه ولا يعرفونه»: they see him and do not know him, so neither the picture nor this file knows him. NO figure below is
// designated: every person is one of the same few white shapes, placed by the same dice, and none is kept, followed,
// lit, enlarged, centred or left room for. There is no place that stands empty for him either.
//   -.05-.09 morning, the road of the pilgrims out of the valley   .09-.36 up over the plain of 'Arafat, noon (captions 1, 2)
//   .355-.385 dissolve   -.43 the House at night from above   .43-.54 down to the ground, the press at the Stone (3)
//   .54-.565 dissolve   -.67 the back wall and its cloth, edge to edge, nobody (4)   .67-.695 dissolve
//   -.905 'Arafat from the ground, then the gravel and a pebble of gold (5a, b, c)   .905-.93 dissolve   -1 morning, the
//   crowd coming out of the valley on to the plain; the gloss
// Two sets in metres (x right, y up, z away), one pinhole camera with a pitch. t moves the walkers, the ring and the cloth.
const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, n) => { let s = 0, a = .5; for (; n--; a /= 2, x = x * 2.03 + 7, y = y * 2.03 + 3) s += a * vn(x, y); return s; };
const ridged = (x, y, n) => { let s = 0, a = .5; for (; n--; a /= 2, x = x * 2.07 + 5, y = y * 2.07 + 9) s += a * (1 - Math.abs(2 * vn(x, y) - 1)); return s; };
const sheet = (w, h) => { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w)); cv.height = Math.max(1, Math.ceil(h)); const g = cv.getContext('2d'); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const R = rng(24408);
let gcv = null; // fine grain from the hash above (the kit's tile repeats its rows and draws upright stripes on bare sand)
const grain = (g) => { if (!gcv) { let c; [gcv, c] = sheet(256, 256); const im = c.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = 128 + (hash(i & 255, i >> 8) + hash((i & 255) + 300, i >> 8) - 1) * 120; im.data.set([v, v, v, 255], i * 4); } c.putImageData(im, 0, 0); } return g.createPattern(gcv, 'repeat'); };

// ---------- the camera ----------
let W = 0, H = 0, wide = true, EX = 0, EY = 0, EZ = 0, FF = 1, CX = 0, CY = 0, rx = 1, rz = 0, fx = 0, fy = 0, fz = 1, ux = 0, uy = 1, uz = 0, PX = 0, PY = 0, PS = 0;
function aim([ex, ey, ez, tx, ty, tz, zoom], sy) {
  EX = ex; EY = ey; EZ = ez;
  const yaw = Math.atan2(tx - ex, tz - ez), pit = Math.atan2(ey - ty, Math.hypot(tx - ex, tz - ez)), cy = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
  rx = cy; rz = -s; fx = s * cp; fy = -sp; fz = cy * cp; ux = s * sp; uy = cp; uz = cy * sp;
  FF = (wide ? Math.min(H * 1.15, W * .78) : W * 1.35) * zoom; CX = W * (wide ? .37 : .5); CY = H * sy;
}
const dep = (x, y, z) => (x - EX) * fx + (y - EY) * fy + (z - EZ) * fz;
const pj = (x, y, z) => { const dx = x - EX, dy = y - EY, dz = z - EZ, f = dx * fx + dy * fy + dz * fz; if (f < .25) return false; PS = FF / f; PX = CX + (dx * rx + dz * rz) * PS; PY = CY - (dx * ux + dy * uy + dz * uz) * PS; return true; };
const horizon = () => CY + FF * fy / Math.max(.05, uy); // the screen's height of the level horizon
function poly(g, pts, begin = true) { // world points, clipped at the near plane
  const C = pts.map(([x, y, z]) => { const dx = x - EX, dy = y - EY, dz = z - EZ; return [dx * rx + dz * rz, dx * ux + dy * uy + dz * uz, dx * fx + dy * fy + dz * fz]; }), out = [];
  for (let i = 0; i < C.length; i++) { const a = C[i], b = C[(i + 1) % C.length], ia = a[2] >= .3, ib = b[2] >= .3; if (ia) out.push(a); if (ia !== ib) { const k = (.3 - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, .3]); } }
  if (out.length < 3) return false;
  if (begin) g.beginPath();
  out.forEach(([r, u, f], i) => { const X = CX + r * FF / f, Y = CY - u * FF / f; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
  g.closePath(); return true;
}
const cr1 = (a, b, c, d, k) => .5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k);
function along(K, p) { // [p, ...values] → the values at p, through every key
  let i = 1; while (i < K.length - 1 && p > K[i][0]) i++;
  const A = K[Math.max(0, i - 2)], B = K[i - 1], C = K[i], D = K[Math.min(K.length - 1, i + 1)], k = c01((p - B[0]) / (C[0] - B[0]));
  return B.slice(1).map((_, j) => cr1(A[j + 1], B[j + 1], C[j + 1], D[j + 1], k));
}

// ---------- the light: 0 morning, 1 noon, 2 the night ----------
const LIGHT = [
  { sky: [[92, 124, 168], [186, 184, 190], [250, 214, 170]], sun: [-.8, .32, -.3], sunC: [1.12, .92, .7], amb: [.66, .63, .68], hz: [238, 208, 176], cl: [255, 246, 232], cm: [226, 208, 190], cd: [142, 136, 158] },
  { sky: [[72, 118, 172], [142, 178, 204], [228, 220, 200]], sun: [-.42, .82, -.38], sunC: [.86, .82, .74], amb: [.42, .44, .5], hz: [224, 216, 200], cl: [255, 253, 246], cm: [233, 230, 223], cd: [172, 177, 192] },
  { sky: [[8, 13, 32], [18, 26, 52], [44, 48, 78]], hz: [40, 44, 72], cl: [240, 214, 176], cm: [172, 162, 160], cd: [84, 84, 112] },
];
LIGHT.slice(0, 2).forEach((l) => { const n = Math.hypot(...l.sun); l.sun = l.sun.map((v) => v / n); });
const DARK = [56, 50, 50]; // head, hands and feet of everyone: one neutral tone, no face and no skin
const lightAt = (k) => { if (k === 2) return LIGHT[2]; const a = LIGHT[0], b = LIGHT[1], o = {}; for (const q in a) o[q] = q === 'sky' ? a.sky.map((v, i) => lerp3(v, b.sky[i], k)) : lerp3(a[q], b[q], k); return o; };

// ---------- the people: a few white shapes, stamped ----------
function blob(P, pts) { const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let q = m(pts[n - 1], pts[0]); P.moveTo(...q); for (let i = 0; i < n; i++) { q = m(pts[i], pts[(i + 1) % n]); P.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); } P.closePath(); }
const line = (g, w, c, ...P) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
// unit coordinates: 1 = standing height, feet at 0, facing +x. kind 0 a man in his two cloths, 1 the same with his hands raised,
// 2 a veiled woman; sit; s the step of the gait (-1..1)
function figure(g, dir, kind, sit, s, T) {
  const body = new Path2D(), c = css(T.m), dk = css(T.k);
  g.save(); g.scale(dir, 1);
  if (sit) {
    blob(body, [[-.24, .0], [-.23, -.16], [-.15, -.42], [-.08, -.5], [.05, -.5], [.13, -.42], [.2, -.2], [.3, -.1], [.3, 0], [0, .015]]);
    if (kind === 2) blob(body, [[-.1, -.44], [-.09, -.6], [0, -.68], [.08, -.62], [.09, -.44]]);
    else { line(g, .055, dk, [0, -.48], [.015, -.56]); g.fillStyle = dk; g.beginPath(); g.ellipse(.02, -.59, .055, .064, 0, 0, TAU); g.fill(); }
  } else if (kind === 2) blob(body, [[-.17 + s * .03, 0], [-.165, -.25], [-.15, -.5], [-.14, -.72], [-.1, -.82], [-.075, -.92], [-.04, -.985], [.03, -.985], [.075, -.92], [.09, -.82], [.13, -.72], [.145, -.5], [.165, -.25], [.17 + s * .03, 0], [0, .01]]);
  else {
    line(g, .05, dk, [-.035 - s * .02, -.2], [-.04 + s * .1, -.015 - Math.max(0, -s) * .02], [s * .1, -.008]); line(g, .05, dk, [.035 + s * .02, -.2], [.035 - s * .1, -.015 - Math.max(0, s) * .02], [.075 - s * .1, -.008]);
    line(g, .055, dk, [0, -.82], [.012, -.9]); g.fillStyle = dk; g.beginPath(); g.ellipse(.018, -.925, .054, .064, .06, 0, TAU); g.fill();
    if (kind === 1) { line(g, .036, dk, [.16, -.9], [.185, -.985]); line(g, .036, dk, [.1, -.92], [.12, -1.0]); }
    blob(body, [[-.12, -.6], [.115, -.6], [.13, -.4], [.135 - s * .03, -.13], [.0, -.12], [-.135 - s * .03, -.13], [-.135, -.4]]);
    blob(body, [[-.145, -.8], [-.1, -.86], [-.02, -.872], [.07, -.86], [.125, -.8], [.14, -.62], [.12, -.47], [-.02, -.43], [-.13, -.46], [-.15, -.62]]);
  }
  g.fillStyle = c; g.fill(body);
  g.save(); g.clip(body); g.scale(dir, 1); // the light stays on the left whichever way they face
  let q = g.createLinearGradient(-.19, 0, .19, 0); q.addColorStop(0, css(T.l)); q.addColorStop(.38, css(T.l, .25)); q.addColorStop(.55, css(T.d, .12)); q.addColorStop(1, css(T.d, .95)); g.fillStyle = q; g.fillRect(-.4, -1.05, .8, 1.1);
  q = g.createLinearGradient(0, sit ? -.3 : -.5, 0, 0); q.addColorStop(0, css(T.d, 0)); q.addColorStop(1, css(T.d, .4)); g.fillStyle = q; g.fillRect(-.4, -1.05, .8, 1.1); g.scale(dir, 1);
  const fold = css(T.d, .7);
  if (sit) { line(g, .012, fold, [-.08, -.42], [-.1, -.18], [.1, -.06]); line(g, .012, fold, [.06, -.4], [.12, -.18], [.24, -.08]); }
  else if (kind === 2) { line(g, .012, fold, [-.03, -.8], [-.06, -.4], [-.07 + s * .03, 0]); line(g, .012, fold, [.06, -.78], [.06, -.4], [.08 + s * .03, 0]); }
  else { line(g, .013, fold, [.09, -.84], [-.02, -.68], [-.13, -.56]); line(g, .011, fold, [.12, -.76], [.03, -.6], [-.08, -.49]); line(g, .016, fold, [-.13, -.46], [.0, -.43], [.12, -.47]); line(g, .011, fold, [-.02, -.42], [-.03 - s * .02, -.14]); line(g, .011, fold, [.06, -.43], [.07 - s * .02, -.14]); }
  g.restore();
  if (!sit && kind !== 2) { // the arm under the cloth
    const A = kind === 1 ? [[.06, -.8], [.1, -.7], [.16, -.9]] : [[.05, -.79], [.075 - s * .03, -.65], [.08 - s * .07, -.52]];
    line(g, .075, css(lerp3(T.m, T.d, .3)), ...A); line(g, .06, c, ...A); if (kind === 1) line(g, .05, c, [.03, -.8], [.07, -.76], [.1, -.92]);
  }
  g.restore();
}
function camelS(g, dir, s, T) {
  const c = css(lerp3([170, 130, 84], T.d, .15)), dk = css(lerp3([112, 82, 54], T.d, .2)); g.save(); g.scale(dir, 1); const ph = s * TAU / 4;
  [[-.24, 0, 0], [.2, Math.PI, 0], [-.17, Math.PI, 1], [.26, 0, 1]].forEach(([x, o, near]) => { const k = Math.sin(ph + o), q = near ? c : dk; line(g, .058, q, [x, -.45], [x + k * .045 + .012, -.23]); line(g, .036, q, [x + k * .045 + .012, -.23], [x + k * .11, -.012]); });
  const b = new Path2D(); b.ellipse(0, -.53, .34, .15, 0, 0, TAU); b.ellipse(-.02, -.69, .13, .13, 0, 0, TAU); g.fillStyle = c; g.fill(b);
  g.strokeStyle = c; g.lineWidth = .085; g.beginPath(); g.moveTo(.26, -.53); g.quadraticCurveTo(.43, -.4, .44, -.68); g.quadraticCurveTo(.44, -.84, .47, -.9); g.stroke(); g.fillStyle = c; g.beginPath(); g.ellipse(.525, -.905, .085, .042, .14, 0, TAU); g.fill(); line(g, .03, dk, [-.32, -.56], [-.37, -.34]);
  g.fillStyle = css(lerp3([128, 92, 66], T.d, .2)); g.beginPath(); g.ellipse(0, -.58, .2, .19, 0, 0, TAU); g.fill(); g.fillStyle = css(lerp3([206, 186, 148], T.d, .1)); g.beginPath(); g.ellipse(-.02, -.7, .15, .1, 0, 0, TAU); g.fill();
  line(g, .014, 'rgba(70,46,30,.8)', [-.09, -.76], [-.11, -.42]); line(g, .014, 'rgba(70,46,30,.8)', [.08, -.75], [.1, -.42]);
  const q = g.createLinearGradient(0, -.8, 0, -.3); q.addColorStop(0, css(T.l, .28)); q.addColorStop(.5, css(T.l, 0)); q.addColorStop(1, 'rgba(40,26,30,.3)'); g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(-.7, -1, 1.4, 1); g.restore();
}
// a tent, 1 = its ridge height: 0 long, of goat hair; 1 white canvas, one pole; 2 a low pale awning on poles
function tent(g, kind, T) {
  const P = (c, pts) => { g.fillStyle = css(c); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); }, rope = css(T.d, .7);
  if (kind === 0) {
    const a = lerp3([94, 74, 62], T.l, .08), b = lerp3([58, 46, 44], T.d, .12);
    [[-1.5, -1.0], [1.5, 1.05], [-1.4, -.6], [1.42, .7]].forEach(([x, u]) => line(g, .018, rope, [x, 0], [u, -.66]));
    P(b, [[-1.05, 0], [-1.05, -.5], [1.05, -.5], [1.05, 0]]);
    g.fillStyle = css(a); g.beginPath(); g.moveTo(-1.2, -.42); g.quadraticCurveTo(-.95, -.6, -.72, -.96); g.quadraticCurveTo(-.36, -.78, 0, -1); g.quadraticCurveTo(.36, -.78, .72, -.96); g.quadraticCurveTo(.95, -.6, 1.2, -.42); g.quadraticCurveTo(.6, -.5, 0, -.46); g.quadraticCurveTo(-.6, -.5, -1.2, -.42); g.fill();
    for (let i = -5; i < 6; i++) line(g, .02, i % 2 ? 'rgba(206,182,146,.28)' : 'rgba(20,14,16,.3)', [i * .2, -.5 - .3 * Math.abs(Math.cos(i))], [i * .22, -.47]);
    [-.72, 0, .72].forEach((x) => line(g, .03, css([110, 86, 60]), [x, -.46], [x, 0]));
  } else if (kind === 1) {
    line(g, .016, rope, [-1.25, 0], [-.4, -.62]); line(g, .016, rope, [1.25, 0], [.4, -.62]);
    P(T.m, [[0, -1], [-.5, -.5], [-.86, -.42], [-.8, 0], [.8, 0], [.86, -.42], [.5, -.5]]);
    P(T.l, [[0, -1], [-.5, -.5], [-.86, -.42], [-.8, 0], [-.22, 0], [-.12, -.45]]); P(lerp3(T.m, T.d, .75), [[0, -1], [.5, -.5], [.86, -.42], [.8, 0], [.42, 0], [.3, -.46]]);
    P(lerp3([70, 58, 56], T.d, .2), [[0, -.62], [-.2, 0], [.2, 0]]); line(g, .018, css(T.d, .6), [-.86, -.42], [-.12, -.45], [.3, -.46], [.86, -.42]); line(g, .025, css([110, 86, 60]), [0, -1.08], [0, -.98]);
  } else {
    P(lerp3([92, 80, 76], T.d, .25), [[-.9, -.5], [.95, -.5], [.95, 0], [-.9, 0]]); [-.95, -.3, .35, .98].forEach((x) => line(g, .035, css([128, 104, 74]), [x, -.66], [x, 0]));
    g.fillStyle = css(lerp3(T.m, [214, 196, 160], .5)); g.beginPath(); g.moveTo(-1.1, -.6); g.lineTo(-.85, -.95); g.quadraticCurveTo(0, -.84, .9, -.98); g.lineTo(1.12, -.6); g.quadraticCurveTo(.66, -.54, .35, -.62); g.quadraticCurveTo(0, -.54, -.3, -.62); g.quadraticCurveTo(-.7, -.54, -1.1, -.6); g.fill();
    line(g, .03, css(T.l, .8), [-.85, -.94], [0, -.86], [.9, -.97]);
  }
}
const SP = new Map(), SIZES = [12, 30, 74, 190, 430];
// what: 'p' person, 'c' camel, 't' tent; l the light in fifths (10 = the night); hz the haze in sixths
function stamp(g, d, what, x, y, h, wk, dir, kind, sit, step, l, hz, tint) {
  const px = h * d; let si = 0; while (si < SIZES.length - 1 && SIZES[si] < px) si++;
  const key = ((((((((what === 'p' ? 0 : what === 'c' ? 1 : 2) * 3 + kind) * 2 + sit) * 8 + step + 2) * 2 + (dir > 0 ? 1 : 0)) * 11 + l) * 7 + hz) * 3 + tint) * 5 + si; let s = SP.get(key);
  if (!s) {
    const L = lightAt(l === 10 ? 2 : l / 5), k = hz / 6 * .86, v = [[0, 0, 0], [-7, -8, -12], [-4, 0, 7]][tint], f = (c) => lerp3(c.map((u, i) => u + v[i]), L.hz, k), wd = what === 'p' ? .84 : what === 'c' ? 1.4 : 3.2, sz = SIZES[si], [cv, q] = sheet(sz * wd, sz * 1.16);
    q.translate(sz * wd / 2, sz * 1.1); q.scale(sz, sz);
    const T = { l: f(L.cl), m: f(L.cm), d: f(L.cd), k: lerp3(DARK, L.hz, k) };
    if (what === 'p') figure(q, dir, kind, sit, step / 2, T); else { what === 'c' ? camelS(q, dir, step, T) : tent(q, kind, T); if (k > 0) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = css(L.hz, k * .8); q.fillRect(0, 0, cv.width, cv.height); } }
    SP.set(key, s = [cv, wd]);
  }
  const w = h * s[1] * wk; g.drawImage(s[0], x - w / 2, y - h * 1.1, w, h * 1.16);
}
const kindOf = (a) => (a < .62 ? 0 : a < .78 ? 1 : 2);

// ---------- set A: the plain ----------
const VC = (z) => 34 * Math.sin(z * .0085 + .5) - 14, VW = (z) => 46 + 24 * smooth(c01((z + 160) / 200)) + 260 * smooth(c01((z - 20) / 90)); // the valley's middle and half-width
const HILL = [-60, 455, 165, 84]; // the mountain of 'Arafat: x, z, reach, height
function height(x, z) {
  let y = .5 * (vn(x * .03, z * .03) - .5);
  const s1 = smooth(c01((95 - z) / 130)), cut = smooth(c01((Math.abs(x - VC(z)) - VW(z)) / 95)), r = Math.hypot(x * .8, z - 380), m = Math.max(s1 * cut, smooth(c01((r - 800) / 620)));
  if (m > 0) y += m * (40 + 175 * ridged(x / 210 + 3, z / 210, 4) + (r > 800 ? 95 * fbm(x / 420, z / 420 + 5, 2) : 0) - 28);
  const hx = x - HILL[0], hz = z - HILL[1], d = Math.hypot(hx, hz * 1.1) / HILL[2];
  if (d < 1) y += HILL[3] * smooth(1 - d) * (.72 + .56 * ridged(x / 42, z / 42, 4));
  return y;
}
const ROAD = (() => { // the pilgrims' road, out of the valley and on to the plain
  const K = [[VC(-460), -460], [VC(-330), -330], [VC(-210), -210], [VC(-110) - 6, -110], [-52, -48], [-34, -4], [2, 22], [30, 48], [28, 92], [4, 150], [-26, 230], [-44, 330]], P = []; let L = 0;
  for (let i = 1; i < K.length; i++) for (let j = 0; j < 12; j++) { const A = K[Math.max(0, i - 2)], B = K[i - 1], C = K[i], D = K[Math.min(K.length - 1, i + 1)], k = j / 12, x = cr1(A[0], B[0], C[0], D[0], k), z = cr1(A[1], B[1], C[1], D[1], k), o = P[P.length - 1]; if (o) L += Math.hypot(x - o[0], z - o[1]); P.push([x, z, L]); }
  return P;
})();
const RL = ROAD[ROAD.length - 1][2];
const roadAt = (s) => { let a = 0, b = ROAD.length - 1; while (b - a > 1) { const m = (a + b) >> 1; ROAD[m][2] <= s ? (a = m) : (b = m); } const A = ROAD[a], B = ROAD[b], l = B[2] - A[2], k = (s - A[2]) / l; return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, (B[0] - A[0]) / l, (B[1] - A[1]) / l]; };
const roadD = (x, z) => { let m = 1e9; for (let i = 0; i < ROAD.length; i += 2) m = Math.min(m, (x - ROAD[i][0]) ** 2 + (z - ROAD[i][1]) ** 2); return Math.sqrt(m); };
const CAMP = [150, 205], VDIR = Math.atan2(HILL[0] - 150, HILL[1] - 205); // where we stand for the ground view, and which way we look
const TENTS = [];
for (let n = 0; n < 4000 && TENTS.length < 420; n++) { // camps, each a knot of tents with lanes between
  const cx = (R() - .5) * 860, cz = 70 + R() * 760, m = 4 + (R() * 9 | 0), sp = 11 + R() * 7;
  for (let i = 0; i < m; i++) {
    const x = cx + (R() - .5) * sp * 4.4, z = cz + (R() - .5) * sp * 3.4;
    if (Math.abs(x) > VW(z) - 40 + (z > 120 ? 400 : 0) || roadD(x, z) < 15 || Math.hypot(x - HILL[0], z - HILL[1]) < 165 || Math.hypot(x - CAMP[0], z - CAMP[1]) < 34 || (z < 100 && Math.abs(x) < 60)) continue;
    if (TENTS.some((o) => Math.abs(o.x - x) < 9 && Math.abs(o.z - z) < 6)) continue;
    const a = R(); TENTS.push({ x, z, y: height(x, z), k: a < .4 ? 0 : a < .78 ? 1 : 2, h: 2.7 + R() * 1.3 });
  }
}
// those who walk go round wide circles, so nobody ever appears or vanishes: r the circle, a their place on it, w the way round
const circle = () => ({ r: 9 + R() * 16, a: R() * TAU, w: R() < .5 ? -1 : 1 });
const goRound = (o, m) => { const a = o.c.a + o.c.w * m / o.c.r; return [o.x + Math.cos(a) * o.c.r, o.z + Math.sin(a) * o.c.r, -Math.sin(a) * o.c.w, Math.cos(a) * o.c.w]; };
const PEOPLE = []; // everyone on the plain: the same dice for all
const drop = (x, z, wlk) => { if (z < 160 && height(x, z) > 2) return; /* not up the valley's flanks */ PEOPLE.push({ x, z, by: Math.hypot(x - CAMP[0], z - CAMP[1]) < 62 + (wlk ? 26 : 0),  y: height(x, z), k: wlk ? (R() < .8 ? 0 : 2) : kindOf(R()), sit: !wlk && R() < .3 ? 1 : 0, dir: R() < .5 ? -1 : 1, h: 1.62 + R() * .2, ti: R() * 3 | 0, c: wlk ? circle() : null, ph: R() * 4 }); };
for (let n = 0; n < 20000 && PEOPLE.length < 7600; n++) { // round the tents and over the plain between, in groups
  const o = TENTS[R() * TENTS.length | 0], near = R() < .4, cx = near ? o.x : (R() - .5) * 620, cz = near ? o.z - 2 : 55 + R() ** 1.3 * 640, m = 3 + R() * 9 | 0, sp = near ? 13 : 7 + R() * 9;
  if (roadD(cx, cz) < 9 || Math.hypot(cx - HILL[0], cz - HILL[1]) < 120 || cz < 50) continue;
  for (let i = 0; i < m; i++) drop(cx + (R() + R() - 1) * sp, cz + (R() + R() - 1) * sp, R() < .22);
}
for (let i = 0; i < 3000; i++) { const a = -Math.PI * (R() * 1.1 - .05), r = i < 1300 ? 30 + R() * 108 : 112 + R() ** 1.7 * 150; drop(HILL[0] + Math.cos(a) * r, HILL[1] + Math.sin(a) * r / 1.1, 0); } // on the mountain's near side and thick at its foot
for (let n = 0; n < 190; n++) { const cx = -130 + R() * 260, cz = 105 + R() * 170, m = 3 + R() * 7 | 0; if (roadD(cx, cz) > 7) for (let i = 0; i < m; i++) drop(cx + (R() + R() - 1) * 8, cz + (R() + R() - 1) * 8, R() < .25); }
const TRAIN = Array.from({ length: 1500 }, (_, i) => ({ s: R() * RL, o: R() + R() + R() - 1.5, k: R() < .82 ? 0 : 2, h: 1.62 + R() * .2, ti: R() * 3 | 0, ph: R() * 4, v: .85 + R() * .3, c: i % 21 === 0 }));
const LOCAL = []; // the ground view: a crowd on every side, sitting, standing, and many walking off every way
for (let n = 0; n < 40000 && LOCAL.length < 330; n++) {
  const a = VDIR + (R() - .5) * 2.1, r = 14 + R() ** 1.2 * 60, c = R() < .42 ? circle() : null, x = CAMP[0] + Math.sin(a) * r, z = CAMP[1] + Math.cos(a) * r;
  if (c ? Math.abs(r - c.r) < 15 || r < c.r : LOCAL.some((o) => !o.c && Math.hypot(o.x - x, o.z - z) < 1 + r * .02) || (r < 19 && LOCAL.filter((o) => !o.c && o.r < 19).length > 26)) continue;
  LOCAL.push({ x, z, r, y: 0, k: c ? (R() < .8 ? 0 : 2) : kindOf(R()), sit: !c && R() < .5 ? 1 : 0, dir: R() < .5 ? -1 : 1, h: 1.66 + R() * .12, ti: R() * 3 | 0, c, ph: R() * 4 });
}
const sD = Math.sin(VDIR), cD = Math.cos(VDIR), near = (a, r) => [CAMP[0] + sD * r + cD * a, CAMP[1] + cD * r - sD * a]; // a to the right, r ahead of where we stand
const [gx, gz] = near(-.2, 1.32), GOLD = { x: gx, z: gz, r: .021, k: 9, a: 1 };
const STONES = Array.from({ length: 2600 }, (_, i) => { const r = .5 + R() ** 1.9 * 12, a = (R() - .5) * (1.6 + r * 1.7), [x, z] = near(a, r); return { x, z, r: i < 900 ? .007 + R() ** 2.4 * .026 : .003 + R() * .006, k: R() * 9 | 0, a: R() < .5 ? -1 : 1 }; }).filter((o) => Math.hypot(o.x - gx, o.z - gz) > .05).concat(GOLD).sort((a, b) => Math.hypot(b.x - CAMP[0], b.z - CAMP[1]) - Math.hypot(a.x - CAMP[0], a.z - CAMP[1]));
const stoneCv = [];
function stoneSheet(k, gold) { // one pebble: a rough many-sided lump, light on its upper left
  const id = k * 8 + Math.round(gold * 7); if (stoneCv[id]) return stoneCv[id];
  const [cv, g] = sheet(120, 100), r = rng(91 + k * 17), n = k === 9 ? 11 : 9, base = lerp3([[176, 150, 118], [146, 126, 108], [196, 176, 146], [124, 108, 98], [168, 136, 106], [206, 190, 166], [138, 122, 112], [158, 140, 120], [184, 158, 128], [158, 138, 112]][k], [214, 158, 44], gold), P = [];
  for (let i = 0; i < n; i++) { const a = i / n * TAU, q = k === 9 ? (i % 2 ? .8 : 1.02) : .8 + r() * .24; P.push([60 + Math.cos(a) * 46 * q, 52 + Math.sin(a) * 33 * q]); }
  const top = [52, 40];
  P.forEach((a, i) => { const b = P[(i + 1) % n], an = Math.atan2((a[1] + b[1]) / 2 - 52, (a[0] + b[0]) / 2 - 60), l = .5 - .5 * Math.cos(an - Math.PI * .22) + (r() - .5) * .16; g.fillStyle = g.strokeStyle = css(lerp3(lerp3(base, [48, 34, 34], .5 - .12 * gold), lerp3(base, gold > .5 ? [255, 240, 176] : [250, 240, 222], .55), c01(l))); g.lineWidth = 1; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(top[0] + (r() - .5) * 18, top[1] + (r() - .5) * 10); g.lineTo(...top); g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = css(lerp3(base, gold > .5 ? [255, 236, 160] : [250, 240, 222], .45), .85); g.beginPath(); g.ellipse(top[0], top[1], 17, 9, -.2, 0, TAU); g.fill();
  return (stoneCv[id] = cv);
}
// [p, eye, target, zoom, screen height of the target], wide then phone
const KA_ = [[-.05, -6, 6, -34, 4, 1, 34, 1.1, .64], [.03, -2, 7, -26, 4, 1, 48, 1.1, .64], [.1, 2, 20, 0, -16, 0, 190, 1.1, .56], [.2, 6, 27, 40, -34, 4, 300, 1.2, .5], [.29, 12, 25, 80, -42, 8, 360, 1.25, .5], [.39, 20, 23, 120, -52, 10, 400, 1.3, .5]];
const KAm = [[-.05, -6, 6, -34, 0, 1, 34, .9, .74], [.03, -4, 7, -26, 2, 1, 48, .9, .74], [.1, 2, 22, 0, -20, 0, 190, 1.0, .72], [.2, 6, 29, 40, -38, 4, 300, 1.2, .68], [.29, 10, 27, 80, -48, 8, 360, 1.25, .68], [.39, 16, 25, 120, -56, 10, 400, 1.3, .68]];
const groundCam = (p) => { const k = smooth(seg(p, .765, .855)), y0 = height(...CAMP), [tx, tz] = near(mix(0, -.06, k), mix(26, 1.5, k)); return [CAMP[0], y0 + mix(1.5, .62, k), CAMP[1], tx, y0 + mix(1.05, 0, k), tz, mix(1.1, 1.22, k)]; };
const KM = [[.88, 58, 15, 236, -14, 3, 30, 1.1, .5], [1.06, 70, 26, 284, -16, 3, 40, 1.1, .5]];

function paintLandA(st, d, lk, L) { // sky, land, road: a sheet, repainted only when the camera or the light has moved
  if (!st.land || st.land.width !== Math.ceil(W * d) || st.land.height !== Math.ceil(H * d)) { [st.land, st.lg] = sheet(W * d, H * d); st.lk = ''; }
  const key = [EX, EY, EZ, fx, fy, fz, FF, CY, lk].map((v) => v.toFixed(4)).join(); if (key === st.lk) return st.land; st.lk = key;
  const g = st.lg, hy = horizon(); g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  let q = g.createLinearGradient(0, Math.min(-40, hy - H * .8), 0, Math.max(10, hy)); q.addColorStop(0, css(L.sky[0])); q.addColorStop(.55, css(L.sky[1])); q.addColorStop(1, css(L.sky[2])); g.fillStyle = q; g.fillRect(0, 0, W, H);
  if (hy > 30) { // thin high cloud
    st.cir ||= (() => { const [cv, c] = sheet(420, 150), im = c.createImageData(420, 150); for (let y = 0, n = 0; y < 150; y++) for (let x = 0; x < 420; x++, n += 4) { const v = fbm(x / 60 + y / 50, y / 13 + fbm(x / 50, y / 40, 2) * 3, 5); im.data[n] = im.data[n + 1] = im.data[n + 2] = 255; im.data[n + 3] = 255 * c01((v - .5) * 2.4) * smooth(c01(y / 40)) * smooth(c01((150 - y) / 60)) * .5; } c.putImageData(im, 0, 0); return cv; })();
    const cw = Math.max(W, hy * 2.4), sh = Math.atan2(fx, fz) * FF * .5; g.drawImage(st.cir, CX - cw * .6 - sh % 200, hy * .02, cw * 1.3, hy * .8);
  }
  const NS = 104, NK = 264, step = 2, NC = NK / step + 1, n = NS * (NK + 1);
  if (!st.TX) { for (const a of ['TX', 'TY', 'WX', 'WY', 'WZ']) st[a] = new Float32Array(n); st.TC = new Float32Array(NS * NC * 3); }
  const { TX, TY, WX, WY, WZ, TC } = st, yaw = Math.atan2(fx, fz), dn = Math.max(.5, EY * .3), ex = Math.max(0, -fy) * .5 + .02, aL = Math.atan((CX + 40) / FF) * 1.02 + ex, aR = Math.atan((W - CX + 40) / FF) * 1.02 + ex;
  for (let i = 0; i < NS; i++) {
    const r = dn * (2900 / dn) ** (1 - i / (NS - 1)); // far to near, as the raster wants it
    for (let k = 0; k <= NK; k++) {
      const a = yaw - aL + (aL + aR) * k / NK, c = 1 / Math.cos(a - yaw), x = EX + Math.sin(a) * r * c, z = EZ + Math.cos(a) * r * c, y = height(x, z), o = i * (NK + 1) + k;
      WX[o] = x; WY[o] = y; WZ[o] = z; if (pj(x, y, z)) { TX[o] = PX; TY[o] = PY; } else { TX[o] = CX + (k / NK - .5) * W * 3; TY[o] = H * 3; }
    }
  }
  const col = [0, 0, 0];
  for (let i = 0; i < NS; i++) for (let c = 0; c < NC; c++) {
    const k = c * step, o = i * (NK + 1) + k, a = i * (NK + 1) + Math.max(0, k - 2), b = i * (NK + 1) + Math.min(NK, k + 2), e = Math.max(0, i - 1) * (NK + 1) + k, f = Math.min(NS - 1, i + 1) * (NK + 1) + k;
    const ax = WX[b] - WX[a], ay = WY[b] - WY[a], az = WZ[b] - WZ[a], bx = WX[f] - WX[e], by = WY[f] - WY[e], bz = WZ[f] - WZ[e];
    let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const l = Math.hypot(nx, ny, nz) * (ny < 0 ? -1 : 1) || 1; nx /= l; ny /= l; nz /= l;
    const x = WX[o], z = WZ[o], r = Math.hypot(x - EX, z - EZ), rock = smooth(c01((WY[o] - 2.5) / 16)), li = Math.max(0, nx * L.sun[0] + ny * L.sun[1] + nz * L.sun[2]), tn = fbm(x * .012, z * .012, 3) - .45 + (r < 260 ? (vn(x * .21, z * .21) - .5) * .32 : 0) + (r < 30 ? (vn(x * 2.3, z * 2.3) - .5) * .3 : 0), hz = c01(1 - Math.exp(-r / (rock > .5 ? 2600 : 2100))) * .88;
    for (let j = 0; j < 3; j++) { const base = mix([198, 164, 120][j], [136, 106, 88][j], rock) * (1 + tn * .38); col[j] = base * (L.amb[j] + L.sunC[j] * li * mix(.78, 1, rock)); TC[(i * NC + c) * 3 + j] = Math.min(255, mix(col[j], L.hz[j], hz)); }
  }
  terrainRaster(st, g, W, H, NS, NK, step, TX, TY, TC);
  g.save(); g.beginPath(); g.rect(0, Math.max(0, hy + H * .03), W, H); g.clip(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .2; g.fillStyle = st.pat ||= grain(g); g.fillRect(0, 0, W, H); g.restore();
  const re = ROAD[ROAD.length - 1], y1 = pj(re[0], 0, re[1]) ? PY : 1e4, y2 = pj(4, 0, 150) ? PY : 1e4; // it is lost among the crowd at its far end
  for (const [w, al] of [[8.5, .07], [7.2, .08], [5.9, .1], [4.6, .11], [3.2, .12], [1.8, .12]]) { // the trodden road
    g.beginPath(); for (let i = 0; i < ROAD.length - 1; i++) { const A = ROAD[i], B = ROAD[i + 1], sw = (u) => w * (1 + smooth(c01((u[1] + 30) / 340)) * 2.2), l = Math.hypot(B[0] - A[0], B[1] - A[1]), nx = (B[1] - A[1]) / l, nz = -(B[0] - A[0]) / l, a = sw(A), b = sw(B), ya = height(A[0], A[1]) + .05, yb = height(B[0], B[1]) + .05; if (dep(A[0], 0, A[1]) < 4 || dep(B[0], 0, B[1]) < 4) continue; poly(g, [[A[0] - nx * a, ya, A[1] - nz * a], [B[0] - nx * b, yb, B[1] - nz * b], [B[0] + nx * b, yb, B[1] + nz * b], [A[0] + nx * a, ya, A[1] + nz * a]], false); }
    const c = lerp3([238, 220, 184], L.hz, .25); if (y1 < y2 && y2 < 9e3) { const v = g.createLinearGradient(0, y1, 0, y2); v.addColorStop(0, css(c, 0)); v.addColorStop(1, css(c, al)); g.fillStyle = v; } else g.fillStyle = css(c, al); g.fill();
  }
  if (hy > -20 && hy < H) { q = g.createLinearGradient(0, hy - H * .16, 0, hy + H * .12); q.addColorStop(0, css(L.hz, 0)); q.addColorStop(.58, css(L.hz, .34)); q.addColorStop(1, css(L.hz, 0)); g.fillStyle = q; g.fillRect(0, hy - H * .16, W, H * .28); } // the dust that hangs over the plain
  return st.land;
}
function drawA(g, st, p, t, d) {
  const ground = p > .6 && p < .9175, last = !ground && p > .6, lk = ground ? .92 : last ? .12 : smooth(seg(p, -.02, .13)), L = lightAt(lk), li = Math.round(lk * 5);
  let c, sy; if (ground) { c = groundCam(p); sy = mix(wide ? .56 : .7, wide ? .6 : .72, smooth(seg(p, .765, .855))); } else { const k = along(last ? KM : wide ? KA_ : KAm, p); sy = last && !wide ? .7 : k[7]; c = k.slice(0, 7); }
  aim(c, sy);
  const land = paintLandA(st, d, lk, L), FAR = 120;
  const shx = -L.sun[0] / L.sun[1], shz = -L.sun[2] / L.sun[1], walk = p * 900 + t * 1.1; let list = [], shade = new Path2D();
  // x, y the ground there, z; h metres; wd the shadow's half-width; far true: only what stands beyond FAR, false: only what is nearer
  const put = (what, x, y, z, h, wd, dir, kind, sit, step, tint, far) => {
    const dx = x - EX, dy = y - EY, dz = z - EZ, f = dx * fx + dy * fy + dz * fz; if (f < 1 || (far !== undefined && far !== f > FAR)) return;
    const q = FF / f, hp = h * q, X = CX + (dx * rx + dz * rz) * q; if (hp < 1.1 || X < -hp * 1.6 || X > W + hp * 1.6) return; const Y = CY - (dx * ux + dy * uy + dz * uz) * q; if (Y < -20 || Y - hp * 1.1 > H) return;
    if (hp > 6) { const e = Math.min(h, 4) * .92, w = wd * hp; if (pj(x + shx * e, y, z + shz * e)) { shade.moveTo(X - w, Y); shade.quadraticCurveTo(PX - w * .7, PY, PX, PY); shade.quadraticCurveTo(PX + w * .7, PY, X + w, Y); shade.quadraticCurveTo(X, Y + w * .5, X - w, Y); shade.closePath(); } }
    list.push([f, what, X, Y, hp, dir, kind, sit, step, Math.min(6, Math.round((1 - Math.exp(-f / 900)) * 6.4)), tint]);
  };
  const gravel = () => { // the gravel at our feet, and the one that is gold
    const au = smooth(seg(p, .8, .85));
    for (const o of STONES) { if (!pj(o.x, height(o.x, o.z), o.z) || PY > H + 40 || PX < -40 || PX > W + 40) continue; const r = o.r * PS; if (r < .5) continue; if (r < 2.4) { g.fillStyle = o.k % 2 ? 'rgba(112,88,70,.55)' : 'rgba(250,234,206,.55)'; g.fillRect(PX - r, PY - r * .7, r * 2, r * 1.2); continue; } g.fillStyle = 'rgba(60,44,52,.4)'; g.beginPath(); g.ellipse(PX + r * .5, PY + r * .22, r * 1.15, r * .5, .1, 0, TAU); g.fill(); g.save(); g.translate(PX, PY - r * .3); g.scale(o.a * r / 46, r / 46); g.drawImage(stoneSheet(o.k, o === GOLD ? au : 0), -60, -52); g.restore(); }
  };
  const flush = (c) => { c.fillStyle = `rgba(56,42,66,${mix(.34, .32, lk)})`; c.fill(shade); if (c === g && ground) gravel(); list.sort((a, b) => b[0] - a[0]); for (const e of list) stamp(c, d, e[1], e[2], e[3], e[4], 1, e[5], e[6], e[7], e[8], li, e[9], e[10]); st.n = list.length; list = []; shade = new Path2D(); };
  const gait = (o, m) => [0, 2, 0, -2][((m * 1.5 + o.ph) % 4 + 4) % 4 | 0], side = (dx, dz) => (dx * rx + dz * rz < 0 ? -1 : 1);
  const walker = (o, m) => { const [x, z, dx, dz] = goRound(o, m); put('p', x, o.y, z, o.h, .13, side(dx, dz), o.k, 0, gait(o, m), o.ti); };
  const still = (far) => { for (const o of TENTS) put('t', o.x, o.y, o.z, o.h, o.k === 0 ? 1.1 : .8, 1, o.k, 0, 0, 0, far); for (const o of PEOPLE) if (!o.c && (!ground || !o.by)) put('p', o.x, o.y, o.z, o.h, o.sit ? .22 : .13, o.dir, o.k, o.sit, 0, o.ti, far); };
  if (st.bk !== st.lk) { st.bk = st.lk; still(true); flush(st.lg); } // those who stand still far off are painted with the land
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(land, 0, 0); g.setTransform(d, 0, 0, d, 0, 0);
  still(false);
  for (const o of PEOPLE) if (o.c && (!ground || !o.by)) walker(o, walk * .6);
  if (ground) for (const o of LOCAL) o.c ? walker(o, p * 190 + t) : put('p', o.x, o.y, o.z, o.h, o.sit ? .22 : .13, o.dir, o.k, o.sit, 0, o.ti);
  else for (const o of TRAIN) { // out of the valley, wider apart as the plain widens
    const s = ((o.s + walk * o.v) % RL + RL) % RL, [x, z, dx, dz] = roadAt(s), w = o.o * (4.5 + 5 * smooth(c01((z + 30) / 120)) + 34 * smooth(c01((z - 60) / 260))), X = x + dz * w, Z = z - dx * w, y = height(X, Z), dir = side(dx, dz);
    if (o.c && z < 150) put('c', X, y, Z, 2.3, .4, dir, 0, 0, (((s * .8 + o.ph) % 4 + 4) % 4 | 0) - 2, 0); else put('p', X, y, Z, o.h, .13, dir, o.k, 0, gait(o, s), o.ti);
  }
  flush(g);
  if (!ground) label(g, 'عرفات', HILL[0], height(HILL[0], HILL[1]) + 9, HILL[1], smooth(seg(p, .1, .14)) * (1 - smooth(seg(p, .33, .355))));
}
function label(g, txt, x, y, z, a) {
  if (a <= 0 || !pj(x, y, z)) return; const X = PX, Y = PY;
  g.save(); g.globalAlpha *= a; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `600 ${wide ? 19 : 15}px ${FONT.ui}`; const s = enTr(txt), tx = enFit(g, s, X);
  g.shadowColor = 'rgba(20,20,34,.95)'; g.shadowBlur = 9; g.fillStyle = 'rgba(255,246,216,.98)'; g.fillText(s, tx, Y); g.fillText(s, tx, Y); g.restore();
}

// ---------- set B: the House at night (its plan and handedness as in sajjad-life mataf.js) ----------
const PHI = .35, ND = [-Math.sin(PHI), -Math.cos(PHI)], NH = [Math.cos(PHI), -Math.sin(PHI)], KA = 6, KB = 5, KH = 14;
const kp = (s, n) => [NH[0] * s + ND[0] * n, NH[1] * s + ND[1] * n];
const CORN = [kp(-KA, KB), kp(KA, KB), kp(KA, -KB), kp(-KA, -KB)]; // the Stone's corner, then round to the right; the last is the Yemeni
const WALLS = [[0, 1, ND, .7], [1, 2, NH, .95], [2, 3, [-ND[0], -ND[1]], .8], [3, 0, [-NH[0], -NH[1]], .55]]; // corner, corner, outward, how much of the lamps' light it takes
const RO = 8.2, RA = 4.2, HJ = 1.3, arc = (k) => Array.from({ length: 25 }, (_, i) => { const u = -Math.PI / 2 + i / 24 * Math.PI; return kp(KA + (RO - k) * Math.cos(u), (RA - k) * Math.sin(u)); }), HOUT = arc(0), HIN = arc(.8);
const RIM = new Float32Array(360); // the reach of the House and the Hijr at each angle, so the ring swings out round the Hijr
for (let i = 0; i < 360; i++) { const a = i / 360 * TAU, dx = Math.cos(a), dz = Math.sin(a), ls = dx * NH[0] + dz * NH[1], ln = dx * ND[0] + dz * ND[1]; let r = Math.min(KA / Math.max(1e-6, Math.abs(ls)), KB / Math.max(1e-6, Math.abs(ln))); if (ls > 0) { const A = (ls / RO) ** 2 + (ln / RA) ** 2, B = -2 * KA * ls / RO ** 2, C = (KA / RO) ** 2 - 1, D = B * B - 4 * A * C; if (D > 0) r = Math.max(r, (-B + Math.sqrt(D)) / (2 * A)); } RIM[i] = r; }
const rimAt = (a) => RIM[((Math.round(a / TAU * 360) % 360) + 360) % 360];
const CB = [-46, 46, -84, 44], PD = 7, PH = 7.5, BAY = 4;
const PORT = [{ o: [CB[0], CB[3]], u: [1, 0], n: [0, 1], L: 92 }, { o: [CB[0], CB[2]], u: [0, 1], n: [-1, 0], L: 128 }, { o: [CB[1], CB[2]], u: [0, 1], n: [1, 0], L: 128 }, { o: [CB[0], CB[2]], u: [1, 0], n: [0, -1], L: 92 }];
const ARCH = (() => { const a = [[.4, 0], [.4, 4]]; for (let i = 1; i <= 8; i++) { const k = i / 8; a.push([.4 + 1.6 * (1 - Math.cos(k * 1.2)) / (1 - Math.cos(1.2)), 4 + 1.7 * Math.sin(k * 1.2) / Math.sin(1.2)]); } for (let i = 7; i >= 1; i--) { const [s, y] = a[i + 1]; a.push([BAY - s, y]); } a.push([3.6, 4], [3.6, 0]); return a; })();
const RING = Array.from({ length: 1750 }, () => { const r0 = 8.7 + 15 * R() ** 1.35; return { r0, a0: R() * TAU, w: (.8 + R() * .4) / r0, h: 1.62 + R() * .2, k: R() < .8 ? 0 : 2, ph: R() * 4, ti: R() * 3 | 0 }; });
const PRESS = []; for (let n = 0; n < 9000 && PRESS.length < 120; n++) { const a = R() * TAU, r = .7 + R() ** .8 * 5, x = CORN[0][0] + Math.cos(a) * r, z = CORN[0][1] + Math.sin(a) * r, s = x * NH[0] + z * NH[1], q = x * ND[0] + z * ND[1]; if ((Math.abs(s) < KA + .5 && Math.abs(q) < KB + .5) || PRESS.some((o) => Math.hypot(o.x - x, o.z - z) < .42)) continue; PRESS.push({ x, z, h: 1.62 + R() * .2, k: 0, ph: R() * TAU, ti: R() * 3 | 0 }); } // the press of men at the Stone
const COURT = []; for (let n = 0; n < 9000 && COURT.length < 520; n++) { const x = CB[0] + 2 + R() * 88, z = CB[2] + 2 + R() * 124; if (Math.hypot(x, z) < 27) continue; COURT.push({ x, z, h: 1.62 + R() * .2, k: kindOf(R()), sit: R() < .55 ? 1 : 0, dir: x > 0 ? -1 : 1, ti: R() * 3 | 0 }); }
const HT = [[206, 190, 164], [192, 172, 142], [178, 156, 124], [214, 204, 186], [168, 146, 118]], slope = (x, z) => { const q = Math.hypot(Math.max(0, Math.abs(x) - 56), Math.max(0, z > 0 ? z - 54 : -z - 94)); return 46 * smooth(c01(q / 240)) + 5 * vn(x / 30, z / 30) * c01(q / 30); };
const HOUSES = []; for (let n = 0; n < 12000 && HOUSES.length < 640; n++) { const x = (R() - .5) * 620, z = -300 + R() * 600, w = 6 + R() * 6, dd = 6 + R() * 5; if ((Math.abs(x) < 58 + w / 2 && z < 56 + dd / 2 && z > -100) || HOUSES.some((o) => Math.abs(o.x - x) < (o.w + w) * .46 && Math.abs(o.z - z) < (o.d + dd) * .46)) continue; const y0 = slope(x, z) - 1.5; HOUSES.push({ x, z, w, d: dd, y0, y1: y0 + 5.4 + R() * 4.6, t: R() * 5 | 0, win: R() }); }
const pano = (a, k) => (k ? .125 : .2) + (k ? .06 : .09) * (fbm(a * (k ? 5 : 3.1) + 40 + k * 9, k * 7 + 2, 5) - .45) * 2;
const STAR = Array.from({ length: 420 }, () => [R() * TAU, .1 + R() * .9, .5 + R() ** 5 * 1.2, R()]);
const KB_ = [[.34, -8, 66, -58, 0, 0, 0, .98, .56], [.43, -14, 47, -49, 0, 1, -1, 1.02, .56], [.49, -26, 14, -27, -5, 3.4, -2, 1.12, .57], [.525, -26.5, 6.6, -22, -5.4, 4.4, -2, 1.12, .56], [.58, -26, 5.8, -20, -5.4, 4.5, -2, 1.14, .56]];
const NIGHT = LIGHT[2], tone = (c, k = 0) => css(lerp3([c[0] * .4, c[1] * .39, c[2] * .52], NIGHT.hz, k));

// one wall of the House in its cloth: plain black, a plain band with nothing written on it, the hem on its cords; n folds.
// The whole wall stirs alike.
function cloth(g, [i, j, n, lit], t, folds, near) {
  const a = CORN[i], b = CORN[j], at = (f, y, o = 0) => [a[0] + (b[0] - a[0]) * f + n[0] * o, y, a[1] + (b[1] - a[1]) * f + n[1] * o];
  const wave = (f, y) => smooth(c01((KH - y) / KH)) * c01(Math.min(f, 1 - f) * 14) * (.1 + .09 * Math.sin(f * 21 + t * .9) + .07 * Math.sin(f * 47 - t * 1.3 + y * .5) + .05 * Math.sin(f * 9 + t * .5));
  const Y = near ? [.75, 2.4, 4.4, 6.6, 9.15, 10.15, 12, KH] : [.6, 9.15, 10.15, KH], fold = (f) => .5 + .3 * Math.sin(f * 88 + 1.5 * Math.sin(f * 17)) + .2 * Math.sin(f * 203 + 2), hemAt = (f) => (near ? .1 * Math.sin(f * 88 + 1) + .05 * Math.sin(f * 30 + t) : 0);
  for (let r = 0; r < Y.length - 1; r++) {
    const y0 = Y[r], y1 = Y[r + 1], band = y0 === 9.15, ym = (y0 + y1) / 2;
    for (let k = 0; k < folds; k++) {
      const f0 = k / folds, f1 = (k + 1) / folds, mv = near ? (wave(f1, 5) - wave(f0, 5)) * folds * .055 : 0, s = c01(fold((f0 + f1) / 2) + mv), h0 = r ? 0 : hemAt(f0), h1 = r ? 0 : hemAt(f1);
      if (!poly(g, [at(f0 - .0004, y0 + h0, wave(f0, y0)), at(f1 + .0008, y0 + h1, wave(f1, y0)), at(f1 + .0008, y1 + .02, wave(f1, y1)), at(f0 - .0004, y1 + .02, wave(f0, y1))])) continue;
      const v = s * s * lit * (1 - .35 * ym / KH); g.fillStyle = css(band ? lerp3([58, 45, 27], [146, 116, 66], v) : lerp3([9, 9, 14], [66, 60, 64], v)); g.fill();
    }
  }
  for (const y of [9.3, 10]) { g.beginPath(); for (let k = 0; k <= 24; k++) if (pj(...at(k / 24, y, wave(k / 24, y) + .02))) k ? g.lineTo(PX, PY) : g.moveTo(PX, PY); g.strokeStyle = 'rgba(206,174,108,.5)'; g.lineWidth = Math.max(.6, .07 * PS); g.stroke(); }
  if (near) for (let k = 0; k <= 26; k++) { // the cords that hold the hem to the rings of the marble foot
    const f = (k + .5) / 27; if (!pj(...at(f, .85, wave(f, .8)))) continue; const x = PX, y = PY; if (!pj(...at(f, .3, .3))) continue; line(g, Math.max(1, PS * .035), 'rgba(190,168,128,.75)', [x, y], [PX, PY]); g.fillStyle = 'rgba(168,140,84,.9)'; g.beginPath(); g.arc(PX, PY, PS * .06, 0, TAU); g.fill();
  }
}
const facing = (n, x, z) => (EX - x) * n[0] + (EZ - z) * n[1] > 0;
function base(g, near) { // the marble foot of the House
  const pl = CORN.map(([x, z]) => [x * 1.07, z * 1.07]);
  for (const [i, j, n] of WALLS) { const a = pl[i], b = pl[j]; if (!facing(n, a[0], a[1])) continue; if (poly(g, [[a[0], 0, a[1]], [b[0], 0, b[1]], [CORN[j][0], .62, CORN[j][1]], [CORN[i][0], .62, CORN[i][1]]])) { g.fillStyle = css([128, 122, 128]); g.fill(); } if (near) for (let k = 0; k <= 9; k++) { const f = k / 9; if (!pj(mix(a[0], b[0], f), 0, mix(a[1], b[1], f))) continue; const x = PX, y = PY; pj(mix(CORN[i][0], CORN[j][0], f), .62, mix(CORN[i][1], CORN[j][1], f)); line(g, 1.2, 'rgba(60,56,70,.7)', [x, y], [PX, PY]); } }
}
function backB(st, d) { // sky, hills, town, court and arcades: a sheet, repainted when the camera has moved
  if (!st.nb || st.nb.width !== Math.ceil(W * d) || st.nb.height !== Math.ceil(H * d)) { [st.nb, st.ng] = sheet(W * d, H * d); st.nk = ''; }
  const key = [EX, EY, EZ, fx, fy, fz, FF].map((v) => v.toFixed(4)).join(); if (key === st.nk) return st.nb; st.nk = key;
  const g = st.ng, hy = horizon(); g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1;
  let q = g.createLinearGradient(0, Math.min(-10, hy - H * .7), 0, Math.max(10, hy)); q.addColorStop(0, css(NIGHT.sky[0])); q.addColorStop(.6, css(NIGHT.sky[1])); q.addColorStop(1, css(NIGHT.sky[2])); g.fillStyle = q; g.fillRect(0, 0, W, H);
  const yaw = Math.atan2(fx, fz);
  for (const [a, e, r, c] of STAR) if (pj(EX + Math.sin(a) * 1e4, EY + Math.tan(e * 1.1) * 1e4, EZ + Math.cos(a) * 1e4) && PY > 0 && PX > 0 && PX < W) { g.fillStyle = css(c < .3 ? [255, 230, 200] : [214, 226, 255], .3 + .6 * c); g.beginPath(); g.arc(PX, PY, r, 0, TAU); g.fill(); }
  for (const k of [0, 1]) { g.beginPath(); let on = false; for (let i = -40; i <= 40; i++) { const a = yaw + i / 40 * 1.15; if (pj(EX + Math.sin(a) * 1e4, EY + pano(a, k) * 1e4, EZ + Math.cos(a) * 1e4)) { on ? g.lineTo(PX, PY) : g.moveTo(PX, PY); on = true; } } g.lineTo(W * 3, H * 2); g.lineTo(-W * 2, H * 2); g.closePath(); q = g.createLinearGradient(0, hy - H * .25, 0, hy + 20); q.addColorStop(0, css(k ? [30, 31, 52] : [27, 32, 58])); q.addColorStop(1, css(k ? [52, 48, 64] : [48, 52, 80])); g.fillStyle = q; g.fill(); }
  HOUSES.map((o) => [dep(o.x, o.y0, o.z), o]).filter((v) => v[0] > 2).sort((a, b) => b[0] - a[0]).forEach(([dd, o]) => {
    if (!pj(o.x, o.y1, o.z) || PX < -PS * 12 - 20 || PX > W + PS * 12 + 20) return;
    const x0 = o.x - o.w / 2, x1 = o.x + o.w / 2, z0 = o.z - o.d / 2, z1 = o.z + o.d / 2, hz = c01((dd - 60) / 520) * .7, face = (P, k) => { if (poly(g, P)) { g.fillStyle = tone(HT[o.t].map((v) => v * k), hz); g.fill(); } };
    if (EX < x0) face([[x0, o.y0, z0], [x0, o.y0, z1], [x0, o.y1, z1], [x0, o.y1, z0]], .8); if (EX > x1) face([[x1, o.y0, z0], [x1, o.y0, z1], [x1, o.y1, z1], [x1, o.y1, z0]], .62);
    if (EZ < z0) face([[x0, o.y0, z0], [x1, o.y0, z0], [x1, o.y1, z0], [x0, o.y1, z0]], .7); if (EZ > z1) face([[x0, o.y0, z1], [x1, o.y0, z1], [x1, o.y1, z1], [x0, o.y1, z1]], .7);
    if (EY > o.y1) face([[x0, o.y1, z0], [x1, o.y1, z0], [x1, o.y1, z1], [x0, o.y1, z1]], 1);
    if (EZ < z0 && pj(x0 + o.w * (.25 + o.win * .5), o.y0 + (o.y1 - o.y0) * .62, z0)) { const s = Math.max(1.1, PS * .8); g.fillStyle = o.win < .3 ? 'rgba(255,190,104,.9)' : 'rgba(16,16,30,.7)'; g.fillRect(PX, PY, s, s * 1.4); }
  });
  if (poly(g, [[CB[0], 0, CB[2]], [CB[1], 0, CB[2]], [CB[1], 0, CB[3]], [CB[0], 0, CB[3]]])) { g.fillStyle = css([98, 90, 96]); g.fill(); g.save(); g.clip(); st.pat ||= grain(g); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .2; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.restore(); }
  [[[CB[0], CB[2]], [CB[0] + 5, CB[2]], [CB[0] + 5, CB[3]], [CB[0], CB[3]]], [[CB[1], CB[2]], [CB[1] - 5, CB[2]], [CB[1] - 5, CB[3]], [CB[1], CB[3]]], [[CB[0], CB[3]], [CB[1], CB[3]], [CB[1], CB[3] - 5], [CB[0], CB[3] - 5]]].forEach((P) => { if (poly(g, P.map(([x, z]) => [x, 0, z]))) { g.fillStyle = 'rgba(255,186,104,.12)'; g.fill(); } }); // the lamps' spill along the arcades
  for (const [rr, a] of [[27.5, .1], [26, .14]]) { const P = []; for (let i = 0; i < 100; i++) P.push([rr * Math.cos(i / 100 * TAU), 0, rr * Math.sin(i / 100 * TAU)]); if (poly(g, P)) { g.fillStyle = `rgba(214,204,206,${a})`; g.fill(); } } // the paved ring
  for (const P of PORT) {
    const at = (s, o, y) => [P.o[0] + P.u[0] * s + P.n[0] * o, y, P.o[1] + P.u[1] * s + P.n[1] * o], bays = Array.from({ length: Math.round(P.L / BAY) }, (_, i) => [dep(...at((i + .5) * BAY, 0, 3)), i]).sort((a, b) => b[0] - a[0]);
    for (const [, i] of bays) {
      const s0 = i * BAY, s1 = s0 + BAY, front = [at(s0, 0, 0), at(s1, 0, 0), at(s1, 0, PH), at(s0, 0, PH)];
      if (EY > PH && poly(g, [at(s0, 0, PH + .7), at(s1, 0, PH + .7), at(s1, PD, PH + .7), at(s0, PD, PH + .7)])) { g.fillStyle = css([88, 84, 104]); g.fill(); }
      const yt = pj(...at(s0 + 2, 0, PH)) ? PY : 0, yb = pj(...at(s0 + 2, 0, 0)) ? PY : H; if (!poly(g, front)) continue;
      q = g.createLinearGradient(0, yt, 0, yb); q.addColorStop(0, css([54, 38, 42])); q.addColorStop(.45, css([142, 94, 56])); q.addColorStop(1, css([92, 66, 58])); g.fillStyle = q; g.fill();
      if (pj(...at(s0 + 2, 1, 4.3))) { const r = Math.max(.9, PS * .16); g.fillStyle = 'rgba(255,206,120,.25)'; g.beginPath(); g.arc(PX, PY, r * 3.4, 0, TAU); g.fill(); g.fillStyle = 'rgb(255,226,164)'; g.beginPath(); g.arc(PX, PY, r, 0, TAU); g.fill(); } // a lamp in every arch
      g.beginPath(); if (!poly(g, front, false)) continue; poly(g, ARCH.map(([s, y]) => at(s0 + s, 0, y)), false); g.fillStyle = css(P.n[0] ? [104, 98, 114] : [116, 109, 122]); g.fill('evenodd');
      for (let m = 0; m < 4; m++) if (poly(g, [at(s0 + m + .2, 0, PH), at(s0 + m + .7, 0, PH), at(s0 + m + .7, 0, PH + .8), at(s0 + m + .2, 0, PH + .8)])) g.fill();
    }
  }
  return st.nb;
}
function drawB(g, st, p, t, d) {
  if (p > .5525) return drawWall(g, st, p, t, d);
  const k = along(KB_, p); aim(k.slice(0, 7), wide ? k[7] : k[7] + .1);
  const bk = backB(st, d); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bk, 0, 0); g.setTransform(d, 0, 0, d, 0, 0);
  const A = [], B = [], vis = WALLS.filter(([i, , n]) => facing(n, ...CORN[i])), sh = new Path2D();
  const put = (o, x, z, dir, sit, step) => {
    if (!pj(x, 0, z) || PX < -40 || PX > W + 40 || PY < -10) return; const X = PX, Y = PY, f = FF / PS, s = PS; pj(x, o.h, z); const h = Math.max(Y - PY, o.h * s * .42); if (Y - h > H) return;
    if (s * o.h > 5) { sh.moveTo(X + s * .34, Y); sh.ellipse(X, Y, s * .34, s * .34 * Math.max(.16, -fy), 0, 0, TAU); }
    const front = vis.some(([i, , n]) => (x - CORN[i][0]) * n[0] + (z - CORN[i][1]) * n[1] > 0);
    (front ? B : A).push([f, X, Y, h, o.h * s / h, dir, o.k, sit, step, Math.min(6, Math.round((1 - Math.exp(-f / 300)) * 4)), o.ti]);
  };
  for (const o of COURT) put(o, o.x, o.z, o.dir, o.sit, 0);
  for (const o of RING) { const a = o.a0 + o.w * (t * .6 + p * 260), r = o.r0 + Math.max(0, rimAt(a) - 7.9); put(o, r * Math.cos(a), r * Math.sin(a), -Math.sin(a) * rx + Math.cos(a) * rz < 0 ? -1 : 1, 0, [0, 2, 0, -2][((a * o.r0 * 1.5 + o.ph) % 4 + 4) % 4 | 0]); }
  for (const o of PRESS) { const x = o.x + .07 * Math.sin(t * 1.3 + o.ph), z = o.z + .07 * Math.cos(t * 1.1 + o.ph * 2); put(o, x, z, (CORN[0][0] - x) * rx + (CORN[0][1] - z) * rz < 0 ? -1 : 1, 0, 0); }
  g.fillStyle = 'rgba(22,20,38,.34)'; g.fill(sh);
  const run = (l) => l.sort((a, b) => b[0] - a[0]).forEach((e) => stamp(g, d, 'p', e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8], 10, e[9], e[10]));
  run(A); base(g);
  for (const w of vis) cloth(g, w, t, 60);
  if (vis.includes(WALLS[0])) { const a = kp(-KA + 2.1, KB + .3), b = kp(-KA + 3.9, KB + .3); if (poly(g, [[a[0], 2.2, a[1]], [b[0], 2.2, b[1]], [b[0], 5.3, b[1]], [a[0], 5.3, a[1]]])) { g.fillStyle = 'rgb(58,46,40)'; g.fill(); g.strokeStyle = 'rgba(178,146,86,.6)'; g.lineWidth = Math.max(1, PS * .08); g.stroke(); } } // the raised door
  if (EY > KH && poly(g, CORN.map(([x, z]) => [x, KH, z]))) { g.fillStyle = 'rgb(70,67,80)'; g.fill(); g.strokeStyle = 'rgba(20,20,32,.8)'; g.lineWidth = Math.max(1, PS * .2); g.stroke(); }
  const hc = kp(KA, 0), hij = facing(NH, ...hc); // the low wall of the Hijr
  if (hij) for (const [P, o] of [[HIN, -1], [HOUT, 1]]) for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (facing([((a[0] + b[0]) / 2 - hc[0]) * o, ((a[1] + b[1]) / 2 - hc[1]) * o], a[0], a[1]) && poly(g, [[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HJ, b[1]], [a[0], HJ, a[1]]])) { g.fillStyle = css([112, 106, 118]); g.fill(); } }
  if (hij && poly(g, [...HOUT, ...[...HIN].reverse()].map(([x, z]) => [x, HJ, z]))) { g.fillStyle = css([152, 146, 152]); g.fill(); }
  run(B); st.n = A.length + B.length;
}
// the back wall, opposite the door, by the Yemeni corner: cloth, marble and pavement from edge to edge, evenly lit, and nobody
function drawWall(g, st, p, t, d) {
  const k = seg(p, .54, .7), P = (s, n) => kp(s, -KB - n), e = P(mix(3.2, 1.4, k), mix(9.6, 8.8, k)), T = P(mix(.4, -.5, k) - (wide ? 0 : 1), 0);
  aim([e[0], 2.3, e[1], T[0], 3.6, T[1], wide ? .8 : .98], wide ? .5 : .56);
  const bk = backB(st, d); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bk, 0, 0); g.setTransform(d, 0, 0, d, 0, 0);
  for (let r = 0; r < 15; r++) for (let c = -22; c < 22; c++) { const s0 = c * 1.15 + (r % 2) * .55, n0 = r * .62 - .1; if (poly(g, [P(s0, n0), P(s0 + 1.13, n0), P(s0 + 1.13, n0 + .605), P(s0, n0 + .605)].map(([x, z]) => [x, 0, z]))) { g.fillStyle = css(lerp3([84, 79, 90], [122, 115, 122], hash(r + 3, c + 50))); g.fill(); } }
  base(g, true); for (const w of WALLS) if (facing(w[2], ...CORN[w[0]])) cloth(g, w, t, wide ? 150 : 120, true);
  g.save(); st.pat ||= grain(g); g.globalCompositeOperation = 'overlay'; g.globalAlpha *= .16; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.restore();
  const L = P(-2.2, .5); label(g, 'المستجار', L[0], 7.4, L[1], smooth(seg(p, .575, .6)) * (1 - smooth(seg(p, .65, .67))));
}

S.mawsim = {
  F: { figure, camelS, tent, stamp },
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv); const Wc = cv.clientWidth, Hc = cv.clientHeight; if (Wc < 2 || Hc < 2) return;
    W = Wc; H = Math.min(Hc, innerHeight); wide = W > 820;
    const g = st.g, d = cv.width / W, hh = Math.round(H * d), top = cv.height - hh; // a still page lets the stage grow with its captions: the picture keeps one screen at its foot
    if (!st.sc || st.sc[0].width !== cv.width || st.sc[0].height !== hh) { st.sc = sheet(cv.width, hh); st.sd = sheet(cv.width, hh); }
    const paint = ([c, q], fn, key, pp) => { q.setTransform(d, 0, 0, d, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; fn(q, st[key] ||= {}, pp, t, d); return c; };
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#0b1016'; g.fillRect(0, 0, cv.width, cv.height);
    // [from, to, before, after]: each side of a dissolve holds its own shot and its own painted sheets
    const cut = [[.355, .385, drawA, drawB], [.54, .565, drawB, drawB], [.67, .695, drawB, drawA], [.905, .93, drawA, drawA]].find((c) => p > c[0] && p < c[1]);
    if (!cut) { g.drawImage(paint(st.sc, p <= .355 || p >= .695 ? drawA : drawB, 'a', p), 0, top); return; }
    const m = (cut[0] + cut[1]) / 2;
    g.drawImage(paint(st.sc, cut[2], 'a', Math.min(p, m - .0005)), 0, top); g.globalAlpha = smooth(seg(p, cut[0], cut[1])); g.drawImage(paint(st.sd, cut[3], 'b', Math.max(p, m + .0005)), 0, top); g.globalAlpha = 1;
  },
};
})();
