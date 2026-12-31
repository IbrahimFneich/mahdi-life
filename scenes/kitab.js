(() => {
// كتابه إلى إسحاق بن يعقوب (Kamal al-Din 2:483-485 no. 4): a scene of words over one long picture, a dark town on a river at night.
//   -.05–.1    a man comes along the quay to a door and gives a folded sheet to the man inside: Ishaq's QUESTIONS, for al-'Amri to pass on
//   .08–.166   a stone sill: a sheet lying on it unfolds; the sill sinks as the letter's words begin
//   .14–.272   past dark houses                      .28–.342  country, an old well
//   .342–.428  gardens and dark houses again         .43–.52   the sky turns over the still town, nothing on it to count by
//   .528–.705  the study quarter: its rooms light up one by one (.565–.655); .67–.705 no words      .705–.85 they go on reading
//   .85–.915   an ordinary dark door is drawn to     .915–1    the rooms still lit; the sheet on the sill is folded again
// NEVER drawn: the twelfth Imam in any form, a light for him, a writer, a glow on the sheet, one lone man while he speaks in the first person.
// Invented (art): the town, river, houses, doors, well, gardens, sill, the rooms, their number, the men, books, lamps, the hour.
const many = (n, f) => Array.from({ length: n }, f);
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const sheet = (w, h, q) => { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * q)); cv.height = Math.max(1, Math.ceil(h * q)); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
const arch = (g, x, w, y0, ys, ya) => { g.moveTo(x - w, y0); g.lineTo(x - w, ys); g.quadraticCurveTo(x - w * .92, ya + (ys - ya) * .3, x, ya); g.quadraticCurveTo(x + w * .92, ya + (ys - ya) * .3, x + w, ys); g.lineTo(x + w, y0); g.closePath(); };
const poly = (g, P, c) => { g.beginPath(); P.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); if (c) { g.fillStyle = c; g.fill(); } };
const grain = (g, w, h, a) => { g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, 0, w, h); g.restore(); };
const glows = {};
function glow(g, x, y, r, c, a) { // additive soft light
  if (r <= 0 || a <= 0) return;
  let cv = glows[c];
  if (!cv) { cv = glows[c] = document.createElement('canvas'); cv.width = cv.height = 128; const k = cv.getContext('2d'), q = k.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`); k.fillStyle = q; k.fillRect(0, 0, 128, 128); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= Math.min(1, a); g.drawImage(cv, x - r, y - r, r * 2, r * 2); g.restore();
}
const flick = (T, i = 0) => (reduced ? 1 : .93 + .07 * Math.sin(T * 7 + i) * Math.sin(T * 4.3 + i * 2));
function flame(g, x, y, s, T, i = 0) {
  const f = flick(T, i), w = reduced ? 0 : Math.sin(T * 5 + i) * s * .06;
  g.fillStyle = '#ffdf9e'; g.beginPath(); g.moveTo(x - s * .16, y); g.quadraticCurveTo(x - s * .22, y - s * .35, x + w, y - s * f); g.quadraticCurveTo(x + s * .22, y - s * .35, x + s * .16, y); g.closePath(); g.fill();
  glow(g, x, y - s * .4, s * 1.5, '255,206,130', .9 * f);
}

// ---------- the men: faceless, no skin colour; units: 1 = a man's height, y up is negative (after askari-life wazir.js) ----------
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1; A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]); }
  g.moveTo(...A[0]); for (let i = 1; i < n; i++) g.lineTo(...A[i]); for (let i = n - 1; i >= 0; i--) g.lineTo(...B[i]); g.closePath();
}
const HEAD = '#171412';
const head = (g, y, tc) => {
  g.fillStyle = HEAD; g.fillRect(-.022, y + .015, .06, .05); g.beginPath(); g.ellipse(.014, y, .05, .06, 0, 0, TAU); g.fill(); y -= .047;
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, y, .088, .047, -.05, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, y - .034, .062, .036, -.05, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(28,22,18,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.moveTo(-.05, y + .032); g.quadraticCurveTo(.03, y, .096, y + .012); g.stroke();
};
// on foot. o: robe, inner, tc, rim [css, dx], walk 0..1 with ph, bow 0..1, back (seen from behind), roll (his copy, rolled)
function man(g, x, y, h, dir, o) {
  const w = o.walk || 0, s = Math.sin(o.ph || 0) * w;
  g.save(); g.translate(x, y - Math.abs(s) * h * .008); g.scale(h * dir, h);
  const skirt = () => { g.beginPath(); g.moveTo(-.118, -.52); g.bezierCurveTo(-.13, -.3, -.15 - w * .02, -.14, -.155 + s * .03 - w * .02, -.012); g.quadraticCurveTo(0, .014, .15 + s * .03 + w * .03, -.012); g.bezierCurveTo(.142, -.16, .13, -.32, .118, -.52); g.closePath(); };
  const top = () => { g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(.12, -.49); g.bezierCurveTo(.125, -.58, .165, -.68, .158, -.77); g.bezierCurveTo(.152, -.835, .11, -.86, .05, -.875); g.closePath(); };
  const lean = (f) => { g.save(); g.translate(0, -.5); g.rotate((o.bow || 0) * .5); g.translate(0, .5); f(); g.restore(); };
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 0, .24, .03, 0, 0, TAU); g.fill();
  g.fillStyle = '#100d0b'; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * (.055 + s * .075) + .02, -.008, .05, .017, 0, 0, TAU); g.fill(); }
  if (o.rim) { g.save(); g.translate(o.rim[1] * dir, -.008); g.fillStyle = o.rim[0]; skirt(); g.fill(); lean(() => { top(); g.fill(); g.beginPath(); g.arc(.012, -.925, .062, 0, TAU); g.fill(); }); g.restore(); }
  g.fillStyle = o.robe; skirt(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.118, -.5); g.bezierCurveTo(-.13, -.3, -.15, -.14, -.155 + s * .03, -.012); g.lineTo(-.06 + s * .03, 0); g.quadraticCurveTo(-.03, -.3, -.05, -.5); g.closePath(); g.fill();
  if (!o.back) { g.fillStyle = o.inner; g.beginPath(); g.moveTo(.035, -.5); g.lineTo(.085, -.5); g.lineTo(.105 + s * .03, -.01); g.lineTo(.03 + s * .03, 0); g.closePath(); g.fill(); }
  else { g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = .009; g.beginPath(); g.moveTo(.03, -.5); g.quadraticCurveTo(.05, -.25, .04, -.02); g.stroke(); }
  lean(() => {
    g.fillStyle = o.robe; top(); g.fill();
    g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(-.05, -.49); g.quadraticCurveTo(-.02, -.7, -.06, -.86); g.closePath(); g.fill();
    if (!o.back) { g.fillStyle = o.inner; g.beginPath(); g.moveTo(0, -.875); g.lineTo(.05, -.872); g.lineTo(.088, -.49); g.lineTo(.035, -.49); g.closePath(); g.fill(); }
    g.fillStyle = 'rgba(20,14,10,.75)'; g.fillRect(-.122, -.535, .244, .04);
    g.fillStyle = o.robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .008;
    const e = o.back ? [[[-.125, -.78], [-.155, -.64], [-.13, -.54]], [[.125, -.78], [.155, -.64], [.13, -.54]]] : [[[-.115, -.78], [-.1, -.64], [.05, -.565]], [[.118, -.78], [.15, -.65], [.07, -.58]]];
    for (const P of e) { g.beginPath(); limb(g, P, [.046, .048, .036]); g.fill(); g.stroke(); }
    if (o.roll) { g.fillStyle = '#e6d5ab'; g.save(); g.translate(.09, -.6); g.rotate(-.5); g.fillRect(-.02, -.09, .035, .16); g.restore(); }
    head(g, -.915, o.tc);
  });
  g.restore();
}
// seated cross-legged; turn -1..1 leans him to one side
function seat(g, x, y, h, turn, o) {
  g.save(); g.translate(x, y); g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 0, h * .34, h * .045, 0, 0, TAU); g.fill();
  g.transform(h, 0, -turn * .13 * h, h, 0, 0);
  const body = () => { g.beginPath(); g.moveTo(-.045, -.49); g.bezierCurveTo(-.1, -.475, -.148, -.455, -.155, -.39); g.bezierCurveTo(-.17, -.28, -.185, -.19, -.25, -.125); g.bezierCurveTo(-.32, -.07, -.31, 0, -.24, .006); g.quadraticCurveTo(0, .03, .24, .006); g.bezierCurveTo(.31, 0, .32, -.07, .25, -.125); g.bezierCurveTo(.185, -.19, .17, -.28, .155, -.39); g.bezierCurveTo(.148, -.455, .1, -.475, .045, -.49); g.closePath(); };
  if (o.rim) { g.save(); g.translate(o.rim[1], -.01); g.fillStyle = o.rim[0]; body(); g.fill(); g.beginPath(); g.arc(.012, -.545, .064, 0, TAU); g.fill(); g.restore(); }
  g.fillStyle = o.robe; body(); g.fill(); g.lineWidth = .009;
  if (!o.back) {
    g.fillStyle = o.inner; g.beginPath(); g.moveTo(-.025, -.49); g.lineTo(.04, -.49); g.lineTo(.045, -.13); g.lineTo(-.03, -.13); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.28)'; g.fillStyle = o.robe;
    for (const k of [-1, 1]) { g.beginPath(); limb(g, [[k * .115, -.4], [k * .17, -.25], [k * .07, -.15]], [.045, .046, .034]); g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-.24, -.04); g.quadraticCurveTo(-.08, -.1, .06, -.03); g.moveTo(.24, -.04); g.quadraticCurveTo(.1, -.09, -.02, -.055); g.stroke();
  } else { g.strokeStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.moveTo(-.05, -.44); g.quadraticCurveTo(-.09, -.2, -.14, -.02); g.moveTo(.06, -.44); g.quadraticCurveTo(.08, -.2, .13, -.02); g.stroke(); }
  g.save(); g.translate(0, -.3); g.rotate((o.nod || 0) * .16); g.translate(0, .3); head(g, -.536, o.tc); g.restore();
  g.restore();
}
const R0 = rng(483);
const INK = many(14, () => many(9, () => [.5 + R0() * .9, R0(), R0()]));
function inkLine(g, i, x0, x1, y, s, k) {
  const W = INK[i % 14], sum = W.reduce((a, w) => a + w[0] + .28, 0), dir = Math.sign(x1 - x0), len = Math.abs(x1 - x0); let at = 0;
  g.beginPath();
  for (const [w, a, b] of W) {
    const p0 = at / sum, p1 = (at + w) / sum; at += w + .28; if (p0 >= k) break;
    const e = Math.min(p1, k), X = (f) => x0 + dir * len * f; g.moveTo(X(p0), y - s * a * .5);
    const n = 2 + (b * 2.9 | 0); for (let j = 0; j < n; j++) { const u = (z) => X(mix(p0, e, (j + z) / n)), up = s * (.35 + 1.5 * Math.abs(Math.sin(a * 41 + j * 7.3 + b * 19)) ** 2); g.bezierCurveTo(u(.25), y - up, u(.45), y - up * .5, u(.6), y + s * .25); g.quadraticCurveTo(u(.8), y + s * .3, u(1), y - s * .1); }
  }
  g.stroke();
}
function palm(g, x, y, h, c) {
  g.strokeStyle = g.fillStyle = c; g.lineWidth = h * .045; g.beginPath(); g.moveTo(x + h * .05, y); g.quadraticCurveTo(x + h * .06, y - h * .5, x, y - h); g.stroke();
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.0 + i * .1), r = h * (.42 + .06 * Math.sin(i * 2.3)), X = Math.cos(a) * r, Y = Math.sin(a) * r; g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + X * .6, y - h + Y * .8 - h * .05, x + X, y - h + Y * .5 + h * .16); g.quadraticCurveTo(x + X * .5, y - h + Y * .42, x, y - h); g.fill(); }
}

// ---------- the town. x, y in men's heights along the quay, y up from it; three depths, each painted once as a long strip ----------
const DOOR = 1.5, WELL = 13.6, SHUT = 23.35, NX = [-7, 43], MX = [-7, 30], FX = [-7, 21], NY = [4.6, .62];
const NIGHT = ['#1c2d32', '#22343a', '#19292f', '#263738', '#1f3036'];
// the study rooms: x of the middle, floor, kind (0 two men and a book between, 1 three men), when it lights (0..1)
const ROOMS = [];
{ const R = rng(77), cols = [24.75, 26.4, 28.05, 29.95, 31.6, 33.5, 35.15, 36.8, 38.7]; let i = 0; for (const x of cols) for (const f of [0, 1]) { if (f && (x === 33.5 || x === 24.75)) continue; ROOMS.push({ x, y: .16 + f * 1.55, k: +(i % 3 !== 1), s: R() * 9, i: i++ }); } }
{ const o = ROOMS.map((_, i) => (i * 7 + 4) % ROOMS.length); ROOMS.forEach((r, i) => { r.at = (o[i] / (ROOMS.length - 1)) ** .8; }); } // scattered over the quarter
const RW = .7, RH = 1.24; // a room's arch
const roomArch = (g, x, y, u, k = 1) => arch(g, x, RW * u * k, y, y - RH * u * .56, y - RH * u * (1 + (k - 1) * .5));
const lattice = (g, x, y, w, h, u, c) => { g.save(); g.beginPath(); arch(g, x, w / 2, y, y - h * .7, y - h); g.fillStyle = '#081014'; g.fill(); g.clip(); g.strokeStyle = c; g.lineWidth = u * .014; g.beginPath(); for (let i = -14; i < 15; i++) { const a = x + i * u * .062; g.moveTo(a - u, y); g.lineTo(a + u, y - u * 2); g.moveTo(a + u, y); g.lineTo(a - u, y - u * 2); } g.stroke(); g.restore(); };
function house(g, R, u, X, Y, x, w, h, o = {}) {
  const l = X(x), r = X(x + w), t = Y(h), b = Y(0), c = o.c || NIGHT[R() * 5 | 0]; g.fillStyle = c; g.fillRect(l, t, r - l, b - t);
  g.fillStyle = lin(g, 0, t, 0, b, [[0, 'rgba(130,176,176,.12)'], [.5, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.4)']]); g.fillRect(l, t, r - l, b - t);
  g.save(); g.beginPath(); g.rect(l, t, r - l, b - t); g.clip();
  for (let i = 0; i < w * h * 7; i++) { g.fillStyle = R() > .5 ? 'rgba(0,0,0,.045)' : 'rgba(170,205,200,.016)'; g.beginPath(); g.ellipse(mix(l, r, R()), mix(t, b, R()), u * (.05 + R() * .28), u * (.03 + R() * .12), R() * 3, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(2,8,10,.2)'; g.lineWidth = Math.max(.6, u * .005); g.beginPath(); for (let y = b, i = 0; y > t; y -= u * .075, i++) if (R() < .8) { const a = mix(l, r, R()), n = u * (.3 + R() * 1.1); g.moveTo(a, y); g.lineTo(a + n, y); for (let z = a; z < a + n; z += u * .17) { g.moveTo(z + (i % 2) * u * .08, y); g.lineTo(z + (i % 2) * u * .08, y - u * .075); } } g.stroke();
  g.fillStyle = lin(g, r - u * .5, 0, r, 0, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.28)']]); g.fillRect(r - u * .5, t, u * .5, b - t); g.restore();
  // coping, a cut parapet on some, beam ends
  if (o.teeth ?? R() > .5) { g.fillStyle = c; for (let a = l; a < r - u * .06; a += u * .15) g.fillRect(a, t - u * .09, u * .09, u * .1); }
  g.fillStyle = 'rgba(165,205,200,.3)'; g.fillRect(l, t, r - l, Math.max(1, u * .014)); g.fillRect(l, t, Math.max(1, u * .01), b - t); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(l, t + u * .03, r - l, u * .03);
  for (let a = l + u * .14; a < r - u * .1; a += u * .3) { g.fillStyle = '#0b1518'; g.fillRect(a, t + u * .1, u * .06, u * .06); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(a + u * .02, t + u * .16, u * .05, u * .09); }
  if (o.plain) return;
  for (let f = 0; f * 1.5 + 1.2 < h; f++) for (let a = .5; a < w - .25; a += .95 + R() * .3) {
    if (f === 0 && R() < .45) { const dx = X(x + a); g.fillStyle = 'rgba(150,190,186,.13)'; g.beginPath(); arch(g, dx, u * .29, b, b - u * .74, b - u * 1.12); g.fill(); g.fillStyle = '#0d1719'; g.beginPath(); arch(g, dx, u * .23, b, b - u * .72, b - u * 1.03); g.fill(); g.strokeStyle = 'rgba(120,150,146,.16)'; g.lineWidth = u * .01; g.beginPath(); g.moveTo(dx, b); g.lineTo(dx, b - u); g.stroke(); }
    else { const wy = b - u * (.52 + f * 1.5), wx = X(x + a); g.fillStyle = 'rgba(150,190,186,.12)'; g.beginPath(); arch(g, wx, u * .2, wy + u * .04, wy - u * .38, wy - u * .58); g.fill(); lattice(g, wx, wy, u * .32, u * .53, u, 'rgba(110,142,138,.28)'); }
  }
}
function shelf(g, R, x, y, w, u, lit) { // books lying flat, as they were kept
  g.fillStyle = lit ? '#7a4f2b' : '#142024'; g.fillRect(x - w / 2, y, w, u * .025); let a = x - w / 2 + u * .03;
  const C = lit ? ['#7c3428', '#35586a', '#8a6a32', '#4c4360', '#5b6b3c'] : ['#1a272a', '#17252b', '#20292a', '#1a2229', '#1b2825'];
  while (a < x + w / 2 - u * .14) {
    const n = 2 + (R() * 4 | 0), bw = u * (.13 + R() * .07); let yy = y; if (a + bw > x + w / 2) break;
    for (let i = 0; i < n; i++) { const h = u * (.03 + R() * .017); yy -= h; const d = (R() - .5) * u * .02; g.fillStyle = C[R() * 5 | 0]; g.fillRect(a + d, yy, bw, h * .9); g.fillStyle = lit ? '#e2cd9c' : '#2b393b'; g.fillRect(a + d + bw - u * .015, yy + h * .15, u * .014, h * .6); }
    a += bw + u * (.03 + R() * .06);
  }
}
function roomIn(g, r, x, y, u, lit) { // the inside of a study room, cold or in lamplight
  const R = rng(900 + r.i), a = x - RW * u, w = RW * 2 * u, t = y - RH * u, fl = y - u * .2; g.save(); g.beginPath(); roomArch(g, x, y, u); g.clip();
  g.fillStyle = lit ? lin(g, 0, t, 0, fl, [[0, '#6f4526'], [.45, '#c48a4c'], [1, '#a06a38']]) : lin(g, 0, t, 0, fl, [[0, '#050b0e'], [1, '#0c171b']]); g.fillRect(a, t, w, y - t);
  for (const v of [.6, .84]) shelf(g, R, x + (v > .7 ? 0 : (r.k ? .02 : -.02) * u), y - u * v, u * (v > .7 ? .8 : 1.16), u, lit);
  g.fillStyle = lit ? lin(g, 0, fl, 0, y, [[0, '#8c5a30'], [1, '#5c3319']]) : '#0a1316'; g.fillRect(a, fl, w, y - fl);
  if (lit) {
    const c = ['#7a2f28', '#2f5560', '#5d5a2c'][r.i % 3]; poly(g, [[x - u * .58, fl + u * .03], [x + u * .58, fl + u * .03], [x + u * .68, y - u * .02], [x - u * .68, y - u * .02]], '#c79a55'); poly(g, [[x - u * .56, fl + u * .045], [x + u * .56, fl + u * .045], [x + u * .65, y - u * .035], [x - u * .65, y - u * .035]], c);
    for (const s of [-1, 1]) { g.fillStyle = lin(g, x + s * RW * u, 0, x + s * RW * u * .55, 0, [[0, 'rgba(48,22,10,.55)'], [1, 'rgba(48,22,10,0)']]); g.fillRect(s < 0 ? a : x, t, w / 2, y - t); }
  }
  g.restore();
}
const frame = (g, x, y, u, lit) => { g.save(); g.beginPath(); roomArch(g, x, y + u * .05, u, 1.14); roomArch(g, x, y, u); g.fillStyle = lit ? 'rgba(236,176,104,.62)' : 'rgba(142,184,180,.2)'; g.fill('evenodd'); g.fillStyle = lit ? 'rgba(255,214,150,.8)' : 'rgba(160,200,195,.28)'; g.fillRect(x - u * RW * 1.18, y, u * RW * 2.36, u * .05); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x - u * RW * 1.14, y + u * .05, u * RW * 2.28, u * .04); g.restore(); };
const strip = (C, [x0, x1], [up, dn]) => { const q = Math.min(C.d, 1.6, 12000 / ((x1 - x0) * C.u)), [cv, g] = sheet((x1 - x0) * C.u, (up + dn) * C.u, q); return { cv, g, x0, up, w: (x1 - x0) * C.u, h: (up + dn) * C.u, q, X: (x) => (x - x0) * C.u, Y: (y) => (up - y) * C.u }; };

function paintWell(g, x, y, u) { // a ring of stones, two posts, a beam, a pulley, its rope, a skin bucket beside it
  const w = u * .52; g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x, y + u * .05, w * 1.35, u * .1, 0, 0, TAU); g.fill();
  g.strokeStyle = '#33302a'; g.lineWidth = u * .055; g.beginPath(); for (const k of [-1, 1]) { g.moveTo(x + k * w * .93, y); g.lineTo(x + k * w * .86, y - u * 1.18); } g.moveTo(x - w * 1.06, y - u * 1.14); g.lineTo(x + w * 1.06, y - u * 1.18); g.stroke();
  g.strokeStyle = 'rgba(170,190,176,.3)'; g.lineWidth = u * .012; g.beginPath(); g.moveTo(x - w * 1.06, y - u * 1.165); g.lineTo(x + w * 1.06, y - u * 1.205); g.stroke();
  g.fillStyle = '#060c0e'; g.beginPath(); g.ellipse(x, y - u * .43, w, u * .1, 0, 0, TAU); g.fill();
  g.save(); g.beginPath(); g.moveTo(x - w, y - u * .43); g.ellipse(x, y - u * .43, w, u * .1, 0, Math.PI, 0, true); g.lineTo(x + w * 1.05, y); g.ellipse(x, y, w * 1.05, u * .11, 0, 0, Math.PI); g.closePath(); g.fillStyle = lin(g, x - w, 0, x + w, 0, [[0, '#4a5d5a'], [.45, '#33464a'], [1, '#16252a']]); g.fill(); g.clip();
  g.strokeStyle = 'rgba(3,9,10,.55)'; g.lineWidth = u * .014;
  for (let j = 0; j < 4; j++) { const v = y - u * .43 + j * u * .125; g.beginPath(); g.ellipse(x, v, w * 1.03, u * .1, 0, 0, Math.PI); g.stroke(); g.beginPath(); for (let k = -4; k < 5; k++) { const a = Math.asin(Math.max(-1, Math.min(1, (k + (j % 2) * .5) / 4.5))), px = x + Math.sin(a) * w * 1.03, py = v + Math.cos(a) * u * .1; g.moveTo(px, py); g.lineTo(px, py + u * .125); } g.stroke(); }
  g.restore();
  g.strokeStyle = 'rgba(170,205,196,.5)'; g.lineWidth = u * .022; g.beginPath(); g.ellipse(x, y - u * .43, w, u * .1, 0, 0, TAU); g.stroke();
  g.strokeStyle = '#8b8068'; g.lineWidth = u * .014; g.beginPath(); g.moveTo(x, y - u * 1.1); g.lineTo(x, y - u * .4); g.moveTo(x + u * .05, y - u * 1.1); g.quadraticCurveTo(x + w * .9, y - u * .8, x + w * .98, y - u * .47); g.stroke(); g.fillStyle = '#4a453a'; g.beginPath(); g.arc(x + u * .02, y - u * 1.12, u * .065, 0, TAU); g.fill();
  g.fillStyle = '#41382b'; g.beginPath(); g.moveTo(x + w * 1.12, y - u * .3); g.lineTo(x + w * 1.55, y - u * .3); g.lineTo(x + w * 1.48, y + u * .02); g.lineTo(x + w * 1.2, y + u * .02); g.closePath(); g.fill(); g.strokeStyle = 'rgba(190,190,160,.35)'; g.lineWidth = u * .013; g.beginPath(); g.ellipse(x + w * 1.335, y - u * .3, w * .215, u * .025, 0, 0, TAU); g.stroke();
}
function paintNear(C) {
  const s = strip(C, NX, NY), { g, X, Y } = s, { u } = C, R = rng(4831);
  // the middle of the strip is country: grass on the bank, palms, the old well
  const a0 = 9.6, b0 = 19.6; g.fillStyle = lin(g, 0, Y(.3), 0, Y(-.6), [[0, '#1f3330'], [.4, '#172726'], [1, '#0a1415']]); g.beginPath(); g.moveTo(X(a0), Y(-.62));
  for (let x = a0; x <= b0; x += .2) { const e = Math.max(0, Math.min(1, (x - a0) / 1.5, (b0 - x) / 1.5)); g.lineTo(X(x), Y(e * (.13 + .06 * Math.sin(x * 1.7) + .03 * Math.sin(x * 4.1)))); } g.lineTo(X(b0), Y(-.62)); g.fill();
  for (let i = 0; i < 520; i++) { const x = mix(9.7, 19.4, R()), y = -.45 * R() + .06, h = .03 + R() * .08; g.strokeStyle = R() > .5 ? 'rgba(120,160,130,.26)' : 'rgba(3,10,10,.45)'; g.lineWidth = Math.max(.7, u * .009); g.beginPath(); for (const k of [-1, 0, 1]) { g.moveTo(X(x), Y(y)); g.lineTo(X(x + k * .025), Y(y + h)); } g.stroke(); }
  for (const [x, h] of [[10.4, 2.1], [10.95, 1.6], [16.2, 2.5], [16.75, 1.9], [17.5, 2.3], [18.3, 1.7], [18.75, 2.2]]) { palm(g, X(x), Y(0), u * h, '#0d1b1c'); g.fillStyle = '#0f1f1f'; g.beginPath(); g.ellipse(X(x + .1), Y(0), u * .3, u * .07, 0, 0, TAU); g.fill(); }
  for (const x of [16.45, 17.1, 18, 19]) { g.fillStyle = '#13241f'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(X(x + (R() - .5) * .5), Y(.1 + R() * .22), u * .13, u * .1, 0, 0, TAU); g.fill(); } }
  // lead: no well beside the clause on his uncle: a well there says more than «فسبيل إخوة يوسف» says (paintWell is kept, unused)
  // the dark houses at both ends of it
  for (const [x, w, h] of [[-7, 2.3, 2.5], [-4.7, 2, 3], [-2.7, 2.4, 2], [3.3, 1.7, 1.75], [5, 2.2, 2.85], [7.2, 1.5, 1.95], [8.7, 1.35, 1.45], [19.15, 1.45, 1.6], [20.6, 1.75, 2.75]]) house(g, R, u, X, Y, x, w, h);
  house(g, R, u, X, Y, -.3, 3.6, 2.6, { c: '#26393d', plain: 1, teeth: true }); for (const x of [.25, 2.75]) lattice(g, X(x), Y(1.62), u * .42, u * .62, u, 'rgba(120,150,144,.32)');
  house(g, R, u, X, Y, 22.35, 1.55, 2.05, { c: '#213237', plain: 1, teeth: true });
  // the study quarter
  for (const [x, w, h, c] of [[23.9, 1.7, 1.95, 1], [25.6, 3.3, 3.35, 3], [28.9, 3.45, 3.2, 4], [32.35, 2, 1.9, 0], [34.35, 3.35, 3.35, 1], [37.7, 2, 3.15, 3], [39.7, 1.8, 2.3, 2], [41.5, 1.6, 2.9, 0]]) house(g, R, u, X, Y, x, w, h, { c: NIGHT[c], plain: x < 39 });
  for (const r of ROOMS) { frame(g, X(r.x), Y(r.y), u, 0); roomIn(g, r, X(r.x), Y(r.y), u, false); }
  // the two street doors: a raised surround, the doorway cut clear
  for (const x of [DOOR, SHUT]) { const dx = X(x), b = Y(0); g.fillStyle = '#31464a'; g.fillRect(dx - u * .52, b - u * 1.62, u * 1.04, u * 1.62); g.strokeStyle = 'rgba(165,205,200,.32)'; g.lineWidth = Math.max(1, u * .012); g.strokeRect(dx - u * .52, b - u * 1.62, u * 1.04, u * 1.62); g.strokeRect(dx - u * .485, b - u * 1.585, u * .97, u * 1.585); g.fillStyle = '#1a292d'; g.beginPath(); arch(g, dx, u * .42, b, b - u * .98, b - u * 1.43); g.fill(); g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); arch(g, dx, u * .37, b, b - u * .96, b - u * 1.36); g.fill(); g.restore(); }
  // the quay: paving, its stone face, mooring posts; none in the country
  for (const [a, b] of [[-7, 9.9], [19.3, 43]]) {
    g.fillStyle = lin(g, 0, Y(0), 0, Y(-.27), [[0, '#2c3f42'], [1, '#1d2e32']]); g.fillRect(X(a), Y(0), (b - a) * u, u * .28); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(X(a), Y(0), (b - a) * u, u * .03);
    g.strokeStyle = 'rgba(3,9,11,.35)'; g.lineWidth = Math.max(.7, u * .007); g.beginPath(); for (const v of [-.07, -.15]) { g.moveTo(X(a), Y(v)); g.lineTo(X(b), Y(v)); } for (let x = a; x < b; x += .34) { g.moveTo(X(x), Y(0)); g.lineTo(X(x - .05), Y(-.07)); g.moveTo(X(x + .16), Y(-.07)); g.lineTo(X(x + .1), Y(-.15)); g.moveTo(X(x + .04), Y(-.15)); g.lineTo(X(x - .05), Y(-.27)); } g.stroke();
    g.fillStyle = lin(g, 0, Y(-.27), 0, Y(-.6), [[0, '#24363a'], [1, '#0a1417']]); g.fillRect(X(a), Y(-.27), (b - a) * u, u * .33); g.fillStyle = 'rgba(165,205,200,.34)'; g.fillRect(X(a), Y(-.27), (b - a) * u, Math.max(1, u * .013));
    g.strokeStyle = 'rgba(2,8,10,.45)'; g.beginPath(); g.moveTo(X(a), Y(-.43)); g.lineTo(X(b), Y(-.43)); for (let x = a; x < b; x += .42) { g.moveTo(X(x), Y(-.27)); g.lineTo(X(x), Y(-.43)); g.moveTo(X(x + .2), Y(-.43)); g.lineTo(X(x + .2), Y(-.6)); } g.stroke();
    for (let x = a + 1.6; x < b; x += 3.7) { g.fillStyle = '#0c1719'; g.fillRect(X(x), Y(-.02), u * .07, u * .27); g.fillStyle = 'rgba(165,205,200,.3)'; g.fillRect(X(x), Y(-.02), u * .07, u * .012); }
  }
  grain(g, s.w, s.h, .05); return s;
}
function paintLit(C, near) { // the same rooms in lamplight, with their light on the wall round them
  const A = ROOMS[0].x - 1.2, B = ROOMS[ROOMS.length - 1].x + 1.2, [cv, g] = sheet((B - A) * C.u, near.h, near.q), { u } = C, s = { ...near, cv, x0: A };
  for (const r of ROOMS) {
    const x = (r.x - A) * u, y = s.Y(r.y); g.save(); g.beginPath(); g.rect(x - u * .82, y - u * 1.5, u * 1.64, u * (r.y < 1 ? 1.95 : 1.55)); g.clip();
    const q = g.createRadialGradient(x, y - u * .6, u * .5, x, y - u * .6, u * 1.05); q.addColorStop(0, 'rgba(240,160,84,.34)'); q.addColorStop(1, 'rgba(240,160,84,0)'); g.fillStyle = q; g.fillRect(x - u, y - u * 2, u * 2, u * 3); g.restore(); frame(g, x, y, u, 1); roomIn(g, r, x, y, u, true);
  }
  return s;
}
function paintBack(C, range, seed, far) { // rows of houses behind, colder and smaller with distance
  const s = strip(C, range, [far ? 1.75 : 2.3, 3.1]), { g, X, Y } = s, { u } = C, R = rng(seed), W = []; s.win = W;
  const c = far ? ['#1f3c44', '#23424a', '#1c373f'] : ['#172a30', '#1b3036', '#14262c'], b = Y(0);
  if (far) {
    const D = (x, w, h) => { g.fillStyle = c[1]; g.fillRect(X(x - w * .6), b - u * h * .6, u * w * 1.2, u * h * .6); g.beginPath(); g.moveTo(X(x - w * .5), b - u * h * .6); g.bezierCurveTo(X(x - w * .56), b - u * h * .95, X(x - w * .12), b - u * h, X(x), b - u * h * 1.08); g.bezierCurveTo(X(x + w * .12), b - u * h, X(x + w * .56), b - u * h * .95, X(x + w * .5), b - u * h * .6); g.fill(); };
    const M = (x, h) => { g.fillStyle = c[0]; g.fillRect(X(x - .045), b - u * h, u * .09, u * h); g.fillRect(X(x - .08), b - u * h * .78, u * .16, u * .035); g.beginPath(); arch(g, X(x), u * .055, b - u * h, b - u * (h + .03), b - u * (h + .14)); g.fill(); };
    D(-1.6, .8, .95); M(-.9, 1.35); D(8.3, 1, 1.1); M(9.1, 1.45); D(14.5, .7, .85); M(4.4, 1.05);
  }
  for (let x = range[0]; x < range[1];) {
    const w = (far ? .22 : .45) + R() * (far ? .32 : .6), h = (far ? .22 : .5) + R() * (far ? .32 : 1.0) * (R() < .3 ? 1.35 : .8), l = X(x), t = b - h * u; g.fillStyle = c[R() * 3 | 0]; g.fillRect(l, t, w * u + 1, h * u + 1);
    g.fillStyle = 'rgba(150,200,196,.22)'; g.fillRect(l, t, w * u, Math.max(1, u * .008)); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(l + w * u * .8, t, w * u * .2, h * u);
    if (!far) {
      for (let a = l; a < l + w * u - u * .04; a += u * .1) { g.fillStyle = c[1]; if (R() > .15) g.fillRect(a, t - u * .045, u * .055, u * .05); } const n = Math.max(1, w / .3 | 0);
      for (let f = .3; f < h - .15; f += .42) for (let i = 0; i < n; i++) if (R() < .75) { const wx = x + (i + .5) * w / n, y = h - f; g.fillStyle = '#081317'; g.beginPath(); arch(g, X(wx), u * .058, Y(y - .1), Y(y + .05), Y(y + .11)); g.fill(); if (R() < .42) W.push([wx, y, R(), R() * 9]); }
    } else if (R() < .5) { g.fillStyle = '#122a31'; g.fillRect(l + w * u * .4, t + u * .08, u * .035, u * .06); if (R() < .5) W.push([x + w * .4 + .017, h - .11, R(), R() * 9]); }
    if (R() < (far ? .16 : .13)) palm(g, l, b, u * (far ? .55 + R() * .4 : 1 + R() * .7), far ? '#17323a' : '#0f2126'); x += w * (.92 + R() * .12);
  }
  g.fillStyle = lin(g, 0, b, 0, s.h, far ? [[0, '#1d3a40'], [.4, '#15292d'], [1, '#101f22']] : [[0, '#18292c'], [.5, '#142422'], [1, '#101d1c']]); g.fillRect(0, b, s.w, s.h - b); // the land below them, toward us
  for (let i = 0; i < 260; i++) { g.fillStyle = R() > .5 ? 'rgba(130,170,150,.06)' : 'rgba(0,0,0,.12)'; g.beginPath(); g.ellipse(R() * s.w, mix(b, s.h, R()), u * (.1 + R() * .5), u * .025, 0, 0, TAU); g.fill(); }
  g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = lin(g, 0, Y(1.6), 0, b, [[0, 'rgba(70,116,118,0)'], [1, far ? 'rgba(76,124,124,.34)' : 'rgba(62,104,106,.2)']]); g.fillRect(0, 0, s.w, b); g.restore();
  grain(g, s.w, s.h, .04); return s;
}
function paintSky(W, H) {
  const [cv, g] = sheet(W, H * 1.5, 1); g.fillStyle = lin(g, 0, 0, 0, H * 1.5, [[0, '#040a12'], [.4, '#0a1a25'], [.68, '#14303a'], [.86, '#2b5254'], [1, '#4a6d62']]); g.fillRect(0, 0, W, H * 1.5);
  grain(g, W, H * 1.5, .035);
  return cv;
}
const R1 = rng(2027), STARS = many(560, () => [R1() ** .6, R1() * TAU, .45 + R1() ** 3 * 1.3, R1() * TAU, R1()]);

// ---------- the camera: [p, x, zoom, tilt up]; it never jumps, and is slow where words are read ----------
const CAM = [[-.05, DOOR - .1, 1.42, 0], [.062, DOOR, 1.42, 0], [.1, 3.4, 1.12, 0], [.14, 4.6, 1.02, 0], [.272, 8.2, 1, 0], [.3, WELL - .25, 1.14, 0], [.342, WELL + .15, 1.14, 0], [.365, 16.3, 1, 0], [.428, 20.4, 1, 0], [.452, 21, 1, .34], [.508, 21.6, 1, .34], [.532, 26.7, 1, 0], [.57, 27, 1.02, 0], [.665, 28.4, 1.12, 0], [.7, 28.9, .94, 0], [.77, 29.6, 1, 0], [.848, 27.6, 1.06, 0], [.866, SHUT + .25, 1.36, 0], [.908, SHUT + .25, 1.4, 0], [.93, 27.4, .98, 0], [1.05, 27.9, .96, 0]];
const SLOPE = [1, 2, 3].map((j) => CAM.map((k, i) => { if (!i || i === CAM.length - 1) return 0; const a = (k[j] - CAM[i - 1][j]) / (k[0] - CAM[i - 1][0]), b = (CAM[i + 1][j] - k[j]) / (CAM[i + 1][0] - k[0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }));
function cam(p) {
  p = Math.min(1.05, Math.max(-.05, p)); let i = 0; while (i < CAM.length - 2 && p > CAM[i + 1][0]) i++;
  const h = CAM[i + 1][0] - CAM[i][0], t = (p - CAM[i][0]) / h, t2 = t * t, t3 = t2 * t;
  return [1, 2, 3].map((j) => (2 * t3 - 3 * t2 + 1) * CAM[i][j] + (t3 - 2 * t2 + t) * h * SLOPE[j - 1][i] + (3 * t2 - 2 * t3) * CAM[i + 1][j] + (t3 - t2) * h * SLOPE[j - 1][i + 1]);
}
const litAt = (p, at) => smooth(seg(p, .565 + at * .078, .577 + at * .078)); // stays 1 to the end

// a street door: the doorway filled first; the returned function draws its two leaves (k 1 wide, 0 shut)
function leaves(g, x, y, u, k, inside) {
  const w = u * .37, t = y - u * 1.36; g.save(); g.beginPath(); arch(g, x, w, y, y - u * .96, t); g.clip(); g.fillStyle = inside; g.fillRect(x - w, t, w * 2, y - t);
  return () => {
    const A = k * 1.4, lw = w * Math.cos(A), sh = Math.sin(A) * u * .08;
    for (const s of [-1, 1]) { const h = x + s * w, e = h - s * lw; poly(g, [[h, t - 2], [e, t + sh], [e, y - sh], [h, y + 1]], lin(g, h, 0, e, 0, [[0, '#1d1a17'], [1, '#3b3228']])); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = Math.max(1, u * .009); g.beginPath(); for (const v of [.25, .5, .75, 1]) { g.moveTo(mix(h, e, v), t); g.lineTo(mix(h, e, v), y); } g.stroke(); g.fillStyle = '#12110f'; for (const v of [.2, .5, .8]) g.fillRect(Math.min(h, e), mix(y, t, v), Math.abs(lw), u * .035); g.fillStyle = '#a3977c'; g.beginPath(); g.arc(e + s * u * .045, y - u * .6, u * .02, 0, TAU); g.fill(); }
    g.restore();
  };
}
const ROBES = [['#4b3a63', '#d3c49e', '#e8dcc0'], ['#7a3f2c', '#dac69a', '#efe4c8'], ['#2f5a62', '#d8cba6', '#e2d2ac'], ['#5c5a2e', '#d6c79c', '#ecdfbd'], ['#3d3f45', '#c9bd9c', '#d9caa4'], ['#6b2f3a', '#dccba2', '#f0e6cc']];
const robe = (i) => { const [a, b, c] = ROBES[i % 6]; return { robe: a, inner: b, tc: c }; };
function book(g, x, y, s) { // a book lying spread on a folding stand
  g.strokeStyle = '#4a2a14'; g.lineWidth = s * .09; g.beginPath(); g.moveTo(x - s * .42, y); g.lineTo(x + s * .3, y - s * .52); g.moveTo(x + s * .42, y); g.lineTo(x - s * .3, y - s * .52); g.stroke();
  for (const k of [-1, 1]) { g.fillStyle = k < 0 ? '#f4e6c2' : '#e8d5a8'; g.beginPath(); g.moveTo(x, y - s * .44); g.quadraticCurveTo(x + k * s * .3, y - s * .72, x + k * s * .66, y - s * .66); g.lineTo(x + k * s * .6, y - s * .36); g.quadraticCurveTo(x + k * s * .3, y - s * .42, x, y - s * .2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(70,44,26,.5)'; g.lineWidth = Math.max(.5, s * .025); g.beginPath(); for (const v of [.1, .18]) { g.moveTo(x + k * s * .1, y - s * (.5 - v)); g.quadraticCurveTo(x + k * s * .3, y - s * (.66 - v), x + k * s * .56, y - s * (.63 - v)); } g.stroke(); }
}
// the men of a study room, all of one size and on one floor, bent over the books
function readers(g, r, x, y, u, T) {
  const n = r.k ? [[0, -.15, .2], [-.44, -.09, 1], [.44, -.09, -1]] : [[-.36, -.08, 1], [.36, -.08, -1]];
  g.save(); g.beginPath(); roomArch(g, x, y, u); g.clip();
  n.forEach(([a, b, d], i) => seat(g, x + a * u, y + b * u, u * .86, d * .9, { ...robe(r.i * 2 + i + (r.i > 7 ? 1 : 0)), rim: ['rgba(255,214,150,.6)', .016], nod: d * (.75 + (reduced ? 0 : .3 * Math.sin(T * .5 + r.s + i * 2.1))) }));
  if (r.k) for (const a of [-.21, .21]) book(g, x + a * u, y - u * .015, u * .21); else book(g, x, y - u * .02, u * .27);
  g.restore();
}
function lampAt(g, x, y, u, T, i) { g.strokeStyle = '#3a2413'; g.lineWidth = Math.max(.8, u * .01); g.beginPath(); g.moveTo(x, y - u * 1.2); g.lineTo(x, y - u); g.stroke(); g.fillStyle = '#5b3a1c'; g.beginPath(); g.ellipse(x, y - u * .975, u * .06, u * .025, 0, 0, TAU); g.fill(); flame(g, x, y - u * .985, u * .085, T, i); }

// the sheet lying on the sill: three panels on two hinges; f 1 folded, 0 spread. Nobody touches it: a picture of a page
function page(g, x, y, w, f) {
  const dh = w * .2, lift = w * .36, P = (a, b, z) => [x + a * w * (1 - b * .035), y - b * dh - z * lift], up = 1 - smooth(seg(f, 0, .5)), lo = 1 - smooth(seg(f, .5, 1));
  const ink = (n, i, l, m) => { g.strokeStyle = 'rgba(38,34,28,.75)'; g.lineWidth = Math.max(.8, w * .006); inkLine(g, n * 4 + i, l[0], m[0], l[1], w * .009, 1); };
  const pan = (b0, th, dir, n, inner) => { const q = (d) => [b0 + dir * d * Math.cos(th), d * Math.sin(th)], A = q(0), B = q(1); poly(g, [P(-.5, ...A), P(.5, ...A), P(.5, ...B), P(-.5, ...B)], inner ? '#c9bd97' : '#a99c78'); g.strokeStyle = 'rgba(30,30,24,.4)'; g.lineWidth = 1; g.stroke(); if (inner) for (let i = 0; i < 4; i++) { const v = .16 + i * .23, c = q(dir > 0 ? 1 - v : v); ink(n, i, P(.43, ...c), P(i === 3 && n === 2 ? 0 : -.43, ...c)); } };
  poly(g, [[x - w * .5, y - (1 - lo) * dh + w * .025], [x + w * .52, y - (1 - lo) * dh + w * .025], [x + w * .49, y - 2 * dh], [x - w * .47, y - 2 * dh]], 'rgba(0,0,0,.42)');
  poly(g, [P(-.5, 1, 0), P(.5, 1, 0), P(.5, 2, 0), P(-.5, 2, 0)], '#c4b790'); for (let i = 0; i < 4; i++) { const b = 1.84 - i * .23; ink(1, i, P(.43, b, 0), P(-.43, b, 0)); }
  const tu = Math.PI * (1 - up), tl = Math.PI * (1 - lo); pan(2, tu, 1, 0, tu < 1.75); pan(1, tl, -1, 2, tl < 1.35);
  const c = smooth(seg(f, .85, 1)); if (c > 0) { g.save(); g.globalAlpha *= c; const A = P(-.5, 1, 0), B = P(.5, 1, 0), D = P(.5, 2, 0), E = P(-.5, 2, 0); poly(g, [A, B, D, E], lin(g, 0, D[1], 0, A[1], [[0, '#9a8e6c'], [.5, '#bdb089'], [1, '#cfc39c']])); for (const [i, col] of [[0, '#8e8262'], [1, '#d8cca6'], [2, '#7d7256']]) { g.fillStyle = col; g.fillRect(A[0] + i, A[1] + i * w * .009, B[0] - A[0] - i * 2, w * .009); } g.restore(); }
}
function sill(g, W, H, C, k, f) { // a stone ledge near us, over the water
  if (k <= 0) return; const h = H * (C.wide ? .2 : .19), y0 = H - h * k, m = h * .62, R = rng(8); g.fillStyle = lin(g, 0, y0, 0, y0 + m, [[0, '#3a5052'], [1, '#26393c']]); g.fillRect(0, y0, W, m);
  g.strokeStyle = 'rgba(3,10,12,.4)'; g.lineWidth = 1.5; g.beginPath(); for (let x = -W * .1; x < W * 1.1; x += C.u * 2.3) { g.moveTo(W * .3 + (x - W * .3) * .94, y0); g.lineTo(x, y0 + m); } g.stroke();
  for (let i = 0; i < 150; i++) { g.fillStyle = R() > .5 ? 'rgba(190,220,212,.05)' : 'rgba(0,0,0,.09)'; g.beginPath(); g.ellipse(R() * W, y0 + R() * m, C.u * (.02 + R() * .16), C.u * .014, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(180,215,208,.4)'; g.fillRect(0, y0, W, 1.5); g.fillRect(0, y0 + m, W, 2); g.fillStyle = lin(g, 0, y0 + m, 0, y0 + h, [[0, '#1b2b2e'], [1, '#0a1315']]); g.fillRect(0, y0 + m + 2, W, H - y0);
  page(g, C.ax, y0 + m * .86, C.wide ? Math.min(H * .33, W * .22) : W * .5, f);
}

function draw(g, p, T, st) {
  const C = st.C, { W, H, u, ax, wide } = C, [cx, z, tilt] = cam(p), sy = C.gy + tilt * H, uz = u * z;
  const town = 1 - smooth(seg(cx, 8.4, 12)) * (1 - smooth(seg(cx, 15.4, 19.5))), full = seg(p, .565, .66);
  const X = (x) => ax + (x - cx) * uz, Y = (y) => sy - y * uz;
  // ----- the sky; in the passage on the time of relief it turns about one still point -----
  g.drawImage(st.sky, 0, -H * .5 + tilt * H * .7, W, H * 1.5);
  const px = W * (wide ? .3 : .5), py = H * (wide ? .3 : .52), turn = 1.15 * smooth(seg(p, .432, .52)), trail = Math.min(turn, .5) * (1 - smooth(seg(p, .505, .53))), Rm = Math.hypot(W, H) * .95, sa = mix(1, .72, full);
  for (const [r, a, s, ph, c] of STARS) {
    const A = a + turn, x = px + Math.cos(A) * r * Rm, y = py + Math.sin(A) * r * Rm; if (y > sy || (trail < .01 && (x < 0 || x > W || y < 0))) continue;
    const v = sa * (.45 + .4 * s / 1.75 + (reduced ? 0 : .12 * Math.sin(T * 1.2 + ph))) * (1 - .75 * seg(y, sy - u * 5, sy - u * 3.2) * (1 - tilt)); g.fillStyle = `rgba(${c > .8 ? '255,232,200' : '214,234,240'},${v.toFixed(3)})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill();
    if (trail > .01) { g.strokeStyle = `rgba(190,222,226,${(v * .42).toFixed(3)})`; g.lineWidth = s; g.beginPath(); g.arc(px, py, r * Rm, A - trail, A); g.stroke(); }
  }
  // ----- the two rows behind: high behind the town, low behind the country -----
  for (const [s, f, b0, lift] of [[st.far, .25, 1.15, 2.35], [st.mid, .55, .42, 1.55]]) {
    const far = f < .4, zf = 1 + (z - 1) * (f + .3), k = u * zf, by = sy - (b0 + lift * town) * k, Xb = (x) => ax + (x - cx * f) * k; g.drawImage(s.cv, Xb(s.x0), by - s.up * k, s.w * zf, s.h * zf);
    if (full > 0) for (const [x, y, at, i] of s.win) {
      const a = litAt(p, .1 + at * .9), wx = Xb(x), wy = by - y * k; if (a <= 0 || wx < -20 || wx > W + 20) continue; const w = k * (far ? .018 : .058), h = k * (far ? .055 : .2); g.globalAlpha = a;
      g.fillStyle = far ? '#e9ae62' : lin(g, 0, wy - h * .55, 0, wy + h * .5, [[0, '#a9632d'], [1, '#f3bd70']]); g.beginPath(); arch(g, wx, w, wy + h * .5, wy - h * .2, wy - h * .55); g.fill(); if (!far) { g.fillStyle = 'rgba(70,34,16,.75)'; g.fillRect(wx - w, wy - h * .1, w * 2, h * .06); g.fillRect(wx - w, wy + h * .16, w * 2, h * .06); } g.globalAlpha = 1; glow(g, wx, wy, k * (far ? .1 : .24), '250,170,90', .34 * a * flick(T, i));
    }
  }
  // ----- the water, under the quay, broken by slow ripples -----
  const wy = Y(-.56); g.fillStyle = lin(g, 0, wy, 0, Math.max(H, wy + 10), [[0, '#0b191d'], [.35, '#143038'], [1, '#0a1a20']]); g.fillRect(0, wy - 2, W, Math.max(0, H - wy + 4));
  g.strokeStyle = 'rgba(140,190,190,.2)'; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i < 70; i++) { const k = (i * .618) % 1, y = wy + (H - wy) * k ** 1.3 + 3, w = u * (.12 + .5 * k), n = W + w * 2, x = ((((i * .7549 % 1) * n - cx * uz + T * 5 * (1 + k)) % n) + n) % n - w; g.moveTo(x - w / 2, y); g.quadraticCurveTo(x, y - 1.5, x + w / 2, y); } g.stroke();
  const streak = (x, a, w, seed) => { if (a <= 0 || x < -w * 2 || x > W + w * 2 || wy > H) return; g.save(); g.globalCompositeOperation = 'lighter'; const n = 13; for (let j = 0; j < n; j++) { const k = j / n, y = wy + (H - wy + uz * .1) * (k + .03), s = w * (.95 - k * .3) * (.75 + .25 * Math.sin(T * 1.1 + j * 2.3 + seed)); g.fillStyle = `rgba(236,150,72,${(a * .42 * (1 - k * .8)).toFixed(3)})`; g.beginPath(); g.ellipse(x + Math.sin(T * .9 + j * 1.7 + seed) * w * .12 * (1 + k), y, s, Math.max(1.2, (H - wy) / n * .27), 0, 0, TAU); g.fill(); } g.restore(); };
  // ----- the near row. Behind the two street doors first: the wall is cut clear there -----
  const da = X(DOOR), ds = X(SHUT), ajar = smooth(seg(p, -.02, .004)) * (1 - smooth(seg(p, .066, .086)));
  if (Math.abs(da - W / 2) < W) {
    const done = leaves(g, da, Y(0), uz, ajar, lin(g, 0, Y(1.4), 0, Y(0), [[0, '#5e3a1f'], [.6, '#c08648'], [1, '#7a4c28']])); glow(g, da + uz * .2, Y(1.02), uz * .8, '255,190,110', .55 * flick(T));
    if (ajar > .02) man(g, da + uz * .1, Y(.02), uz * .95, -1, { robe: '#54483a', inner: '#ddd0b0', tc: '#efe6d0', rim: ['rgba(255,206,140,.6)', .014], bow: .1 * smooth(seg(p, .018, .03)) }); done(); // the man of the house, inside his own door
  }
  if (Math.abs(ds - W / 2) < W) leaves(g, ds, Y(0), uz, 1 - ease.io(seg(p, .87, .9)), lin(g, 0, Y(1.4), 0, Y(0), [[0, '#070e11'], [1, '#101c20']]))();
  const N = st.near; g.drawImage(N.cv, X(N.x0), Y(N.up), N.w * z, N.h * z);
  if (ajar > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const o = ajar * uz * .33; poly(g, [[da - o, Y(0)], [da + o, Y(0)], [da + o * 1.6, Y(-.27)], [da - o * 1.6, Y(-.27)]], lin(g, 0, Y(0), 0, Y(-.29), [[0, `rgba(255,170,90,${.4 * flick(T)})`], [1, 'rgba(255,170,90,.06)']])); g.restore(); glow(g, da, Y(.6), uz * 1.25, '255,170,92', .2 * ajar); streak(da, ajar * .8, uz * .3, 1); }
  if (p > .56) for (const r of ROOMS) {
    const a = litAt(p, r.at), x = X(r.x), y = Y(r.y); if (a <= 0 || x < -uz || x > W + uz) continue; const L = st.lit, q = L.q, h = (r.y < 1 ? 1.95 : 1.55);
    g.save(); g.globalAlpha = a; g.drawImage(L.cv, (r.x - .82 - L.x0) * u * q, (L.up - r.y - 1.5) * u * q, 1.64 * u * q, h * u * q, x - .82 * uz, y - 1.5 * uz, 1.64 * uz, h * uz); readers(g, r, x, y, uz, T); g.beginPath(); roomArch(g, x, y, uz); g.clip(); lampAt(g, x, y, uz, T, r.s); g.restore();
    glow(g, x, y - uz * .72, uz * 1.35, '250,166,84', .27 * a * flick(T, r.s)); if (r.y < 1) streak(x, a, uz * .5, r.s);
  }
  { // a street lantern by the door that is drawn to, lit with the rest
    const a = litAt(p, .5), x = ds + uz * .66, y = Y(1.2); g.strokeStyle = '#0c1719'; g.lineWidth = Math.max(1, uz * .016); g.beginPath(); g.moveTo(x, y - uz * .16); g.lineTo(x, y - uz * .27); g.stroke(); g.fillStyle = '#14100c'; g.fillRect(x - uz * .055, y - uz * .16, uz * .11, uz * .03); g.fillRect(x - uz * .05, y + uz * .01, uz * .1, uz * .025); g.fillStyle = `rgba(255,196,116,${.12 + .75 * a})`; g.fillRect(x - uz * .04, y - uz * .13, uz * .08, uz * .14); glow(g, x, y - uz * .06, uz * .8, '255,180,100', .55 * a * flick(T, 2));
  }
  // ----- the questions change hands: he comes along the quay, gives the folded sheet, goes back the way he came -----
  if (p < .12) {
    const k = seg(p, -.05, .008), back = smooth(seg(p, .046, .058)), gone = seg(p, .058, .1), at = DOOR - .47, x = X(gone > 0 ? mix(at, at - 2.6, gone) : mix(at - 1.9, at, smooth(k))), y = Y(-.12), go = (k < 1 || gone > 0) && !reduced, give = smooth(seg(p, .012, .024)) * (1 - back), pass = smooth(seg(p, .024, .04)), h = uz * .97;
    man(g, x, y, h, back > .5 ? -1 : 1, { robe: '#7a3f2c', inner: '#dcc79a', tc: '#e9c98a', rim: ['rgba(255,196,124,.5)', .014], walk: go ? 1 : 0, ph: gone > 0 ? gone * 16 : k * 15 });
    const hx = mix(x + h * .13, x + h * .31, give), hy = y - h * .6, ox = da - uz * .05, oy = Y(.6), kept = smooth(seg(p, .044, .058)), sx = pass < 1 ? mix(hx, ox, pass) : mix(ox, da + uz * .08, kept), s0 = mix(hy, oy, pass);
    const sleeve = (P, c, w) => { g.beginPath(); limb(g, P, w); g.fillStyle = c; g.fill(); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = Math.max(1, h * .008); g.stroke(); };
    if (kept < 1) { g.save(); g.globalAlpha = 1 - seg(kept, .75, 1); g.translate(sx, s0); g.rotate(-.12); g.fillStyle = '#efe0b8'; g.fillRect(-h * .055, -h * .05, h * .11, h * .075); g.strokeStyle = 'rgba(90,60,34,.6)'; g.lineWidth = 1; g.strokeRect(-h * .055, -h * .05, h * .11, h * .075); g.beginPath(); g.moveTo(-h * .055, -h * .013); g.lineTo(h * .055, -h * .013); g.stroke(); g.restore(); }
    if (give > .02) sleeve([[x + h * .1, y - h * .77], [x + h * .15, y - h * .65], [mix(x + h * .1, Math.min(sx - h * .03, x + h * .34), give), hy + h * .01]], '#6d3726', [h * .044, h * .046, h * .034]);
    const take = smooth(seg(p, .02, .034)) * (1 - kept); if (take > .02) sleeve([[da + uz * .02, Y(.75)], [da - uz * .02, Y(.63)], [mix(da + uz * .02, ox - uz * .02, take), Y(.59)]], '#7a6348', [uz * .04, uz * .044, uz * .032]);
  }
  g.fillStyle = lin(g, 0, H * .84, 0, H, [[0, 'rgba(3,8,10,0)'], [1, 'rgba(3,8,10,.55)']]); g.fillRect(0, H * .84, W, H * .16);
  if (p < .5) sill(g, W, H, C, smooth(seg(p, .078, .1)) * (1 - smooth(seg(p, .14, .166))), 1 - seg(p, .098, .126)); else sill(g, W, H, C, smooth(seg(p, .915, .932)), ease.io(seg(p, .938, .962)));
}

S.kitab = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#050b0e'; g.fillRect(0, 0, W, Hc); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    if (st.key !== key) {
      st.key = key; const u = wide ? Math.min(H * .148, W * .098) : Math.min(H * .096, W * .2), C = st.C = { W, H, u, d, wide, ax: W * (wide ? .3 : .5), gy: H * (wide ? .78 : .8) };
      st.near = paintNear(C); st.lit = paintLit(C, st.near); st.mid = paintBack(C, MX, 5501, false); st.far = paintBack(C, FX, 2501, true); st.sky = paintSky(W, H);
    }
    g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); draw(g, p, T, st); g.restore();
  },
};
})();
