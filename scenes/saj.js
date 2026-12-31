(() => {
// هذه لقبري (al-Ghayba of al-Tusi 1:365–366, al-Dallal's report; Kamal al-Din 2:502 no. 29, al-Aswad's): the teak board and the grave.
// By the scroll (the numbers in the code below are the scene's own time q; warp turns the scroll p into it):
//   -.05–.105  the court of the house by day: al-Dallal comes in; the old man, the board on its trestles, the engraver
//   .09–.27    the board near: the cutting goes on along it, right to left; nothing on it can be read
//   .27–.51    the grave, seen as if the ground were cut open: he goes down the steps, reads, comes up; the days turn
//   .51–.62    the court, afternoon: the date he told (the book does not print it); al-Dallal leaves
//   .62–.75    the second report, another man, two sittings; .75–.81 two months (two moons over the roof)
//   .81–.90    the court: the board gone, the seat empty, the lamp goes out
//   .90–1      the room of the grave, closed and plain; held to the end
// NEVER drawn: the twelfth Imam in any form, or a light for him; a word or a name on the board; a date or a number; a body, a
// bier, a burial. The floor of the grave is empty in every frame: he stands on the landing of its steps, upright, and leaves.
// Invented (art): court, gallery, tree, trestles, tools, chips, clothes, hours; the steps, landing, niche and lamp; how many
// times he is seen going down; the room over the grave and its window; the moons as the sign of the two months.

const many = (n, f) => Array.from({ length: n }, f);
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const sheet = (w, h, q) => { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * q)); cv.height = Math.max(1, Math.ceil(h * q)); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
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
// on foot. o: bare (his arms are drawn by the scene), robe, inner, tc, rim [css, dx], walk 0..1 with ph, bow 0..1, back (seen from behind)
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
    if (!o.bare) for (const P of e) { g.beginPath(); limb(g, P, [.046, .048, .036]); g.fill(); g.stroke(); }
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
const R0 = rng(516), STARS = many(190, () => [R0(), R0(), .4 + R0() * .9, R0() * TAU]), MOTES = many(26, () => [R0(), R0(), R0() * TAU, .5 + R0()]);
function palm(g, x, y, h, c) {
  g.strokeStyle = g.fillStyle = c; g.lineWidth = h * .045; g.beginPath(); g.moveTo(x + h * .05, y); g.quadraticCurveTo(x + h * .06, y - h * .5, x, y - h); g.stroke();
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.0 + i * .1), r = h * (.42 + .06 * Math.sin(i * 2.3)), X = Math.cos(a) * r, Y = Math.sin(a) * r; g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + X * .6, y - h + Y * .8 - h * .05, x + X, y - h + Y * .5 + h * .16); g.quadraticCurveTo(x + X * .5, y - h + Y * .42, x, y - h); g.fill(); }
}


const cut = (g, w, f) => { // a groove in the wood: its lit lip, then its dark
  g.strokeStyle = 'rgba(255,212,150,.5)'; g.lineWidth = w; g.save(); g.translate(w * .35, w * .5); g.beginPath(); f(); g.stroke(); g.restore(); g.strokeStyle = 'rgba(44,15,5,.88)'; g.lineWidth = w * .85; g.beginPath(); f(); g.stroke();
};
function teak(g, x, y, w, h, R, n, c) { // a teak surface, its grain running along x
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = lin(g, 0, y, 0, y + h, [[0, c[0]], [1, c[1]]]); g.fillRect(x, y, w, h);
  for (let i = 0; i < n; i++) { const a = y + R() * h, b = h * (R() - .5) * .16; g.strokeStyle = R() > .45 ? `rgba(46,18,6,${.1 + R() * .22})` : `rgba(240,176,104,${.06 + R() * .15})`; g.lineWidth = Math.max(.6, h * .008 * (.4 + R() * 1.6)); g.beginPath(); g.moveTo(x, a); g.bezierCurveTo(x + w * .3, a + b, x + w * .6, a - b, x + w, a + b * .5); g.stroke(); }
  g.restore();
}
const OLD = { robe: '#7d7763', inner: '#ece3ca', tc: '#faf6ea' }, CARVER = { robe: '#7a4a2e', inner: '#c9a878', tc: '#c4a57a' }, DALLAL = { robe: '#31575a', inner: '#d6c9a5', tc: '#d9c9a0' }, ASWAD = { robe: '#59405a', inner: '#cdbd97', tc: '#b98f58' };
const PT = [0, .27, .51, .62, .81, .9, 1], QT = [0, .335, .632, .758, .902, .948, 1]; // scroll → scene time: the later captions need longer to read
const warp = (p) => { let i = 0; while (i < 5 && p > PT[i + 1]) i++; return QT[i] + (p - PT[i]) * (QT[i + 1] - QT[i]) / (PT[i + 1] - PT[i]); };
const SUN = ['rgba(255,232,182,.6)', .013];

