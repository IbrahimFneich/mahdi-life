(() => {
// ستّة أيّام (Kamal al-Din 2:516 no. 44; al-Tusi's copy, al-Ghayba 1:395, for two words): the last reply and the six days.
//   -.05–.102  the lane at dusk: al-Mukattib (the saffron turban all through) comes with two men to the shaykh's door
//   .102–.2    the room: he sits down among the others; the shaykh brings the written sheet out of his sleeve (.14–.165)
//   .2–.372    the letter begins over the dimmed room; .372–.392 down to the sheet itself
//   .39–.64    the sheet in the lamplight: its lines warm as they are read; none of them is written in letters
//   .64–.775   the room again: the men copy it (.682–.722), rise, and go out one after another (.724–.763)
//   .775–.862  the lane: the days pass over the wall; six lamps over the door, one lit for each day, the sixth before dark
//   .862–.942  the room, the sixth day: his cushion is empty; the men stand at the curtain of the inner door
//   .942–1     the lane at night; the door closes (.95–.972); held to the end
// NEVER drawn: the twelfth Imam in any form; a light for him; the shaykh lying down or behind the curtain; a falling star.
// Invented (art): lane, house, rooms, curtain, door, lamps and their use, the hours, the men's number, clothes, boards.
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
function rise(g, x, y, h, dir, k, o) { // k 0 seated → 1 on foot, the change-over where both are the same height
  if (k >= 1) return man(g, x, y, h, dir, o);
  if (k <= 0) return seat(g, x, y, h, dir * .8, o);
  g.save(); g.translate(x, y); g.scale(1, k < .5 ? 1 + k * .5 : mix(.76, 1, k * 2 - 1));
  if (k < .5) seat(g, 0, 0, h, dir * .8, o); else man(g, 0, 0, h, dir, o);
  g.restore();
}
const R0 = rng(516), STARS = many(190, () => [R0(), R0(), .4 + R0() * .9, R0() * TAU]), MOTES = many(26, () => [R0(), R0(), R0() * TAU, .5 + R0()]);
// ink that is no letter: words as low strokes on a line; k of the line is written, from x0 toward x1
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

// ---------- the lane. X, Y in men's heights from the vanishing point's foot; k = 1 at the house front, smaller = farther ----------
const CX = .7, DX = 1.6, DW = .42, DH = 1.42, TOP = 2.25, LX = -1.05, KF = .2, NICHE = many(6, (_, i) => 1 + i * .24), NY = 1.76;
const laneCam = (W, H, wide) => { const m = wide ? Math.min(H * .3, W * .19) : Math.min(W * .3, H * .15), fy = H * (wide ? .8 : .815), vx = W * (wide ? .1 : .125), vy = fy - .95 * m; return { W, H, m, fy, vx, vy, P: (X, Y, k = 1) => [vx + X * m * k, vy + (.95 - Y) * m * k] }; };
function paintLane(C, q, day) {
  const { W, H, m, fy, P } = C, [cv, g] = sheet(W, H, q), R = rng(329), c = (a, b) => (day ? b : a), px = m * .008;
  const wall = [c('#2b3342', '#b08e6a'), c('#1d2430', '#96744f')], line = c('rgba(5,8,12,.34)', 'rgba(74,46,24,.26)'), hi = c('rgba(170,190,220,.2)', 'rgba(255,232,190,.5)');
  // over the roofs, far: houses, a plain minaret, palms
  const far = c('#141b27', '#9d8a84'), far2 = c('#1a2230', '#ab9281'), hz = P(0, 1.35, KF)[1];
  palm(g, P(-.4, 0, .3)[0], hz, m * .5, far); g.fillStyle = far; const mx = P(1.1, 0, KF)[0]; g.fillRect(mx - m * .04, hz - m * .62, m * .08, m * .7); g.fillRect(mx - m * .065, hz - m * .5, m * .13, m * .03); g.beginPath(); g.ellipse(mx, hz - m * .62, m * .045, m * .07, 0, Math.PI, TAU); g.fill();
  for (let i = 0, x = -m * .2; x < P(CX, 0)[0] + m * .3; i++) { const w = m * (.16 + R() * .2), h = m * (.1 + R() * .2); g.fillStyle = i % 2 ? far : far2; g.fillRect(x, hz - h, w, h + m * .4); x += w * .85; }
  // the lane's end: a covered passage through a house, dark, a second arch beyond it
  const e = (X, Y) => P(X, Y, KF); poly(g, [e(LX - .3, 1.75), e(CX + .3, 1.75), e(CX + .3, 0), e(LX - .3, 0)], c('#222a38', '#a28062'));
  g.fillStyle = c('#0a0e15', '#4a382c'); g.beginPath(); const [ax, ay] = e((LX + CX) / 2, 0); arch(g, ax, m * KF * .5, ay, ay - m * KF * .8, ay - m * KF * 1.25); g.fill();
  g.fillStyle = c('#2a3345', '#d7b48a'); g.beginPath(); arch(g, ax, m * KF * .26, ay, ay - m * KF * .6, ay - m * KF * .9); g.fill();
  // the ground: beaten earth, a gutter down the middle
  const [, g0] = e(0, 0); g.fillStyle = lin(g, 0, g0, 0, H, [[0, c('#2a3140', '#b8946c')], [.35, c('#20262f', '#94714d')], [1, c('#0b0e12', '#3d2c1e')]]); g.fillRect(0, g0, W, H - g0);
  poly(g, [P(-.26, 0, KF), P(-.1, 0, KF), P(-.1, 0, 3), P(-.26, 0, 3)], c('rgba(4,7,11,.45)', 'rgba(70,46,28,.35)'));
  for (let i = 0; i < 900; i++) { const k = KF + R() ** 1.4 * 2.2, [x, y] = P(mix(LX, W / m / k, R()), 0, k); if (x > W || y > H) continue; const s = m * k * (.006 + R() * .016); g.fillStyle = R() > .5 ? c('rgba(170,190,215,.1)', 'rgba(255,230,186,.2)') : 'rgba(0,0,0,.16)'; g.beginPath(); g.ellipse(x, y, s * 1.7, s * .55, 0, 0, TAU); g.fill(); }
  // two side walls going away from us, courses drawn to the vanishing point
  const side = (X, kn, top, base) => {
    poly(g, [P(X, top, KF), P(X, top, kn), P(X, 0, kn), P(X, 0, KF)], base); g.save(); g.clip(); g.strokeStyle = line; g.lineWidth = 1; g.beginPath();
    for (let y = .06; y < top; y += .085) { g.moveTo(...P(X, y, KF)); g.lineTo(...P(X, y, kn)); } for (let k = KF; k < kn; k *= 1.075) { g.moveTo(...P(X, 0, k)); g.lineTo(...P(X, top, k)); } g.stroke();
    for (let i = 0; i < 60; i++) { const k = mix(KF, kn, R()), [x, y] = P(X, R() * top, k); g.fillStyle = R() > .5 ? 'rgba(0,0,0,.07)' : c('rgba(170,190,220,.04)', 'rgba(255,230,190,.07)'); g.beginPath(); g.ellipse(x, y, m * k * (.03 + R() * .1), m * k * (.05 + R() * .2), 0, 0, TAU); g.fill(); }
    g.restore(); g.strokeStyle = hi; g.lineWidth = Math.max(1, px * 1.4); g.beginPath(); g.moveTo(...P(X, top, KF)); g.lineTo(...P(X, top, kn)); g.stroke();
  };
  side(CX, 1, TOP, lin(g, ...P(CX, 0, KF), ...P(CX, 0), [[0, c('#1c2330', '#927254')], [1, c('#10151e', '#6d5038')]]));
  side(LX, 3.2, 2.05, lin(g, ...P(LX, 0, KF), ...P(LX, 0, 1.6), [[0, c('#28303f', '#b9946c')], [1, c('#0c1016', '#7a5a3e')]]));
  for (const [k0, k1] of [[.36, .46], [.82, 1.08]]) { poly(g, [P(LX, 1.35, k0), P(LX, 1.35, k1), P(LX, 0, k1), P(LX, 0, k0)], c('#0c1118', '#50382a')); g.strokeStyle = hi; g.lineWidth = 1; g.stroke(); } // shut doors across the lane
  for (const k of [.3, .5, .72]) poly(g, [P(CX, 1.75, k), P(CX, 1.75, k * 1.12), P(CX, 1.4, k * 1.12), P(CX, 1.4, k)], c('#0a0e14', '#4a3527'));
  // ----- the house front -----
  const [x0, y0] = P(CX, TOP); g.fillStyle = lin(g, 0, y0, 0, fy, [[0, wall[0]], [1, wall[1]]]); g.fillRect(x0, y0, W - x0, fy - y0);
  g.save(); g.beginPath(); g.rect(x0, y0, W - x0, fy - y0); g.clip();
  g.strokeStyle = line; g.lineWidth = 1; g.beginPath(); for (let y = fy, i = 0; y > y0; y -= m * .062, i++) { g.moveTo(x0, y); g.lineTo(W, y); for (let x = x0 + (i % 2) * m * .07; x < W; x += m * .14) { g.moveTo(x, y); g.lineTo(x, y - m * .062); } } g.stroke();
  for (let i = 0; i < 520; i++) { const x = x0 + (R() * (W - x0) / (m * .14) | 0) * m * .14, y = fy - (R() * TOP / .062 | 0) * m * .062; g.fillStyle = R() > .5 ? 'rgba(0,0,0,.08)' : c('rgba(170,190,226,.05)', 'rgba(255,224,176,.13)'); g.fillRect(x, y - m * .062, m * .14, m * .062); }
  for (let i = 0; i < 26; i++) { const x = x0 + R() * (W - x0), y = y0 + R() * m * 1.8, w = m * (.2 + R() * .5); g.fillStyle = c('rgba(120,140,172,.07)', 'rgba(236,206,160,.13)'); g.beginPath(); g.ellipse(x, y, w, w * (.2 + R() * .4), R() - .5, 0, TAU); g.fill(); } // patches of old plaster
  g.fillStyle = lin(g, 0, fy - m * .35, 0, fy, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.34)']]); g.fillRect(x0, fy - m * .35, W, m * .35); g.restore();
  // coping, beam ends, spouts and a parapet of cut brick
  g.fillStyle = wall[0]; for (let x = x0; x < W; x += m * .12) g.fillRect(x, y0 - m * .1, m * .075, m * .11); g.fillRect(x0, y0 - m * .13, W - x0, m * .035); g.fillStyle = hi; g.fillRect(x0, y0 - m * .13, W - x0, Math.max(1, px));
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x0, y0 + m * .02, W - x0, m * .03);
  for (let x = x0 + m * .15; x < W; x += m * .27) { g.fillStyle = c('#0d1219', '#4a3222'); g.fillRect(x, y0 + m * .06, m * .06, m * .06); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x + m * .01, y0 + m * .12, m * .06, m * .1); }
  g.fillStyle = hi; g.fillRect(x0, y0, Math.max(1, px * 1.6), fy - y0); // the corner catches the light
  // a wooden lattice window, high on the wall
  const [wx, wy] = P(2.95, 1.95), ww = m * .56, wh = m * .72; g.fillStyle = c('#161312', '#6b4527'); g.fillRect(wx - ww * .56, wy - m * .04, ww * 1.12, wh + m * .08); g.fillStyle = c('#090b0f', '#2e1f15'); g.fillRect(wx - ww / 2, wy, ww, wh); g.save(); g.beginPath(); g.rect(wx - ww / 2, wy, ww, wh); g.clip(); g.strokeStyle = c('#2e2722', '#8a5c34'); g.lineWidth = m * .014; g.beginPath(); for (let i = -14; i < 15; i++) { const a = wx + i * m * .07; g.moveTo(a - m, wy + m); g.lineTo(a + m, wy - m); g.moveTo(a + m, wy + m); g.lineTo(a - m, wy - m); } g.stroke(); g.restore(); g.fillStyle = hi; g.fillRect(wx - ww * .62, wy + wh + m * .04, ww * 1.24, px * 2);
  // the door's surround: a raised frame of cut brick, the arch, two steps; then the doorway is cut clear
  const [dx] = P(DX, 0), w = m * DW, D = (k, col) => { g.fillStyle = col; g.beginPath(); arch(g, dx, w * k, fy, fy - m * DH * .72, fy - m * DH * (1 + (k - 1) * .42)); g.fill(); };
  g.fillStyle = c('#333d4e', '#c09a70'); g.fillRect(dx - w * 1.5, fy - m * 1.61, w * 3, m * 1.61); g.strokeStyle = hi; g.lineWidth = Math.max(1, px * 1.3); g.strokeRect(dx - w * 1.5, fy - m * 1.61, w * 3, m * 1.61); g.strokeStyle = line; g.lineWidth = Math.max(1, px * 1.2); g.strokeRect(dx - w * 1.41, fy - m * 1.575, w * 2.82, m * 1.575);
  g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(dx + w * 1.5, fy - m * 1.58, m * .035, m * 1.58);
  for (let s = -1; s < 2; s += 2) for (let i = 0; i < 9; i++) { const y = fy - m * (.09 + i * .165), x = dx + s * w * 1.31; poly(g, [[x, y - m * .05], [x + m * .035, y], [x, y + m * .05], [x - m * .035, y]], c('rgba(10,14,20,.5)', 'rgba(110,70,38,.5)')); }
  D(1.14, c('#1b222d', '#8a6340')); D(1.05, c('#3d495d', '#d2ab7c'));
  g.save(); g.globalCompositeOperation = 'destination-out'; D(1, '#000'); g.restore();
  g.fillStyle = c('#323b4a', '#b99570'); g.fillRect(dx - w * 1.2, fy - m * .035, w * 2.4, m * .06); g.fillStyle = c('#262e3b', '#a07c58'); g.fillRect(dx - w * 1.38, fy + m * .02, w * 2.76, m * .065); g.fillStyle = hi; g.fillRect(dx - w * 1.2, fy - m * .035, w * 2.4, px); g.fillRect(dx - w * 1.38, fy + m * .02, w * 2.76, px);
  // the six small niches over the door, a clay lamp in each
  for (const X of NICHE) { const [x, y] = P(X, NY), r = m * .068; g.fillStyle = c('#3b4659', '#caa47a'); g.beginPath(); arch(g, x, r * 1.25, y + r * .5, y - r, y - r * 2.15); g.fill(); g.fillStyle = c('#0b0f15', '#4f3828'); g.beginPath(); arch(g, x, r, y + r * .4, y - r * .9, y - r * 1.9); g.fill(); g.fillStyle = c('#4d3a2d', '#8d5732'); g.beginPath(); g.ellipse(x, y + r * .12, r * .6, r * .3, 0, 0, TAU); g.fill(); }
  // a brick bench on one side, a water jar on the other
  const [bx] = P(2.45, 0); g.fillStyle = c('#2a3341', '#ae8a63'); g.fillRect(bx, fy - m * .24, m * .95, m * .27); g.fillStyle = c('#3c475a', '#cda97e'); g.fillRect(bx - m * .02, fy - m * .27, m * .99, m * .045);
  const [jx] = P(.86, 0); g.fillStyle = c('#2a2622', '#8f5b38'); g.beginPath(); g.moveTo(jx - m * .05, fy + m * .03); g.bezierCurveTo(jx - m * .15, fy - m * .14, jx - m * .11, fy - m * .26, jx - m * .05, fy - m * .3); g.lineTo(jx + m * .05, fy - m * .3); g.bezierCurveTo(jx + m * .11, fy - m * .26, jx + m * .15, fy - m * .14, jx + m * .05, fy + m * .03); g.closePath(); g.fill(); g.strokeStyle = hi; g.lineWidth = Math.max(1, px); g.beginPath(); g.moveTo(jx - m * .1, fy - m * .2); g.quadraticCurveTo(jx, fy - m * .16, jx + m * .1, fy - m * .2); g.stroke();
  grain(g, W, H, .045); return cv;
}
// o: day 0..1, ajar 0..1, lit (how many lamps), low (they burn lower), num (their numbers), sun 0..1 across the front
function lane(g, p, T, st, o, walkers = []) {
  const C = st.C, { W, H, m, fy, P } = C, d = o.day, hz = P(0, 1.2, KF)[1], sk = (a, b) => rgb(mixc(a, b, d));
  g.fillStyle = lin(g, 0, 0, 0, hz, [[0, sk([7, 11, 22], [92, 122, 150])], [.6, sk([20, 30, 50], [160, 170, 172])], [1, sk([62, 74, 98], [226, 192, 148])]]); g.fillRect(0, 0, W, H);
  if (d < .5) for (const [a, b, r, ph] of STARS) { g.fillStyle = `rgba(226,234,250,${((.5 + .3 * Math.sin(T * 1.1 + ph)) * (1 - d * 2)).toFixed(3)})`; g.beginPath(); g.arc(a * W, b * hz, r, 0, TAU); g.fill(); }
  g.drawImage(st.night, 0, 0, W, H); if (d > .01) { g.save(); g.globalAlpha = d; g.drawImage(st.day, 0, 0, W, H); g.restore(); }
  // the sun's edge sliding along the front as the day turns
  if (d > .05 && o.sun != null) { const [x0, y0] = P(CX, TOP), a = mix(-.6, 3.4, o.sun) * m; g.save(); g.beginPath(); g.rect(x0, y0, W - x0, fy - y0); g.clip(); poly(g, [[x0 + a - m * 3.4, fy], [x0 + a - m * 1.6, y0], [x0 + a + m * 4, y0], [x0 + a + m * 2.2, fy]], `rgba(255,222,160,${.2 * d})`); g.restore(); }
  // inside the doorway, then its two leaves
  const [dx] = P(DX, 0), w = m * DW, top = fy - m * DH, fl = flick(T);
  g.save(); g.beginPath(); arch(g, dx, w, fy, fy - m * DH * .72, top); g.clip();
  g.fillStyle = lin(g, 0, top, 0, fy, [[0, '#4a2c18'], [.55, '#b57a40'], [1, '#6b4526']]); g.fillRect(dx - w, top, w * 2, m * DH + 2);
  g.fillStyle = '#2b1a10'; g.beginPath(); arch(g, dx, w * .56, fy - m * .12, fy - m * .72, fy - m * 1.02); g.fill(); poly(g, [[dx - w, fy], [dx - w * .56, fy - m * .12], [dx + w * .56, fy - m * .12], [dx + w, fy]], '#8a5c34'); glow(g, dx - w * .5, fy - m * .8, m * .75, '255,184,104', .8 * fl);
  walkers.filter((k) => k.inside).forEach((k) => k.fn());
  const A = o.ajar * 1.42, lw = w * Math.cos(A), sh = Math.sin(A) * m * .09;
  for (const s of [-1, 1]) {
    const h = dx + s * w, e = h - s * lw;
    poly(g, [[h, top - 2], [e, top + sh], [e, fy - sh], [h, fy + 2]], lin(g, h, 0, e, 0, [[0, sk([26, 20, 18], [84, 54, 32])], [1, sk([44, 34, 30], [122, 80, 48])]])); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = Math.max(1, m * .008); g.beginPath();
    for (const v of [.2, .4, .6, .8]) { const x = mix(h, e, v); g.moveTo(x, top); g.lineTo(x, fy); } g.stroke();
    for (const v of [.22, .5, .78]) { g.fillStyle = sk([14, 13, 14], [52, 36, 26]); g.fillRect(Math.min(h, e), mix(fy, top, v), Math.abs(lw), m * .035); g.fillStyle = sk([120, 112, 100], [200, 160, 104]); for (const z of [.2, .4, .6, .8]) { g.beginPath(); g.arc(mix(h, e, z), mix(fy, top, v) + m * .017, m * .009, 0, TAU); g.fill(); } }
    if (o.ajar < .5) { g.strokeStyle = sk([150, 138, 118], [214, 170, 110]); g.lineWidth = Math.max(1, m * .012); g.beginPath(); g.arc(e + s * m * .05, fy - m * .62, m * .032, 0, TAU); g.stroke(); }
  }
  g.restore();
  // its light on the step and the ground, as wide as the gap
  const gap = 1 - Math.cos(A); if (gap > .004) { const a = w * gap; g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[dx - a, fy - m * .03], [dx + a, fy - m * .03], [dx + a * 2.2 + m * .1, fy + m * 1.1], [dx - a * 2.2 - m * .1, fy + m * 1.1]], lin(g, 0, fy - m * .03, 0, Math.min(H, fy + m * 1.1), [[0, `rgba(255,176,96,${.5 * fl * (1 - d * .7)})`], [1, 'rgba(255,170,90,0)']])); g.restore(); glow(g, dx, fy - m * .5, m * 1.3, '255,170,92', .3 * gap * fl * (1 - d * .6)); }
  // the lamps of the days, from the right, as one counts in Arabic
  const fs = Math.max(12, m * .1);
  NICHE.forEach((_, i) => {
    const k = seg(o.lit, i, i + 1); if (k <= 0) return; const [x, y] = P(NICHE[5 - i], NY), l = o.low ? .75 : 1; glow(g, x, y - m * .03, m * .34, '255,178,96', .6 * k * l * flick(T, i)); flame(g, x, y - m * .01, m * .075 * k * l, T, i);
    if (o.num) { g.font = `${fs.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = `rgba(0,0,0,${.7 * k})`; g.fillText(enNum(i + 1), x + 1, y - m * .19 + 1.5); g.fillStyle = `rgba(243,217,143,${k})`; g.fillText(enNum(i + 1), x, y - m * .19); }
  });
  walkers.filter((k) => !k.inside).forEach((k) => k.fn());
  const v = g.createRadialGradient(dx, fy - m, m * 1.1, dx, fy - m, Math.hypot(W, H) * .8); v.addColorStop(0, 'rgba(5,8,10,0)'); v.addColorStop(1, `rgba(5,8,10,${mix(.72, .5, d)})`); g.fillStyle = v; g.fillRect(0, 0, W, H);
}
// a man on the lane's ground along the stops [X, k]; past the door he is inside and the house closes on him
function laneMan(g, st, A, k, o) {
  if (k <= 0 || k >= 1) return null;
  const { m, P } = st.C, n = A.length - 1, i = Math.min(n - 1, k * n | 0), f = k * n - i, X = mix(A[i][0], A[i + 1][0], f), K = mix(A[i][1], A[i + 1][1], f), [x, y] = P(X, 0, K), inside = K < .985 && X > CX;
  return { inside, k: K, fn: () => { g.save(); if (inside) g.globalAlpha = seg(K, .88, .95); man(g, x, y, m * K, A[i + 1][0] >= A[i][0] ? 1 : -1, { ...o, back: false, walk: 1, ph: k * 26, rim: ['rgba(255,190,120,.45)', .014] }); g.restore(); } };
}

// ---------- the room, in men's heights from its middle ----------
const IN = [-.98, .47, 1.62], OUT = [1.2, .37, 1.45], SH = [.12, .24]; // the curtained door, the way out, his seat
const roomCam = (W, H, wide) => { const u = wide ? Math.min(H * .31, W * .185) : Math.min(W * .3, H * .155), cx = W * (wide ? .295 : .5), by = H * (wide ? .69 : .72); return { W, H, u, cx, by, D: (a, b) => [cx + a * u, by + b * u] }; };
function paintRoom(M, q) {
  const { W, H, u, cx, by, D } = M, [cv, g] = sheet(W, H, q), R = rng(44), ct = by - u * 2.42;
  g.fillStyle = lin(g, 0, ct, 0, by, [[0, '#2a1c13'], [.45, '#5b3f29'], [1, '#7b5738']]); g.fillRect(0, 0, W, by);
  for (let i = 0; i < 150; i++) { g.fillStyle = R() > .5 ? 'rgba(0,0,0,.035)' : 'rgba(255,220,176,.03)'; g.beginPath(); g.ellipse(R() * W, R() * by, u * (.05 + R() * .3), u * (.03 + R() * .14), R() * 3, 0, TAU); g.fill(); }
  // ceiling: palm beams coming toward us
  poly(g, [[0, 0], [W, 0], [W, ct], [0, ct]], '#1a110c'); for (let a = -8; a < 14; a += .34) { const x = cx + a * u * .62, X = cx + a * u * 1.7; poly(g, [[x, ct], [x + u * .1, ct], [X + u * .24, 0], [X, 0]], lin(g, 0, 0, 0, ct, [[0, '#120b08'], [1, '#4a321f']])); } g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, ct, W, u * .05);
  // a frieze of cut plaster
  g.fillStyle = 'rgba(30,16,10,.4)'; g.fillRect(0, ct + u * .14, W, u * .2); g.strokeStyle = 'rgba(222,176,116,.4)'; g.lineWidth = Math.max(1, u * .008); g.beginPath(); for (const y of [.14, .34]) { g.moveTo(0, ct + u * y); g.lineTo(W, ct + u * y); } for (let a = -7; a < 14; a += .2) { const x = cx + a * u, y = ct + u * .24; g.moveTo(x - u * .1, y); g.quadraticCurveTo(x - u * .03, y - u * .02, x, y - u * .08); g.quadraticCurveTo(x + u * .03, y - u * .02, x + u * .1, y); g.quadraticCurveTo(x + u * .03, y + u * .02, x, y + u * .08); g.quadraticCurveTo(x - u * .03, y + u * .02, x - u * .1, y); } g.stroke();
  const niche = (a, w, y0, h, books) => {
    const x = cx + a * u, b = by - y0 * u, t = b - h * u; g.fillStyle = 'rgba(226,180,120,.2)'; g.beginPath(); arch(g, x, w * u * 1.12, b + u * .03, t + w * u * .9, t - u * .05); g.fill();
    g.fillStyle = lin(g, x - w * u, 0, x + w * u, 0, [[0, '#24150e'], [.4, '#3a2517'], [1, '#4d3320']]); g.beginPath(); arch(g, x, w * u, b, t + w * u * .95, t); g.fill(); let yy = b;
    for (let i = 0; i < books; i++) { const bw = w * u * (1 + R() * .5), bh = u * (.045 + R() * .02); yy -= bh; g.fillStyle = ['#5c2d26', '#2f4550', '#6b5230', '#3d3a4a', '#54422c'][(i + books) % 5]; g.fillRect(x - bw / 2, yy, bw, bh * .92); g.fillStyle = '#cfbd94'; g.fillRect(x + bw / 2 - u * .02, yy + bh * .15, u * .018, bh * .6); }
    g.fillStyle = 'rgba(232,190,130,.4)'; g.fillRect(x - w * u * 1.12, b, w * u * 2.24, Math.max(1, u * .014));
  };
  niche(-2, .28, .62, .72, 5); niche(-.18, .22, .72, .66, 4); niche(.48, .22, .72, .66, 6); for (let a = 2.1, i = 3; cx + a * u < W + u; a += .74, i++) niche(a, .26, .62, .72, 3 + i % 4);
  // the two doors: a cut frame, the doorway
  const door = ([a, w, h], fill) => { const x = cx + a * u, k = w * u; g.fillStyle = '#8f673f'; g.beginPath(); arch(g, x, k * 1.2, by, by - h * u * .72, by - h * u - k * .22); g.fill(); g.fillStyle = '#4b3019'; g.beginPath(); arch(g, x, k * 1.1, by, by - h * u * .72, by - h * u - k * .11); g.fill(); g.fillStyle = fill; g.beginPath(); arch(g, x, k, by, by - h * u * .72, by - h * u); g.fill(); };
  door(IN, '#1c0f08'); door(OUT, lin(g, 0, by - OUT[2] * u, 0, by, [[0, '#0f1622'], [.6, '#22304a'], [1, '#18202e']]));
  { const x = cx + OUT[0] * u; g.save(); g.beginPath(); arch(g, x, OUT[1] * u, by, by - OUT[2] * u * .72, by - OUT[2] * u); g.clip(); g.fillStyle = '#121926'; g.fillRect(x - u, by - u * .62, u * 2, u * .5); g.fillStyle = '#1e2736'; g.fillRect(x - u, by - u * .12, u * 2, u * .13); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(224,232,250,.7)'; g.fillRect(x + (R() - .5) * u * .7, by - u * (.7 + R() * .7), 1.3, 1.3); } g.restore(); } // the night outside
  // a dado, then the floor and a long rug
  for (const [a, b] of [[-9, IN[0] - .57], [IN[0] + .57, OUT[0] - .45], [OUT[0] + .45, 14]]) { g.fillStyle = 'rgba(30,14,6,.3)'; g.fillRect(cx + a * u, by - u * .34, (b - a) * u, u * .34); g.fillStyle = 'rgba(236,190,126,.35)'; g.fillRect(cx + a * u, by - u * .35, (b - a) * u, Math.max(1, u * .012)); }
  g.fillStyle = lin(g, 0, by, 0, H, [[0, '#7a5a3a'], [.45, '#4a3423'], [1, '#120c08']]); g.fillRect(0, by, W, H - by);
  const F = (a, b) => [cx + a * u * (1 + b * .55), by + b * u]; g.strokeStyle = 'rgba(34,18,8,.24)'; g.lineWidth = 1; g.beginPath(); for (let a = -4; a < 9; a += .1) { g.moveTo(...F(a, 0)); g.lineTo(...F(a, 1.4)); } for (let b = .04; b < 1.4; b *= 1.3) { g.moveTo(0, by + b * u); g.lineTo(W, by + b * u); } g.stroke();
  const rug = (k, c) => { const e = .06 + .42 * (1 - k), f = .98 - (1 - k) * .55; poly(g, [F(-1.62 * k, e), F(1.62 * k, e), F(1.62 * k, f), F(-1.62 * k, f)], c); };
  rug(1, '#2c1713'); rug(.985, '#a87d47'); rug(.965, '#5a231f'); rug(.88, '#a87d47'); rug(.872, '#273f49'); rug(.83, '#5d2621');
  for (const b of [.36, .6, .82]) for (let a = -1.17; a <= 1.18; a += .26) { const [x, y] = F(a, b); poly(g, [[x - u * .05, y], [x, y - u * .018], [x + u * .05, y], [x, y + u * .018]], 'rgba(214,168,104,.42)'); }
  // his place: a bolster on the wall, a cushion
  const [sx, sy] = D(...SH); g.fillStyle = lin(g, 0, sy - u * .44, 0, sy - u * .1, [[0, '#9a7a4a'], [1, '#523a22']]); g.beginPath(); g.roundRect(sx - u * .46, sy - u * .42, u * .92, u * .34, u * .1); g.fill(); g.strokeStyle = 'rgba(255,220,160,.3)'; g.stroke(); g.fillStyle = '#5c3b2c'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(sx + s * u * .4, sy - u * .25, u * .05, u * .15, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(sx, sy + u * .04, u * .45, u * .07, 0, 0, TAU); g.fill(); g.fillStyle = lin(g, 0, sy - u * .1, 0, sy + u * .05, [[0, '#48626a'], [1, '#22343a']]); g.beginPath(); g.roundRect(sx - u * .4, sy - u * .09, u * .8, u * .13, u * .055); g.fill(); g.strokeStyle = 'rgba(214,178,120,.45)'; g.stroke();
  grain(g, W, H, .05);
  const v = g.createRadialGradient(cx, by - u * .6, u * .9, cx, by - u * .6, Math.max(W, H) * .78); v.addColorStop(0, 'rgba(8,6,5,0)'); v.addColorStop(.45, 'rgba(8,6,5,.42)'); v.addColorStop(1, 'rgba(8,6,5,.9)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  return cv;
}
// the men: s his place in the first sitting, e on the sixth day, clothes. 0 is al-Mukattib
const MEN = [
  { s: [.82, .3], e: [-.42, .3], d: -1, robe: '#51395c', inner: '#c9bd9a', tc: '#e2ae4c' },
  { s: [-.62, .32], e: [-1.4, .2], d: 1, robe: '#5a3a2c', inner: '#cdb98f', tc: '#e2d6ba' },
  { s: [1.34, .5], e: [.74, .5], d: -1, robe: '#3d4358', inner: '#b9b09c', tc: '#d9cfba' },
  { s: [-1.22, .5], e: [-1.2, .64], d: 1, robe: '#4c4a30', inner: '#c4b58c', tc: '#c9b48a', eb: 1 },
  { s: [-.72, .92], e: [-.72, .78], d: 1, robe: '#33302e', inner: '#8d8068', tc: '#cbbd9e', back: 1, eb: 1 },
  { s: [.72, .92], e: [1.14, .66], d: -1, robe: '#463129', inner: '#8d8068', tc: '#d8ccb0', back: 1 },
];
const RIM = ['rgba(255,196,124,.55)', .015], DOOR = [OUT[0], .02], onWay = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
function room(g, p, T, st, z = 1, last = false) {
  const M = st.M, { W, H, u, cx, by, D } = M, [sx, sy] = D(...SH), hold = [sx + u * .01, sy - u * .27], L = [];
  g.save(); g.translate(...hold); g.scale(z, z); g.translate(-hold[0], -hold[1]);
  g.drawImage(st.room, 0, 0, W, H);
  // the curtain across the inner door; on the sixth day a lamp burns in the room behind it
  const x = cx + IN[0] * u, w = IN[1] * u, t = by - IN[2] * u, n = 11; g.save(); g.beginPath(); arch(g, x, w, by, by - IN[2] * u * .72, t); g.clip();
  for (let i = 0; i < n; i++) { const a = x - w + i * w * 2 / n, b = a + w * 2 / n + 1, s = reduced ? 0 : Math.sin(T * .7 + i * .8) * u * .008; g.fillStyle = last ? (i % 2 ? '#7d4a2b' : '#9c6238') : (i % 2 ? '#3a2a20' : '#4d3829'); g.beginPath(); g.moveTo(a, t); g.lineTo(b, t); g.quadraticCurveTo(b + s, by - u * .6, b, by); g.lineTo(a, by); g.quadraticCurveTo(a + s, by - u * .6, a, t); g.fill(); }
  if (last) glow(g, x + w * .3, by - u * .45, u * 1.3, '255,170,92', .26 * flick(T, 3));
  g.fillStyle = 'rgba(214,170,104,.45)'; g.fillRect(x - w, by - u * .13, w * 2, u * .03); g.fillRect(x - w, by - u * .09, w * 2, u * .012); g.fillStyle = lin(g, 0, t, 0, t + u * .4, [[0, 'rgba(0,0,0,.5)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(x - w, t, w * 2, u * .4); g.restore();
  if (last) { g.save(); g.translate(x, by + u * .1); g.scale(1, .3); glow(g, 0, 0, u * .9, '255,170,92', .35 * flick(T, 3)); g.restore(); }
  // the tall lamp by his seat
  const [lx, ly] = D(.64, .16), lt = ly - u * .98, fl = flick(T);
  g.strokeStyle = '#a87a46'; g.lineWidth = Math.max(1.5, u * .018); g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx, lt + u * .03); g.moveTo(lx - u * .09, ly + u * .03); g.quadraticCurveTo(lx, ly - u * .04, lx + u * .09, ly + u * .03); g.stroke(); g.fillStyle = '#c9975a'; g.beginPath(); g.ellipse(lx, lt + u * .02, u * .08, u * .026, 0, 0, TAU); g.fill();
  glow(g, lx, lt, u * 1.9, '244,160,88', .5 * fl); flame(g, lx, lt + u * .01, u * .11, T); g.save(); g.translate(cx, by + u * .5); g.scale(1, .24); glow(g, 0, 0, u * 1.7, '240,160,96', .34 * fl); g.restore();
  if (!last) L.push([SH[1], () => { // the shaykh, and the sheet he brings out
    const out = smooth(seg(p, .14, .165)); seat(g, sx, sy, u, .1, { robe: '#54483a', inner: '#ddd0b0', tc: '#efe6d0', rim: ['rgba(255,206,140,.6)', .014], nod: .5 * out });
    if (out <= 0) return; const h = u * .25 * out, sw = u * .19, [X, Y] = hold; glow(g, X, Y, u * .5, '255,222,160', .3 * out * fl);
    poly(g, [[X - sw / 2, Y + u * .125 - h], [X + sw / 2, Y + u * .125 - h], [X + sw * .54, Y + u * .125], [X - sw * .54, Y + u * .125]], lin(g, X - sw, 0, X + sw, 0, [[0, '#d9c49a'], [1, '#f3e6c4']])); g.save(); g.clip(); g.strokeStyle = 'rgba(52,34,24,.8)'; g.lineWidth = Math.max(.7, u * .0045); for (let i = 0; i < 7; i++) inkLine(g, i, X + sw * .42, X - sw * .42, Y - u * .095 + i * u * .031, u * .005, 1); g.restore();
    g.fillStyle = '#463b2f'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(X + s * sw * .56, Y + u * .1, u * .042, u * .05, s * .5, 0, TAU); g.fill(); }
  }]);
  MEN.forEach((o, i) => {
    if (last) { // they have come back: in from the way out, to the threshold of the inner door
      const k = reduced ? 1 : smooth(seg(p, .862 + i * .0015, .884 + i * .0015)), [a, b] = onWay(DOOR, o.e, k), go = k > 0 && k < 1;
      L.push([b, () => man(g, ...D(a, b), u * (1 + b * .12), go ? -1 : (o.e[0] < IN[0] ? 1 : -1), { ...o, back: !go && o.eb, walk: go ? 1 : 0, ph: k * 18 + i, rim: RIM, bow: .12 + .32 * smooth(seg(p, .922, .934)) })]); return;
    }
    const h = u * (1 + o.s[1] * .12), [x0, y0] = D(...o.s), come = i ? 1 : smooth(seg(p, .1, .122)), sit = i ? 0 : 1 - smooth(seg(p, .121, .132)), t0 = .724 + [0, .004, .002, .008, .012, .006][i], up = smooth(seg(p, t0, t0 + .009)), lv = smooth(seg(p, t0 + .009, t0 + .029));
    if (lv >= 1) return;
    const write = seg(p, .682 + i * .001, .722), going = lv > 0 || come < 1, k = lv > 0 ? lv : 1 - come, [a, b] = onWay(o.s, DOOR, k);
    L.push([b, () => {
      g.save(); if (k > .8) g.globalAlpha = seg(1 - k, 0, .16);
      rise(g, ...D(a, b), mix(h, u, k), lv > 0 ? (OUT[0] > o.s[0] ? 1 : -1) : going ? -1 : o.d, Math.max(up, sit), { ...o, back: o.back && !going, walk: going ? 1 : 0, ph: k * 20 + i, rim: RIM, nod: write > 0 ? .8 : 0, roll: up > .5 });
      if (write > 0 && up < .3 && !o.back) { // a writing board on his knee, the copy growing line by line; a sleeve and a reed, no hand
        const bw = h * .27, N = 5, v = write * N, r = Math.min(N - 1, v | 0), f = Math.min(1, v - r), nx = mix(bw * .44, -bw * .44, f), ny = -h * .05 + r * h * .025;
        g.globalAlpha *= seg(p, .68, .686) * (1 - up / .3); g.translate(x0 + o.d * h * .05, y0 - h * .12); g.transform(1, o.d * .06, 0, 1, 0, 0); g.fillStyle = '#3c2616'; g.fillRect(-bw * .58, -h * .085, bw * 1.16, h * .17); g.fillStyle = '#ecdcb4'; g.fillRect(-bw * .5, -h * .07, bw, h * .14);
        g.strokeStyle = 'rgba(48,30,22,.85)'; g.lineWidth = Math.max(.7, h * .0045); for (let j = 0; j <= r; j++) inkLine(g, j + i, bw * .44, -bw * .44, -h * .05 + j * h * .025, h * .0045, j < r ? 1 : f);
        g.fillStyle = o.robe; g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = h * .007; g.beginPath(); limb(g, [[h * .13, -h * .22], [nx + h * .09, ny - h * .06]], [h * .045, h * .032]); g.fill(); g.stroke(); g.strokeStyle = '#d7a864'; g.lineWidth = Math.max(1.2, h * .009); g.beginPath(); g.moveTo(nx + h * .085, ny - h * .085); g.lineTo(nx, ny); g.stroke();
      }
      g.restore();
    }]);
  });
  L.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
  if (!reduced) for (const [a, b, ph, s] of MOTES) { const k = (b + T * .012 * s) % 1; glow(g, lx + (a - .5) * u * 1.7 + Math.sin(T * .4 + ph) * 4, lt + u * (.7 - k * 1.1), u * .012 * s, '255,220,160', .5 * Math.sin(k * Math.PI)); }
  g.restore();
  g.fillStyle = lin(g, 0, by + u * .9, 0, H, [[0, 'rgba(8,7,6,0)'], [1, 'rgba(8,7,6,.8)']]); g.fillRect(0, by + u * .9, W, H);
}

// ---------- the sheet itself, near ----------
const LINES = 13, lineY = (sh, i) => sh * (.09 + i * .0692), inkX = (i) => (i ? [.41, i === LINES - 1 ? -.12 : -.41] : [.2, -.2]);
const READ = [[.21, .29, 0, 3], [.31, .355, 3, 5], [.395, .445, 5, 7], [.478, .515, 7, 9], [.548, .608, 9, 12], [.64, .665, 12, 13]]; // the lines each passage of the letter covers
function paintDesk(W, H, q, S) {
  const [cv, g] = sheet(W, H, q), R = rng(516); g.fillStyle = lin(g, 0, 0, W, H, [[0, '#5d2822'], [1, '#2a120f']]); g.fillRect(0, 0, W, H);
  const b = S.sw * .5, ox = S.sx % (b * 2), oy = S.sy % (b * 2); // the rug under it: a woven field of lozenges
  for (let y = oy - b * 2; y < H + b; y += b) for (let x = ox - b * 2 + (Math.round((y - oy) / b) & 1) * b; x < W + b; x += b * 2) for (const [r, c] of [[.86, '#a87d47'], [.8, '#27404a'], [.52, '#a87d47'], [.47, '#6b2c26'], [.2, '#c69a5a']]) poly(g, [[x - b * r, y], [x, y - b * r], [x + b * r, y], [x, y + b * r]], c);
  g.strokeStyle = 'rgba(0,0,0,.13)'; g.lineWidth = 1; g.beginPath(); for (let y = 0; y < H; y += 3) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke(); grain(g, W, H, .13);
  // the sheet: uneven edges, fibres, two old folds, thirteen lines of ink that is no letter
  const { sw, sh } = S; g.save(); g.translate(S.sx, S.sy); g.rotate(-.04); g.shadowColor = 'rgba(6,2,2,.8)'; g.shadowBlur = sw * .09 * q; g.shadowOffsetY = sw * .03 * q;
  poly(g, many(160, (_, i) => { const k = i / 40, s = k | 0, f = k - s, j = (R() - .5) * 2.4; return s === 0 ? [-sw / 2 + f * sw, -sh / 2 + j] : s === 1 ? [sw / 2 + j, -sh / 2 + f * sh] : s === 2 ? [sw / 2 - f * sw, sh / 2 + j] : [-sw / 2 + j, sh / 2 - f * sh]; }), '#d9c497'); g.shadowColor = 'transparent'; g.clip();
  g.fillStyle = lin(g, sw / 2, -sh / 2, -sw / 2, sh / 2, [[0, '#f3e4bf'], [.6, '#e2cda0'], [1, '#bd9f70']]); g.fillRect(-sw, -sh, sw * 2, sh * 2);
  for (let i = 0; i < 300; i++) { g.strokeStyle = R() > .5 ? 'rgba(130,90,50,.12)' : 'rgba(255,250,226,.2)'; g.lineWidth = .8; const x = (R() - .5) * sw, y = (R() - .5) * sh, a = R() * TAU, l = sw * .035 * R(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + .6) * l * 1.8, y + Math.sin(a + .6) * l * 1.8); g.stroke(); }
  for (const k of [-1, 1]) { g.fillStyle = lin(g, 0, k * sh / 6 - sh * .02, 0, k * sh / 6 + sh * .02, [[0, 'rgba(90,56,30,0)'], [.48, 'rgba(90,56,30,.2)'], [.52, 'rgba(255,248,220,.3)'], [1, 'rgba(255,248,220,0)']]); g.fillRect(-sw / 2, k * sh / 6 - sh * .02, sw, sh * .04); }
  g.strokeStyle = 'rgba(50,32,24,.82)'; g.lineWidth = Math.max(1.2, sw * .0062); for (let i = 0; i < LINES; i++) { const [a, z] = inkX(i); inkLine(g, i, sw * a, sw * z, lineY(sh, i) - sh / 2, sh * .013, 1); }
  g.restore(); return cv;
}
function near(g, p, T, st, W, H) {
  const S = st.S, { sx, sy, sw, sh } = S, z = 1.02 + .09 * smooth(seg(p, .385, .64)), fl = flick(T); st.desk ||= paintDesk(W, H, st.q, S);
  g.save(); g.translate(sx, sy); g.scale(z, z); g.translate(-sx, -sy); g.drawImage(st.desk, 0, 0, W, H); g.translate(sx, sy); g.rotate(-.04);
  let hot = -sh * .3;
  for (const [a, b, i0, i1] of READ) for (let i = i0; i < i1; i++) {
    const n = i1 - i0, k = smooth(seg(p, mix(a, b, (i - i0) / n), mix(a, b, (i - i0 + 1) / n))), warm = k * (1 - .72 * smooth(seg(p, b + .028, b + .045))); if (k <= 0) continue;
    const y = lineY(sh, i) - sh / 2, [x0, x1] = inkX(i); hot = mix(hot, y, k); g.fillStyle = `rgba(255,190,90,${.2 * warm})`; g.beginPath(); g.roundRect(sw * (x1 - .03), y - sh * .026, (x0 - x1 + .06) * sw, sh * .052, sh * .02); g.fill(); g.strokeStyle = `rgba(146,72,10,${.95 * warm})`; g.lineWidth = Math.max(1.4, sw * .0078); inkLine(g, i, sw * x0, sw * x1, y, sh * .013, k);
  }
  g.restore();
  // the lamp stands off the left; its light leans down the sheet with the reading
  const lx = sx - sw * .62, ly = sy + mix(-sh * .4, hot, .55), v = g.createRadialGradient(lx + sw * .3, ly, sh * .12, sx, sy, Math.hypot(W, H) * .56); v.addColorStop(0, 'rgba(8,6,5,0)'); v.addColorStop(.5, 'rgba(8,6,5,.46)'); v.addColorStop(1, 'rgba(8,6,5,.95)'); g.fillStyle = v; g.fillRect(0, 0, W, H); glow(g, lx, ly, sh * 1.05, '244,160,84', .34 * fl);
}

const WAY = [[[-.3, .5], [.3, 1.15], [1.45, 1.12], [1.6, .97], [1.6, .88]], [[-.5, .42], [.1, 1.1], [1.3, 1.16], [1.6, .97], [1.6, .88]], [[-.2, .36], [-.3, .95], [1.2, 1.2], [1.62, .97], [1.6, .88]]]; // up the lane and in at the door
const AWAY = many(4, (_, i) => [[1.6, .88], [1.6, .98], [1.2 - i * .1, 1.16], [.1, 1.05 - i * .05], [-.35 + i * .1, .3]]);

S.samuri = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#070a0c'; g.fillRect(0, 0, W, Hc); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    if (st.key !== key) {
      st.key = key; st.q = Math.min(d, 1.5); st.C = laneCam(W, H, wide); st.M = roomCam(W, H, wide); st.desk = null;
      const sh = wide ? Math.min(H * .8, W * .5) : Math.min(H * .43, W * .86); st.S = { sh, sw: sh * .7, sx: W * (wide ? .235 : .5), sy: H * (wide ? .53 : .72) };
      st.night = paintLane(st.C, st.q, 0); st.day = paintLane(st.C, st.q, 1); st.room = paintRoom(st.M, st.q);
    }
    const black = (a) => { if (a > 0) { g.fillStyle = `rgba(5,6,7,${Math.min(1, a)})`; g.fillRect(0, 0, W, H); } };
    const walk = (Q, a, len, gap, roll) => Q.map((A, i) => laneMan(g, st, A, seg(p, a + i * gap, a + len + i * gap), { ...MEN[i], roll })).filter(Boolean).sort((x, y) => x.k - y.k);
    if (p < .102) { // ----- the lane at dusk, and in at the door -----
      const z = 1 + 1.7 * ease.in(seg(p, .078, .102)), [x, y] = st.C.P(DX, .75);
      g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y); lane(g, p, T, st, { day: .3 * (1 - seg(p, -.05, .09)), ajar: 1, lit: 0 }, walk(WAY, -.03, .092, .012, 0)); g.restore(); black(seg(p, .09, .102));
    } else if (p < .775) {
      const k = p < .5 ? ease.io(seg(p, .372, .392)) : 1 - ease.io(seg(p, .634, .656));
      if (k < 1) { room(g, p, T, st, (1 + (p < .5 ? .1 * smooth(seg(p, .14, .37)) : 0)) * (1 + 2.4 * k)); black(.42 * smooth(seg(p, .196, .215)) * (1 - smooth(seg(p, .664, .684)))); }
      if (k > .45) { g.save(); g.globalAlpha = seg(k, .45, .95); near(g, p, T, st, W, H); g.restore(); }
      black(1 - seg(p, .102, .114)); black(seg(p, .763, .775));
    } else if (p < .862) { // ----- six days over the lane -----
      const f = 5.78 * seg(p, .784, .85), lit = many(6, (_, i) => smooth(seg(f, i + .56, i + .74))).reduce((a, b) => a + b, 0);
      lane(g, p, T, st, { day: .6 * (.5 - .5 * Math.cos(f * TAU)), ajar: 1 - smooth(seg(p, .79, .8)), lit, num: 1, sun: f % 1 }, walk(AWAY, .772, .018, .0035, 1)); black(1 - seg(p, .775, .782)); black(seg(p, .857, .862));
    } else if (p < .942) { room(g, p, T, st, 1, true); black(1 - seg(p, .862, .872)); black(seg(p, .934, .942)); }
    else { lane(g, p, T, st, { day: 0, ajar: 1 - ease.io(seg(p, .95, .972)), lit: 6, low: 1 }); black(1 - seg(p, .942, .951)); }
  },
};
})();