// ---------- the court. x along, z toward us, y up, in men's heights ----------
const courtCam = (W, H, wide) => { const u = wide ? Math.min(H * .285, W * .172) : Math.min(W * .285, H * .15), cx = W * (wide ? .292 : .445), by = H * (wide ? .64 : .7); return { W, H, u, cx, by, Q: (x, z = 0, y = 0) => [cx + x * u * (1 + z * .3), by + z * u * .75 - y * u * (1 + z * .3)] }; };
const B0 = -.62, B1 = .98, BZ = [.26, .6], BY = .43, WALL = 1.78, COLS = [-2.75, -1.62, -.49, .64, 1.77, 2.9, 4.03, 5.16];
function paintCourt(C, q) {
  const { W, H, u, cx, by, Q } = C, [cv, g] = sheet(W, H, q), R = rng(365), px = Math.max(1, u * .008), X = (x) => cx + x * u, Y = (y) => by - y * u;
  const box = (x0, y1, x1, y0, c) => { g.fillStyle = c; g.fillRect(X(x0), Y(y1), (x1 - x0) * u, (y1 - y0) * u); };
  const ph = Math.min(u * .62, Y(WALL) * .62); palm(g, X(-1.05), Y(WALL), ph, '#53693f'); palm(g, X(1.5), Y(WALL), ph * .75, '#5f7449');
  // the wall under the gallery, in its shade: plaster, a door of planks, barred windows
  box(-9, WALL, 16, 0, lin(g, 0, Y(WALL), 0, by, [[0, '#6e5340'], [.35, '#a5815f'], [1, '#b8926a']]));
  for (let i = 0; i < 260; i++) { g.fillStyle = R() > .5 ? 'rgba(60,34,18,.05)' : 'rgba(255,232,196,.06)'; g.beginPath(); g.ellipse(R() * W, Y(R() * WALL), u * (.04 + R() * .28), u * (.02 + R() * .1), R(), 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(80,46,24,.3)'; for (let i = 0; i < 46; i++) g.fillRect(X(-2.6 + R() * 8), Y((R() * 6 | 0) * .07 + .07), u * .13, u * .055); // brick where the plaster has gone
  box(-.32, 1.28, .42, 0, '#4a2e1b'); box(-.26, 1.22, .36, 0, '#7a5030'); g.strokeStyle = 'rgba(30,14,6,.5)'; g.lineWidth = px; g.beginPath(); for (let x = -.16; x < .36; x += .104) { g.moveTo(X(x), Y(1.22)); g.lineTo(X(x), by); } g.stroke(); for (const y of [.25, .66, 1.05]) box(-.26, y + .03, .36, y, '#3c2414');
  for (const x of [-1.32, .98, 2.1, 3.25]) { box(x - .05, 1.3, x + .55, .66, '#5c3b22'); box(x, 1.25, x + .5, .71, '#2a1b12'); g.fillStyle = '#8a5e38'; for (let i = 1; i < 6; i++) g.fillRect(X(x + i * .085) - px, Y(1.25), px * 2.4, u * .54); for (const y of [.87, 1.05]) g.fillRect(X(x), Y(y), u * .5, px * 2.2); }
  // boards of teak leaning by the wall
  for (const [x, k, c] of [[-2.02, .1, '#7b4720'], [-1.86, .06, '#945a2b'], [-1.74, .12, '#6d3c1a']]) poly(g, [Q(x, .06), Q(x + .15, .06), Q(x + .15 + k, 0, 1.36), Q(x + k, 0, 1.36)], c);
  g.fillStyle = lin(g, 0, Y(WALL), 0, Y(1.15), [[0, 'rgba(34,18,10,.62)'], [1, 'rgba(34,18,10,0)']]); g.fillRect(0, Y(WALL), W, u * .65);
  // the floor: baked brick laid flat, sun on it past the gallery's shade
  g.fillStyle = lin(g, 0, by, 0, H, [[0, '#a37a54'], [.2, '#d8b283'], [.55, '#c39a6b'], [1, '#6a4a30']]); g.fillRect(0, by, W, H - by);
  for (let i = 0; i < 420; i++) { const z = R() * 1.5, x = -3 + R() * 9; poly(g, [Q(x, z), Q(x + .24, z), Q(x + .24, z + .1), Q(x, z + .1)], R() > .5 ? 'rgba(110,64,32,.09)' : 'rgba(255,232,190,.1)'); }
  g.strokeStyle = 'rgba(92,54,28,.28)'; g.lineWidth = 1; g.beginPath(); for (let z = 0, i = 0; z < 2; z += .1, i++) { g.moveTo(0, Q(0, z)[1]); g.lineTo(W, Q(0, z)[1]); for (let x = -4 + (i % 2) * .12; x < 9; x += .24) { g.moveTo(...Q(x, z)); g.lineTo(...Q(x, z + .1)); } } g.stroke();
  poly(g, [Q(-6, 0), Q(12, 0), Q(12, .2), Q(-6, .2)], 'rgba(60,32,18,.28)');
  // the gallery: slender posts with carved brackets, a beam and a coping over them
  for (const x of COLS) {
    poly(g, [Q(x + .02, .1), Q(x + .1, .1), Q(x + .62, .62), Q(x + .52, .62)], 'rgba(70,38,20,.2)'); // its shadow on the bricks
    const [a, b] = Q(x, .1), t = Y(1.5); g.fillStyle = '#b6a186'; g.fillRect(a - u * .07, b - u * .07, u * .14, u * .08); g.fillStyle = lin(g, a - u * .045, 0, a + u * .045, 0, [[0, '#4f3420'], [.45, '#a97a4c'], [1, '#5d3e26']]); g.fillRect(a - u * .04, t, u * .08, b - u * .06 - t);
    g.fillStyle = '#7d5534'; g.beginPath(); g.moveTo(a - u * .04, t + u * .14); g.quadraticCurveTo(a - u * .06, t + u * .02, a - u * .24, t); g.lineTo(a + u * .24, t); g.quadraticCurveTo(a + u * .06, t + u * .02, a + u * .04, t + u * .14); g.closePath(); g.fill();
  }
  box(-9, 1.6, 16, 1.5, '#8d623c'); box(-9, WALL, 16, 1.6, '#c9a679'); for (let x = -4; x < 12; x += .19) box(x, 1.72, x + .1, 1.64, '#9c754c'); box(-9, WALL + .035, 16, WALL - .005, '#e8cda0'); g.fillStyle = 'rgba(255,240,206,.5)'; g.fillRect(0, Y(WALL + .035), W, px);
  // the old man's place: a reed mat, a cushion
  poly(g, [Q(-1.42, .2), Q(-.58, .2), Q(-.58, .78), Q(-1.42, .78)], '#8c7a49'); for (let i = 0; i < 14; i++) poly(g, [Q(-1.42, .2 + i * .0414), Q(-.58, .2 + i * .0414), Q(-.58, .22 + i * .0414), Q(-1.42, .22 + i * .0414)], 'rgba(58,40,16,.22)');
  { const [x, y] = Q(-1, .5); g.fillStyle = lin(g, 0, y - u * .08, 0, y + u * .07, [[0, '#4f7a6c'], [1, '#26443c']]); g.beginPath(); g.roundRect(x - u * .38, y - u * .07, u * .76, u * .13, u * .05); g.fill(); }
  // chips and shavings under the board
  for (let i = 0; i < 90; i++) { const [x, y] = Q(-.4 + R() * 1.4, .28 + R() * .55), s = u * (.008 + R() * .016); g.fillStyle = ['#b9763c', '#8b4f22', '#dca468'][R() * 3 | 0]; g.save(); g.translate(x, y); g.rotate(R() * 3); g.fillRect(-s, -s * .35, s * 2, s * .7); g.restore(); }
  grain(g, W, H, .06); return cv;
}
const IN0 = [2.7, .72], AT = [1.24, .52], along = (A, B, k) => [mix(A[0], B[0], k), mix(A[1], B[1], k)];
function moon(g, x, y, r, f, a) { // f 0..1: one month, thin to full to thin
  if (a <= 0) return; const w = Math.cos(f * TAU), wax = f < .5; g.save(); g.globalAlpha = a; g.fillStyle = '#e9e6d6'; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !wax); g.ellipse(x, y, r * Math.abs(w), r, 0, Math.PI / 2, -Math.PI / 2, (w > 0) === wax); g.fill(); g.restore();
}
// o: night 0..1, warm 0..1 (afternoon), carve, old, board, lamp 0..1, moons -1 | 0..2, guests [[z, fn]]
function court(g, p, T, st, o) {
  const C = st.C, { W, H, u, cx, by, Q } = C, n = o.night, w = o.warm || 0, top = by - WALL * u, sk = (a, b, c) => rgb(mixc(mixc(a, b, w), c, n)), L = []; let arms = null;
  g.fillStyle = lin(g, 0, 0, 0, top, [[0, sk([94, 146, 164], [122, 128, 146], [8, 13, 26])], [1, sk([206, 218, 204], [240, 190, 132], [38, 50, 72])]]); g.fillRect(0, 0, W, top + 4);
  if (n > .4) for (const [a, b, r, ph] of STARS) { g.fillStyle = `rgba(226,234,250,${((n - .4) * (.7 + .3 * Math.sin(T + ph))).toFixed(3)})`; g.beginPath(); g.arc(a * W, b * top, r, 0, TAU); g.fill(); }
  else for (let i = 0; i < 5; i++) { const x = ((i * .23 + p * .5 + .1) % 1.2 - .1) * W, y = top * (.3 + (i * .13) % .5); g.fillStyle = `rgba(255,246,226,${.13 * (1 - n)})`; for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(x + j * u * .22, y + Math.sin(j * 2 + i) * u * .03, u * .34, u * .045, 0, 0, TAU); g.fill(); } }
  if (o.moons >= 0) { const f = o.moons % 1; moon(g, W * (st.wide ? mix(.47, .05, f) : mix(.88, .12, f)), top - Math.min(u * .12, top * .22) - Math.min(u * .36, top * .4) * Math.sin(f * Math.PI), Math.max(9, u * .075), mix(.06, .94, f), smooth(seg(f, 0, .12)) * (1 - smooth(seg(f, .88, 1)))); }
  g.drawImage(st.court, 0, 0, W, H);
  if (n < .9) { const a = mix(.9, -.7, w) + p * .8; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - n) * .2; poly(g, [Q(-3.4 + a, .2), Q(5 + a, .2), Q(4 + a, 2), Q(-4.4 + a, 2)], w > .5 ? '#d08a48' : '#e8c890'); g.restore(); } // the sun on the bricks, sliding with the day
  const swing = Math.sin(p * 1500), hit = Math.max(0, -swing); // the mallet follows the scroll
  if (o.carve) L.push([.2, () => {
    const h = u * 1.06, [x, y] = Q(.12, .2), a = .5 * (.95 + .03 * swing), sh = [x + h * (.06 * Math.cos(a) + .27 * Math.sin(a)), y - h * (.5 - .06 * Math.sin(a) + .27 * Math.cos(a))], tip = Q(.56, .4, BY + .01), hd = [tip[0] - u * .02, tip[1] - u * .15];
    man(g, x, y, h, 1, { ...CARVER, bare: 1, bow: .95 + .03 * swing, rim: SUN });
    arms = () => {
      const ml = [hd[0] + u * (.02 - .05 * (1 - hit)), hd[1] - u * (.02 + .17 * (1 - hit))], gr = [ml[0] - u * .17, ml[1] + u * .01];
      g.strokeStyle = '#d9dcd8'; g.lineWidth = u * .016; g.beginPath(); g.moveTo(...tip); g.lineTo(...hd); g.stroke();
      const arm = (P) => { g.fillStyle = CARVER.robe; g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = u * .008; g.beginPath(); limb(g, P, [u * .046, u * .044, u * .03]); g.fill(); g.stroke(); };
      arm([[sh[0] + u * .03, sh[1] + u * .03], [sh[0] + u * .02, sh[1] + u * .15], [hd[0] - u * .02, hd[1] + u * .06]]);
      g.strokeStyle = '#b98a55'; g.lineWidth = u * .022; g.beginPath(); g.moveTo(...gr); g.lineTo(...ml); g.stroke(); g.fillStyle = '#5f3a1e'; g.save(); g.translate(...ml); g.rotate(-.1 - .5 * (1 - hit)); g.fillRect(-u * .035, -u * .055, u * .07, u * .09); g.restore();
      arm([[sh[0] - u * .06, sh[1] + u * .02], [sh[0] - u * .02, sh[1] + u * .1], gr]);
      for (let i = 0; i < 5; i++) { const k = ((p * 1500 / TAU + i * .13) % 1 + 1) % 1; if (k > .6) continue; g.fillStyle = '#e0a868'; g.fillRect(tip[0] + u * k * (.12 + i * .06), tip[1] - u * (k * .5 - k * k * (1.1 + i * .1)), u * .018, u * .01); }
    };
  }]);
  L.push([.4, () => { // the trestles, and the board on them
    const leg = (x0, z0, y0, x1, z1) => { g.beginPath(); g.moveTo(...Q(x0, z0, y0)); g.lineTo(...Q(x1, z1, 0)); g.stroke(); };
    g.fillStyle = 'rgba(48,24,12,.3)'; const [sx, sy] = Q((B0 + B1) / 2, .5); g.beginPath(); g.ellipse(sx, sy, u, u * .1, 0, 0, TAU); g.fill();
    for (const x of [-.36, .74]) {
      g.lineCap = 'butt'; g.strokeStyle = '#53351e'; g.lineWidth = u * .042; for (const s of [-1, 1]) leg(x, .3, BY - .02, x + s * .12, .24);
      g.strokeStyle = '#8b613a'; for (const s of [-1, 1]) leg(x, .56, BY - .03, x + s * .14, .64); g.lineWidth = u * .03; g.beginPath(); g.moveTo(...Q(x - .09, .61, .16)); g.lineTo(...Q(x + .09, .61, .16)); g.stroke();
      const y = BY - .01, z = BZ[1] + .03; poly(g, [Q(x - .035, BZ[0] - .02, y), Q(x + .035, BZ[0] - .02, y), Q(x + .035, z, y), Q(x - .035, z, y)], '#a5764a'); poly(g, [Q(x - .035, z, y), Q(x + .035, z, y), Q(x + .035, z, y - .07), Q(x - .035, z, y - .07)], '#7b5431'); g.lineCap = 'round';
    }
    if (o.board) {
      poly(g, [Q(B0, BZ[0], BY), Q(B1, BZ[0], BY), Q(B1, BZ[1], BY), Q(B0, BZ[1], BY)], lin(g, Q(B0)[0], 0, Q(B1)[0], 0, [[0, '#8d4f22'], [.6, '#b56f35'], [1, '#9a5a29']])); poly(g, [Q(B0, BZ[1], BY), Q(B1, BZ[1], BY), Q(B1, BZ[1], BY - .035), Q(B0, BZ[1], BY - .035)], '#5b2f12');
      g.strokeStyle = 'rgba(58,22,8,.7)'; g.lineWidth = Math.max(1, u * .007); const from = o.carve ? .56 : B0 + .06; g.beginPath(); for (const z of [.3, .56]) { g.moveTo(...Q(from, z, BY)); g.lineTo(...Q(B1 - .04, z, BY)); }
      for (const z of [.365, .43, .495]) for (const k of [-1, 1]) for (let x = from, i = 0; x <= B1 - .05; x += .011, i++) { const q = Q(x, z + k * .021 * Math.sin((B1 - x) * 52), BY); i ? g.lineTo(...q) : g.moveTo(...q); } g.stroke();
      g.strokeStyle = 'rgba(255,226,170,.65)'; g.lineWidth = Math.max(1, u * .008); g.beginPath(); g.moveTo(...Q(B0, BZ[1], BY)); g.lineTo(...Q(B1, BZ[1], BY)); g.stroke();
    }
    arms?.();
  }]);
  if (o.old) L.push([.5, () => seat(g, ...Q(-1, .5), u * 1.12, .25, { ...OLD, rim: SUN })]);
  L.push(...(o.guests || [])); L.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
  // evening and night over all of it, then the lamp that hangs in the gallery
  if (n > 0 || w > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = rgb(mixc(mixc([255, 255, 255], [255, 214, 170], w), [62, 78, 112], n)); g.fillRect(0, top - u * .04, W, H); g.restore(); }
  const lx = cx + .05 * u, ly = by - u * 1.3, k = o.lamp || 0; g.strokeStyle = '#2b1b10'; g.lineWidth = Math.max(1, u * .008); g.beginPath(); g.moveTo(lx, by - u * 1.5); g.lineTo(lx, ly); g.stroke(); g.fillStyle = '#6f4c2a'; g.beginPath(); g.ellipse(lx, ly, u * .055, u * .035, 0, 0, Math.PI); g.fill();
  if (k > 0) { flame(g, lx, ly, u * .07 * k, T); glow(g, lx, ly, u * 1.7, '244,164,88', .5 * k * flick(T)); }
  const v = g.createRadialGradient(cx, by, u * 1.3, cx, by, Math.hypot(W, H) * .8); v.addColorStop(0, 'rgba(20,10,5,0)'); v.addColorStop(1, 'rgba(20,10,5,.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}
const guest = (g, st, P, k, o, dir) => [P[1], () => { const { u, Q } = st.C; man(g, ...Q(...P), u * (1 + P[1] * .22), dir, { ...o, walk: k > 0 && k < 1 ? 1 : 0, ph: k * 17, rim: SUN }); }];

// ---------- the board, near ----------
function paintBoard(S, W, H, q, carved) {
  const [cv, g] = sheet(W, H, q), R = rng(3650), { y0, h } = S;
  g.fillStyle = lin(g, 0, 0, 0, H, [[0, '#4a3422'], [1, '#6e4f34']]); g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(28,14,6,.35)'; g.lineWidth = 1.5; g.beginPath(); for (let y = 0, i = 0; y < H; y += h * .16, i++) { g.moveTo(0, y); g.lineTo(W, y); for (let x = (i % 2) * h * .2; x < W; x += h * .4) { g.moveTo(x, y); g.lineTo(x, y + h * .16); } } g.stroke();
  for (let i = 0; i < 170; i++) { const s = h * (.008 + R() * .02), a = R() * TAU; g.strokeStyle = ['#b9763c', '#8b4f22', '#dca468'][R() * 3 | 0]; g.lineWidth = s * .8; g.beginPath(); g.arc(R() * W, R() * H, s * 1.6, a, a + 2); g.stroke(); }
  g.save(); g.shadowColor = 'rgba(10,4,0,.75)'; g.shadowBlur = h * .12 * q; g.shadowOffsetY = h * .05 * q; g.fillStyle = '#6d3b19'; g.fillRect(-20, y0, W + 40, h); g.restore();
  teak(g, -20, y0, W + 40, h, rng(77), 150, ['#a4622d', '#7c451d']); g.fillStyle = 'rgba(255,220,164,.55)'; g.fillRect(0, y0, W, Math.max(1.5, h * .007)); g.fillStyle = '#47230d'; g.fillRect(0, y0 + h, W, h * .05);
  const Rr = rng(12), wr = Math.max(1.6, h * .011);
  for (const y of [.055, .2, .8, .945]) cut(g, wr, () => { g.moveTo(0, y0 + h * y); g.lineTo(W, y0 + h * y); });
  if (carved) { // an unbroken plait and nothing else: no stroke of it is a letter. n strands, over and under, on a punched ground
    const band = (y, hh, n, wl, w) => {
      g.fillStyle = 'rgba(44,16,5,.42)'; g.fillRect(0, y - hh / 2, W, hh); for (let i = 0; i < W * hh / (h * h) * 900; i++) { g.fillStyle = Rr() > .4 ? 'rgba(30,9,2,.5)' : 'rgba(236,170,100,.3)'; g.beginPath(); g.arc(Rr() * W, y + (Rr() - .5) * hh, h * .004, 0, TAU); g.fill(); }
      const A = hh * .36, at = (x, k) => y + A * (1 + .12 * Math.sin(x / h * 5 + k)) * Math.sin(x / wl * TAU + k * TAU / n), dx = wl / 26; g.lineCap = 'butt';
      for (let x = -dx; x < W + dx; x += dx) for (const k of many(n, (_, i) => i).sort((i, j) => Math.cos(x / wl * TAU * (n - 1) + i * TAU / n) - Math.cos(x / wl * TAU * (n - 1) + j * TAU / n))) {
        const y0 = at(x, k), y1 = at(x + dx, k), seg1 = (c, lw, o, e) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(x - e, y0 + o); g.lineTo(x + dx + e, y1 + o); g.stroke(); };
        seg1('rgba(38,12,3,.9)', w * 1.7, w * .12, .3); seg1('#a9672f', w, 0, .8); seg1('rgba(255,206,140,.6)', w * .22, -w * .3, .8);
      }
      g.lineCap = 'round';
    };
    for (const y of [.31, .5, .69]) band(y0 + h * y, h * .165, 3, h * .34, h * .024); for (const y of [.1275, .8725]) band(y0 + h * y, h * .11, 2, h * .2, h * .016);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(232,178,112,${.15 + R() * .4})`; g.beginPath(); g.arc(R() * W, y0 + h * R(), h * (.002 + R() * .004), 0, TAU); g.fill(); } // dust in the cuts
  }
  grain(g, W, H, .12); return cv;
}
function near(g, p, T, st, W, H) {
  const S = st.S, { y0, h } = S; st.bare ||= paintBoard(S, W, H, st.q, 0); st.cutb ||= paintBoard(S, W, H, st.q, 1);
  const k = seg(p, .11, .335), x = W * (st.wide ? mix(.5, .16, k) : mix(.78, .24, k)), y = y0 + h * (.5 + .035 * Math.sin(p * 300)), hit = Math.max(0, -Math.sin(p * 1500)), z = 1.09 * (1 + .05 * k);
  g.save(); g.translate(W * .3, y0 + h / 2); g.rotate(-.05); g.scale(z, z); g.translate(-W * .3, -y0 - h / 2);
  g.drawImage(st.bare, 0, 0, W, H); g.save(); g.beginPath(); for (const [a, b, o] of [[-.1, .2, .5], [.2, .405, .2], [.405, .595, 0], [.595, .8, .3], [.8, 1.1, .62]]) g.rect(x + o * h * .7, y0 + a * h, W * 1.3, (b - a) * h); g.clip(); g.drawImage(st.cutb, 0, 0, W, H); g.restore();
  // the light comes from the upper left, across the grain
  const v = g.createRadialGradient(x - h * .2, y - h * .2, h * .2, x, y, Math.max(W, H) * .75); v.addColorStop(0, 'rgba(255,226,170,.2)'); v.addColorStop(.3, 'rgba(60,28,10,.06)'); v.addColorStop(1, 'rgba(12,5,2,.78)'); g.fillStyle = v; g.fillRect(-W, -H, W * 3, H * 3);
  // chisel, mallet, two sleeves; no hand is drawn
  const s = h * .5, hd = [x - s * .3, y - s * .52], ml = [hd[0] - s * .1 * (1 - hit) - s * .02, hd[1] - s * (.1 + .34 * (1 - hit))], gr = [ml[0] - s * .62, ml[1] - s * .1];
  g.fillStyle = 'rgba(20,6,0,.35)'; g.beginPath(); g.ellipse(x - s * .06, y + s * .04, s * .3, s * .07, .2, 0, TAU); g.fill();
  const sleeve = (P) => { // cloth: round in the light, folds running down it, a turned cuff
    const [a, b, c] = P, l = Math.hypot(c[0] - a[0], c[1] - a[1]), nx = -(c[1] - a[1]) / l, ny = (c[0] - a[0]) / l, up = ny > 0 ? -1 : 1, S1 = (q, w) => [q[0] + nx * up * w, q[1] + ny * up * w], m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], A = S1(m, s * .34), Z = S1(m, -s * .3);
    g.beginPath(); limb(g, P, [s * .3, s * .22, s * .13]); g.fillStyle = lin(g, ...A, ...Z, [[0, '#a8683f'], [.35, '#7d4b2f'], [1, '#3f2214']]); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = s * .015; g.stroke(); g.save(); g.clip();
    for (const [o0, o1, k, col] of [[.16, .05, .1, 'rgba(34,14,6,.45)'], [.02, .03, -.06, 'rgba(34,14,6,.5)'], [-.12, -.03, .05, 'rgba(34,14,6,.4)'], [.2, .08, .1, 'rgba(255,206,150,.22)'], [-.06, 0, .05, 'rgba(255,206,150,.14)']]) { g.strokeStyle = col; g.lineWidth = s * .022; g.beginPath(); g.moveTo(...S1(a, s * o0)); g.quadraticCurveTo(...S1(b, s * (o0 + k)), ...S1([mix(b[0], c[0], .8), mix(b[1], c[1], .8)], s * o1)); g.stroke(); }
    const e = (k) => [mix(c[0], b[0], k), mix(c[1], b[1], k)], bl = Math.hypot(b[0] - c[0], b[1] - c[1]), n = [-(b[1] - c[1]) / bl * s * .3, (b[0] - c[0]) / bl * s * .3], band = (k, w, col) => { const q = e(k); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(q[0] - n[0], q[1] - n[1]); g.lineTo(q[0] + n[0], q[1] + n[1]); g.stroke(); };
    band(.06, s * .12, 'rgba(201,168,120,.75)'); band(.13, s * .018, 'rgba(30,12,4,.6)'); g.restore();
  }, rod = (a, b, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }, mid = [mix(x, hd[0], .5), mix(y, hd[1], .5)];
  g.lineCap = 'butt'; rod([x, y], mid, s * .075, '#c9ccc6'); rod(mid, hd, s * .11, '#d9a865'); g.lineCap = 'round';
  sleeve([[x - s * 1.9, y + s * 1.7], [x - s, y + s * .45], [x - s * .24, y - s * .3]]);
  rod(gr, ml, s * .08, '#b98a55'); g.save(); g.translate(...ml); g.rotate(-.1 - .28 * (1 - hit)); g.fillStyle = lin(g, 0, -s * .2, 0, s * .1, [[0, '#7d5230'], [1, '#4d2e17']]); g.beginPath(); g.roundRect(-s * .13, -s * .22, s * .26, s * .32, s * .04); g.fill(); g.restore();
  sleeve([[gr[0] - s * 1.5, gr[1] - s], [gr[0] - s * .7, gr[1] - s * .25], [gr[0] + s * .1, gr[1]]]);
  for (let i = 0; i < 9; i++) { const c = ((p * 1500 / TAU + i * .07) % 1 + 1) % 1; g.fillStyle = i % 2 ? '#e3ac6c' : '#b87238'; g.save(); g.translate(x + s * c * (.3 + i * .13), y - s * (c * (1 + i * .1) - c * c * 1.5)); g.rotate(c * 6 + i); g.globalAlpha *= 1 - c; g.fillRect(-s * .035, -s * .012, s * .07, s * .026); g.restore(); }
  g.restore();
}

// ---------- the grave and the room over it; the ground is cut open along the near side. y up from the floor, z back from the cut ----------
const DP = 1.04, X0 = -1.32, X1 = .02, XE = .93, ZD = .26, ZB = .46, STEPS = [[X1, .83], [.36, .62], [.55, .41], [.74, .2], [XE, 0]]; // where each tread begins, how deep it lies
const footY = (x) => { for (let i = 1; i < 5; i++) if (x < STEPS[i][0] + .07) return -mix(STEPS[i - 1][1], STEPS[i][1], smooth(seg(x, STEPS[i][0] - .07, STEPS[i][0] + .07))); return 0; };
const roomCam = (W, H, wide) => { const u = wide ? Math.min(H * .275, W * .17) : Math.min(W * .31, H * .155), cx = W * (wide ? .28 : .52), fy = H * (wide ? .62 : .665); return { W, H, u, cx, fy, P: (x, y, z = 0) => [cx + x * u, fy - (y + z) * u] }; };
function paintRoom(M, q, shut) {
  const { W, H, u, cx, fy, P } = M, [cv, g] = sheet(W, H, q), R = rng(502), wy = fy - ZB * u, quad = (x0, y0, z0, x1, y1, z1, c) => poly(g, [P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z1), P(x0, y1, z1)], c);
  g.fillStyle = lin(g, 0, 0, 0, wy, [[0, '#7f8480'], [.5, '#b3b09f'], [1, '#c2b89e']]); g.fillRect(0, 0, W, wy);
  for (let i = 0; i < 300; i++) { g.fillStyle = R() > .5 ? 'rgba(60,54,44,.05)' : 'rgba(255,252,236,.06)'; g.beginPath(); g.ellipse(R() * W, R() * wy, u * (.05 + R() * .4), u * (.03 + R() * .12), R() - .5, 0, TAU); g.fill(); }
  for (const [a, b, n] of [[-1.9, .75, 9], [.7, 1.65, 8], [1.7, .5, 10], [-.95, 1.5, 6], [3, 1.2, 12]]) for (let i = 0; i < n; i++) { const r = i / 3 | 0; g.fillStyle = `rgba(${150 + R() * 24 | 0},${104 + R() * 20 | 0},72,.55)`; g.fillRect(...P(a + (i % 3) * .15 + (r % 2) * .07 + R() * .02, b + r * .068), u * .138, u * .056); } // brick showing where the plaster fell
  g.strokeStyle = 'rgba(66,54,42,.28)'; g.lineWidth = 1; for (let i = 0; i < 7; i++) { let x = R() * W, y = R() * wy * .6; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 7; j++) g.lineTo(x += (R() - .5) * u * .12, y += u * .11 * R()); g.stroke(); }
  // the high window: a deep opening with a wooden grille
  { const [x, y] = P(-.72, 1.86), w = u * .46, h = u * .4; g.fillStyle = '#8b8370'; g.fillRect(x - u * .05, y - u * .05, w + u * .1, h + u * .1); g.fillStyle = '#e8ead9'; g.fillRect(x, y, w, h); g.fillStyle = '#5a4632'; for (let i = 0; i < 6; i++) g.fillRect(x + w * i / 5 - u * .009, y, u * .018, h); for (const k of [.33, .66]) g.fillRect(x, y + h * k, w, u * .016); }
  { const [x, y] = P(1.42, 1.32, ZB); g.fillStyle = '#5b3d26'; g.fillRect(x - u * .06, y - u * .06, u * .7, u * 1.38); g.fillStyle = '#1d1712'; g.fillRect(x, y, u * .58, u * 1.32); } // the way in
  g.fillStyle = 'rgba(70,58,44,.3)'; g.fillRect(0, wy - u * .11, W, u * .11);
  const floor = (y0, y1) => { g.fillStyle = lin(g, 0, y0, 0, y1, [[0, '#8f7a5e'], [1, shut ? '#4b3c2c' : '#a98f6c']]); g.fillRect(0, y0, W, y1 - y0); g.strokeStyle = 'rgba(52,36,22,.3)'; g.lineWidth = 1; g.beginPath(); for (let y = y0, i = 0, d = u * .075; y < y1; y += d, d *= 1.05, i++) { g.moveTo(0, y); g.lineTo(W, y); for (let x = cx % (u * .26) - u * .26 + (i % 2) * u * .13; x < W; x += u * .26) { g.moveTo(x, y); g.lineTo(x, Math.min(y1, y + d)); } } g.stroke(); };
  if (shut) { // the last frame: solid ground, a plain cover of plaster in a brick kerb, almost level with the floor, nothing on it
    floor(wy, H); const E = .075, za = .27, zb = -.2, h = .035;
    quad(X0 - E, 0, zb, X1 + E, -.05, zb, 'rgba(20,12,6,.45)'); quad(X0 - E, h, zb, X1 + E, 0, zb, '#5f4530'); quad(X0 - E, h, za, X1 + E, h, zb, '#4d3725');
    const brick = (x0, z0, x1, z1) => quad(x0, h, z0, x1, h, z1, `rgb(${148 + R() * 22 | 0},${106 + R() * 16 | 0},${74 + R() * 10 | 0})`), n = 11, w = (X1 - X0 + E * 2) / n; // a kerb of brick set level with the floor
    for (let i = 0; i < n; i++) for (const [p, q] of [[za, za - .06], [zb + .07, zb]]) brick(X0 - E + i * w + .006, p, X0 - E + (i + 1) * w - .006, q + .006);
    for (let i = 0; i < 3; i++) for (const x of [X0 - E, X1]) brick(x + .006, za - .066 - i * .112, x + E - .006, za - .066 - i * .112 - .1);
    quad(X0 + .006, h, za - .066, X1 - .006, h, zb + .076, lin(g, 0, P(0, h, za)[1], 0, P(0, h, zb)[1], [[0, '#a2967e'], [1, '#bdb097']]));
    for (let i = 0; i < 46; i++) { const [x, y] = P(mix(X0 + .1, X1 - .1, R()), h, mix(-.1, .18, R())); g.fillStyle = R() > .5 ? 'rgba(70,58,42,.07)' : 'rgba(255,248,226,.06)'; g.beginPath(); g.ellipse(x, y, u * (.03 + R() * .1), u * (.01 + R() * .014), 0, 0, TAU); g.fill(); }
    grain(g, W, H, .06); return cv;
  }
  floor(wy, fy);
  // the ground, cut open: layers, pebbles, old brick
  g.fillStyle = lin(g, 0, fy, 0, H, [[0, '#6f4f34'], [.25, '#553a26'], [1, '#22160e']]); g.fillRect(0, fy, W, H - fy);
  for (let i = 0; i < 8; i++) { const y = fy + u * (.1 + i * .17); g.fillStyle = i % 2 ? 'rgba(30,16,8,.2)' : 'rgba(178,134,88,.1)'; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 16) g.lineTo(x, y + Math.sin(x * .012 + i * 2) * u * .025 + Math.sin(x * .037 + i) * u * .01); for (let x = W; x >= 0; x -= 16) g.lineTo(x, y + u * .08 + Math.sin(x * .01 + i) * u * .03); g.closePath(); g.fill(); }
  for (let i = 0; i < 520; i++) { const s = u * (.006 + R() ** 3 * .035); g.fillStyle = ['rgba(150,120,88,.5)', 'rgba(28,16,9,.45)', 'rgba(164,96,60,.45)'][R() * 3 | 0]; g.beginPath(); g.ellipse(R() * W, fy + u * .05 + R() * (H - fy), s * 1.4, s, R() * 3, 0, TAU); g.fill(); }
  g.fillStyle = '#c2a47a'; g.fillRect(0, fy, W, Math.max(1.5, u * .012)); g.fillStyle = '#8d5f3f'; for (let x = cx % (u * .26) - u * .26; x < W; x += u * .26) g.fillRect(x + 1, fy + u * .014, u * .26 - 2, u * .055);
  // the opening in the floor, lined with teak: the far side, then the bottom
  const far = (x0, x1, d) => { const [a, b] = P(x0, 0, ZD), n = Math.max(1, Math.round(d * 6)), s = d * u / n; quad(x0, 0, ZD, x1, -d, ZD, '#4c2811'); for (let i = 0; i < n; i++) teak(g, a, b + i * s, (x1 - x0) * u + 1, s - Math.max(1, u * .008), R, 12, ['#9a5c2b', '#7d4820']); };
  far(X0, X1, DP); for (let i = 0; i < 4; i++) far(STEPS[i][0], STEPS[i + 1][0], STEPS[i][1]);
  { const [a, b] = P(X0, -DP, ZD); teak(g, a, b, (X1 - X0) * u, ZD * u, R, 40, ['#83491f', '#b06c35']); }
  { const [a, b] = P(X0, 0, ZD); g.fillStyle = lin(g, a, 0, a + u * .3, 0, [[0, 'rgba(24,8,2,.5)'], [1, 'rgba(24,8,2,0)']]); g.fillRect(a, b, u * .3, (DP + ZD) * u); g.fillStyle = lin(g, 0, b, 0, b + u * (DP + ZD), [[0, 'rgba(24,8,2,0)'], [1, 'rgba(24,8,2,.42)']]); g.fillRect(a, b, (XE - X0) * u, DP * u); }
  // the steps: brick, a teak tread on each
  for (let i = 0; i < 4; i++) {
    const [x0, d] = STEPS[i], w = (STEPS[i + 1][0] - x0) * u, [a, b] = P(x0, -d); g.fillStyle = '#7d5a40'; g.fillRect(a, b, w + 1, (DP + .045 - d) * u); g.fillStyle = 'rgba(40,20,10,.4)';
    for (let y = b + u * .06, j = 0; y < b + (DP - d) * u; y += u * .07, j++) { g.fillRect(a, y, w, 1.2); for (let x = a + (j % 2) * u * .08 + 2; x < a + w; x += u * .16) g.fillRect(x, y, 1.2, u * .07); }
    teak(g, a, b - ZD * u, w + 1, ZD * u, R, 14, ['#8f5527', '#c08045']); g.fillStyle = '#e0ab6c'; g.fillRect(a, b - 1, w + 1, Math.max(1.5, u * .014)); g.fillStyle = '#4c2811'; g.fillRect(a, b + u * .012, w + 1, u * .03);
  }
  // the cut ends of the lining boards
  g.fillStyle = '#c58849'; g.fillRect(...P(X0 - .045, 0), u * .045, (DP + .045) * u); g.fillRect(...P(X0 - .045, -DP), (X1 - X0 + .045) * u, u * .045); g.fillStyle = 'rgba(60,26,8,.5)'; g.fillRect(...P(X0 - .045, -DP - .045), (X1 - X0 + .045) * u, Math.max(1, u * .01));
  { const [x, y] = P(...NICHE); g.fillStyle = '#c08348'; g.fillRect(x - u * .09, y - u * .13, u * .18, u * .2); g.fillStyle = '#2a1509'; g.fillRect(x - u * .07, y - u * .11, u * .14, u * .16); g.fillStyle = '#a8683a'; g.beginPath(); g.ellipse(x, y + u * .035, u * .045, u * .02, 0, 0, TAU); g.fill(); } // a small niche, a clay lamp
  grain(g, W, H, .06); return cv;
}
const NICHE = [-.42, -.3, ZD], TOP_X = 1.72, LOW_X = .19;
// his way, k 0..1: in from the door, down to the landing, and back
const way = (k) => ({ x: mix(mix(TOP_X, LOW_X, smooth(seg(k, 0, .34))), TOP_X, smooth(seg(k, .68, 1))), dir: k < .67 ? -1 : 1, go: k < .34 || k > .68, read: k > .37 && k < .65 });
const VISITS = [[.352, .512], [.524, .568], [.578, .622]], DAYS = [[.335, .518], [.518, .573], [.573, .632]];
function graveRoom(g, p, T, st, shut) {
  const M = st.M, { W, H, u, cx, fy, P } = M; let f = .62, day = .72, lit = 0;
  if (!shut) { f = seg(p, ...(DAYS.find((d) => p < d[1]) || DAYS[2])); day = smooth(seg(f, 0, .12)) * (1 - smooth(seg(f, .88, 1))); }
  g.drawImage(shut ? st.shut : st.open, 0, 0, W, H);
  const v0 = shut ? null : VISITS.find((v) => p > v[0] && p < v[1]);
  if (v0) {
    const w = way(seg(p, ...v0)), [x, y] = P(w.x, footY(w.x), .11); lit = seg(1 - w.x, 0, .6);
    g.save(); g.globalAlpha = seg(TOP_X - w.x, 0, .16); man(g, x, y, u, w.dir, { ...OLD, walk: w.go ? .8 : 0, ph: w.x * 15, bare: w.read, rim: ['rgba(255,226,176,.6)', .013], bow: w.read ? .12 : 0 });
    if (w.read) { // the open book before him, held in his sleeves
      const X = (v) => x + w.dir * u * v, Y = (v) => y - u * v; poly(g, [[X(.12), Y(.66)], [X(.31), Y(.72)], [X(.3), Y(.6)], [X(.13), Y(.55)]], '#4a2a1a'); poly(g, [[X(.13), Y(.675)], [X(.215), Y(.65)], [X(.215), Y(.575)], [X(.135), Y(.575)]], '#f1e6c8'); poly(g, [[X(.215), Y(.65)], [X(.3), Y(.725)], [X(.295), Y(.625)], [X(.215), Y(.575)]], '#dccda6');
      g.fillStyle = OLD.robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = u * .008; for (const [s, e] of [[-.1, .15], [.12, .24]]) { g.beginPath(); limb(g, [[X(s + .02), Y(.76)], [X(s + .06), Y(.61)], [X(e), Y(.575)]], [u * .045, u * .046, u * .032]); g.fill(); g.stroke(); }
    }
    g.restore();
  }
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = rgb(mixc([44, 54, 84], shut ? [206, 206, 206] : [255, 250, 238], day)); g.fillRect(0, 0, W, H); g.restore(); // dusk and night between the days
  { // the day through the high window: the shaft swings across as the day goes
    const [x, y] = P(-.72, 1.86), w = u * .46, h = u * .4, lx = P(shut ? .75 : mix(.95, -1.5, f), 0)[0], ly = fy - u * .4, a = day * (shut ? .16 : .3), c = mixc([255, 244, 214], [255, 190, 120], Math.min(1, Math.abs(f - .45) * 1.6)), foot = [[lx + w * 1.5, ly - u * .05], [lx + w * 1.2, ly + u * .13], [lx - w * .3, ly + u * .13]];
    g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[x, y + h * .1], [x + w, y + h * .1], ...foot, [x, y + h]], lin(g, 0, y, 0, ly, [[0, rgb(c, a)], [1, rgb(c, a * .28)]])); poly(g, [[lx - w * .1, ly - u * .05], ...foot], rgb(c, a * .9));
    if (!reduced) for (const [i, j, ph, s] of MOTES) { const k = (j + T * .01 * s) % 1; glow(g, mix(x + w * i, lx + w * 1.3 * i, k) + Math.sin(T * .4 + ph) * 3, mix(y + h, ly, k), u * .011 * s, '255,240,206', .6 * day * Math.sin(k * Math.PI)); } g.restore();
  }
  if (lit > 0) { const [x, y] = P(NICHE[0], NICHE[1] + .025, ZD); flame(g, x, y, u * .07 * lit, T); g.save(); g.beginPath(); g.rect(P(X0, 0)[0], fy - (ZD + .9) * u, (XE - X0) * u, (DP + ZD + .9) * u); g.clip(); glow(g, x, y, u * 1.15, '255,180,100', .5 * lit * flick(T)); g.restore(); }
  const v = g.createRadialGradient(cx, fy, u * 1.5, cx, fy, Math.hypot(W, H) * .75); v.addColorStop(0, 'rgba(10,8,6,0)'); v.addColorStop(1, 'rgba(10,8,6,.78)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}

S.saj = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(scroll, t, el, st) {
    const p = warp(scroll);
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#0a0806'; g.fillRect(0, 0, W, Hc); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    if (st.key !== key) {
      st.key = key; st.q = Math.min(d, 1.5); st.wide = wide; st.C = courtCam(W, H, wide); st.M = roomCam(W, H, wide); st.S = wide ? { y0: H * .3, h: H * .56 } : { y0: H * .54, h: H * .32 };
      st.court = paintCourt(st.C, st.q); st.open = paintRoom(st.M, st.q, 0); st.shut = paintRoom(st.M, st.q, 1); st.bare = st.cutb = null;
    }
    const black = (a) => { if (a > 0) { g.fillStyle = `rgba(8,6,5,${Math.min(1, a)})`; g.fillRect(0, 0, W, H); } };
    if (p < .335) {
      const k = ease.io(seg(p, .112, .132));
      if (k < 1) { const z = 1 + 2.2 * k, [x, y] = st.C.Q(.5, .42, BY), e = smooth(seg(p, -.04, .045)), bow = .5 * seg(p, .045, .055) * (1 - seg(p, .07, .08)); g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y); court(g, p, T, st, { night: 0, carve: 1, old: 1, board: 1, guests: [guest(g, st, along(IN0, AT, e), e, { ...DALLAL, bow }, -1)] }); g.restore(); }
      if (k > .4) { g.save(); g.globalAlpha = seg(k, .4, .95); near(g, p, T, st, W, H); g.restore(); }
      black(seg(p, .322, .335));
    } else if (p < .632) { graveRoom(g, p, T, st, 0); black(1 - seg(p, .335, .35)); black(seg(p, .622, .632)); }
    else if (p < .758) { const e = smooth(seg(p, .728, .756)); court(g, p, T, st, { night: 0, warm: .9, old: 1, board: 1, guests: [guest(g, st, along(AT, IN0, e), e, DALLAL, e > 0 ? 1 : -1)] }); black(1 - seg(p, .632, .643)); black(seg(p, .747, .758)); }
    else if (p < .902) { // the second report: two sittings, then the two months
      const two = p > .81, sit = p < .852;
      court(g, p, T, st, { night: two ? smooth(seg(p, .85, .854)) : .35, warm: two ? 0 : 1, old: sit, board: 1, lamp: two ? +!sit : .7, moons: sit ? -1 : 2 * seg(p, .856, .9), guests: sit ? [[.52, () => seat(g, ...st.C.Q(1.32, .52), st.C.u * 1.12, -.35, { ...ASWAD, rim: SUN })]] : [] });
      black(1 - seg(p, .758, .768)); black(1 - Math.abs(p - .81) / .008); black(1 - Math.abs(p - .852) / .006); black(seg(p, .896, .902));
    } else if (p < .948) { court(g, p, T, st, { night: 1 - .35 * smooth(seg(p, .925, .946)), old: 0, board: 0, lamp: 1 - smooth(seg(p, .914, .926)) }); black(1 - seg(p, .902, .909)); black(seg(p, .94, .948)); }
    else { graveRoom(g, p, T, st, 1); black(1 - seg(p, .948, .96)); }
  },
};
})();
