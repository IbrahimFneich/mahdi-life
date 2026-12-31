(() => {
// مولد ابنه (Kamal al-Din 2:424–425; Ibn al-Walid ← Muhammad b. Yahya ← al-Husayn b. Rizq Allah ← Musa b. Muhammad ← Hakima).
// One house front seen across its court, one night: the inner room on the left, the sitting room on the right, the sky between.
//   -.02–.125 dusk, the full moon rising; Hakima crosses the court; he sits in the lit sitting room
//   .13–.26   the inner room: Hakima seated, Narjis comes to her shoes; the two answers
//   .27–.35   night: the prayer, the meal (a tray), sleep; Hakima prays again, the sleeper is a flat quilt
//   .355–.475 the inner curtain falls shut and stays shut; the first dawn, one upright streak; his voice from the sitting room
//   .485–.6   Hakima seated before the shut curtain, the two suras as words; she passes behind it; only the curtain is left
//   .61–.66   everything dims to the lamp on the pier; .66–.76 the dawn spreads over the whole sky and the whole house
//   .765–.8   Hakima's silhouette (the same shape as everywhere) crosses and passes behind the sitting-room curtain
//   .82–.865  the words of the testimony over that doorway; .875–1 morning: the inner room bare; his answer
// NOT drawn: the birth, the mother from .372 on, the newborn in any form (no figure, no bundle, no cradle, no light). The dawn
// comes from the sky first and lights the curtain evenly from edge to edge: no bright spot and no shadow on it.
// al-'Askari only by Holy.draw. Invented (art): the house, rooms, court and pool, curtains, lamps, moon, hours, clothes.
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const hexc = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const lin = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
const glow = (g, x, y, r, c, a) => {
  if (a <= .005) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .35})`); q.addColorStop(1, `rgba(${c},0)`);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
};
// keyframes [p, value]; a value is a number or an array of numbers
const key = (p, K) => {
  let i = 1; while (i < K.length - 1 && p > K[i][0]) i++;
  const [a, A] = K[i - 1], [b, B] = K[i], k = smooth(seg(p, a, b));
  return Array.isArray(A) ? A.map((v, j) => mix(v, B[j], k)) : mix(A, B, k);
};
const show = (p, a, b, c, d) => seg(p, a, b) * (1 - seg(p, c, d));

// ----- the figure kit (S.walad.F) -----
// a veiled woman: one closed drape from crown to hem, no face, no gap in it, no disc, nothing held. Units: 1 = her standing
// height. o: k 0 on foot … 1 seated, lean, ph/walk (the hem's sway), c (robe), rim [css, dx]
const UP = [[0, .185], [.3, .16], [.55, .14], [.74, .142], [.82, .112], [.9, .09], [.965, .066], [1, 0]];
const DOWN = [[0, .3], [.09, .285], [.22, .185], [.35, .15], [.43, .115], [.51, .09], [.575, .066], [.61, 0]];
function woman(g, x, y, h, o) {
  const k = smooth(o.k || 0), s = o.walk ? Math.sin(o.ph) * o.walk : 0, P = UP.map(([a, b], i) => [mix(a, DOWN[i][0], k), mix(b, DOWN[i][1], k)]);
  const body = (dx) => {
    const L = P.map(([v, w], i) => [-w + (i < 2 ? s * .02 : 0) + dx, -v]), Q = P.map(([v, w], i) => [w + (i < 2 ? s * .02 : 0) + dx, -v]).reverse(), A = [...L, ...Q.slice(1)];
    g.beginPath(); g.moveTo(A[0][0], A[0][1]);
    for (let i = 1; i < A.length - 1; i++) g.quadraticCurveTo(A[i][0], A[i][1], (A[i][0] + A[i + 1][0]) / 2, (A[i][1] + A[i + 1][1]) / 2);
    const e = A[A.length - 1]; g.lineTo(e[0], e[1]); g.quadraticCurveTo(dx, .03, A[0][0], A[0][1]); g.closePath();
  };
  g.save(); g.fillStyle = 'rgba(6,4,14,.38)'; g.beginPath(); g.ellipse(x + .02 * h, y + .004, h * mix(.24, .34, k), h * .035, 0, 0, TAU); g.fill();
  g.translate(x, y - Math.abs(s) * .01 * h); g.scale(h, h); g.transform(1, 0, -(o.lean || 0), 1, 0, 0);
  if (o.rim) { g.save(); g.translate(0, -.007); g.fillStyle = o.rim[0]; body(o.rim[1]); g.fill(); g.restore(); }
  const c = o.c; g.fillStyle = lin(g, -mix(1, .6, k), 0, rgb(mixc(c, [255, 235, 245], .13)), rgb(c), rgb(mixc(c, [8, 6, 18], .35))); body(0); g.fill();
  const H = mix(1, .61, k), w = mix(.1, .2, k); g.lineCap = 'round'; g.strokeStyle = 'rgba(8,6,18,.32)'; g.lineWidth = .011; // the folds
  g.beginPath(); for (const u of [-1, -.35, .4, 1]) { g.moveTo(u * .06, -H * .86); g.bezierCurveTo(u * .1, -H * .6, u * (w * .8) + s * .01, -H * .3, u * w * 1.25 + s * .02, -.015); } g.stroke();
  g.strokeStyle = 'rgba(240,225,250,.16)'; g.lineWidth = .009; g.beginPath(); g.arc(0, -H + .088, .082, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
  g.restore();
}
// a cusped pointed arch from the floor (from scenes/wazir.js)
function arch(g, x, w, base, top, n = 5) {
  const a = w / 2, sp = Math.min(base, top + w * .72), P = [];
  for (let i = 0; i <= n * 2; i++) { const u = i / n, l = u <= 1, t = (l ? u : 2 - u) * Math.PI / 2; P.push([x + (l ? -1 : 1) * a * Math.cos(t), sp - (sp - top) * (Math.sin(t) * .84 + .16 * t / (Math.PI / 2))]); }
  g.moveTo(x - a, base); g.lineTo(x - a, sp);
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - x, dy = my - sp, l = Math.hypot(dx, dy) || 1, b = w * .075; g.quadraticCurveTo(mx + dx / l * b, my + dy / l * b, x1, y1); }
  g.lineTo(x + a, base); g.closePath();
}
const star8 = (g, x, y, r) => { for (const a of [0, Math.PI / 4]) for (let i = 0; i <= 4; i++) { const t = a + i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } };
// words cut from the captions, over a soft dark pool, kept inside the frame (px)
function label(g, W, txt, x, y, size, a, col = '243,217,143') {
  if (a <= .01) return;
  g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt); let hw = g.measureText(s).width / 2;
  if (hw * 2 > W - 24) { const k = (W - 24) / (hw * 2); g.font = `${(size * k).toFixed(1)}px ${FONT.naskh}`; hw *= k; }
  x = Math.max(hw + 12, Math.min(W - hw - 12, x));
  g.save(); g.translate(x, y - size * .3); g.scale(hw + size * 1.6, size * 1.5);
  const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(12,9,24,${.68 * a})`); q.addColorStop(.6, `rgba(12,9,24,${.44 * a})`); q.addColorStop(1, 'rgba(12,9,24,0)');
  g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  g.fillStyle = `rgba(0,0,0,${.6 * a})`; g.fillText(s, x + 1, y + 1.5); g.fillStyle = `rgba(${col},${a})`; g.fillText(s, x, y);
}
const F = { mixc, rgb, glow, woman, arch, label };

// ----- the house, in units of a standing figure; y 0 = the foot of the wall; painted twice: night, day -----
const RX = 1.75, AW = 1.36, AT = -1.62, EDGE = .86, ROOF = -2.18; // both rooms' centres (±), the arches, the gap between, the roof
const LAMP = [-.965, -1.1]; // the lamp on the pier beside the inner room: outside it, never behind the curtain
const C = [
  { wall: ['#1d1836', '#2b2246', '#352848'], line: 'rgba(170,150,215,.2)', gilt: 'rgba(206,160,112,.42)', floor: ['#2c2344', '#181229', '#080611'], inn: ['#1a1026', '#4a2f3e'], maj: ['#1b1128', '#573646'], fl: ['#4a3040', '#5f3f48'], win: ['#0c0c26', '#26235a'], low: ['#241c3c', '#1a1430'] },
  { wall: ['#8d7ba0', '#b59cac', '#cbb0ac'], line: 'rgba(90,64,104,.24)', gilt: 'rgba(150,104,52,.75)', floor: ['#c4aaa8', '#8f7890', '#4c3f5c'], inn: ['#55435f', '#96798a'], maj: ['#5a4260', '#a07f88'], fl: ['#8e6f78', '#a98a86'], win: ['#8fa6d2', '#f0dccf'], low: ['#a08aa4', '#8a748f'] },
];
function paintHouse(m, day) {
  const { XL, XR, YT, YB, q } = m, cv = document.createElement('canvas'); cv.width = Math.ceil((XR - XL) * q); cv.height = Math.ceil((YB - YT) * q);
  const g = cv.getContext('2d'), c = C[day], R = rng(424); g.scale(q, q); g.translate(-XL, -YT); g.lineCap = g.lineJoin = 'round'; const px = 1 / q;
  // the court: tiles in perspective
  g.fillStyle = lin(g, 0, YB, ...c.floor); g.fillRect(XL, 0, XR - XL, YB);
  g.strokeStyle = c.line; g.lineWidth = px * 1.4; g.beginPath(); for (let i = -40; i <= 60; i++) { g.moveTo(i * .3, 0); g.lineTo(i * .3 * 2.8, YB); } for (let y = .05, k = .05; y < YB; y += k *= 1.33) { g.moveTo(XL, y); g.lineTo(XR, y); } g.stroke();
  // the low wall between the two rooms; over it, the sky
  g.fillStyle = lin(g, -.62, 0, ...c.low); g.fillRect(-EDGE, -.62, EDGE * 2, .625); g.fillStyle = c.gilt; g.fillRect(-EDGE, -.64, EDGE * 2, .028);
  g.strokeStyle = c.gilt; g.lineWidth = .008; g.globalAlpha = .7; g.beginPath(); for (let x = -.72; x < .8; x += .24) star8(g, x, -.32, .085); g.stroke(); g.globalAlpha = 1;
  for (const sd of [-1, 1]) {
    const x0 = sd < 0 ? XL : EDGE, w = sd < 0 ? -EDGE - XL : XR - EDGE;
    g.save(); g.beginPath(); g.rect(x0, YT, w, -YT + .01); g.clip();
    g.fillStyle = lin(g, ROOF, 0, ...c.wall); g.fillRect(x0, ROOF, w, -ROOF); // the front, its stepped parapet, its courses
    for (let x = sd * (EDGE + .1); Math.abs(x) < 20 && x > XL - 1 && x < XR + 1; x += sd * .27) { g.fillRect(x - .08, ROOF - .1, .16, .12); g.fillRect(x - .045, ROOF - .16, .09, .08); }
    g.strokeStyle = c.line; g.globalAlpha = .5; g.lineWidth = px; g.beginPath(); for (let y = -1.7, j = 0; y < 0; y += .1, j++) { g.moveTo(x0, y); g.lineTo(x0 + w, y); for (let x = Math.floor(x0 / .26) * .26 + (j % 2) * .13; x < x0 + w; x += .26) { g.moveTo(x, y); g.lineTo(x, y + .1); } } g.stroke(); g.globalAlpha = 1;
    for (let i = 0; i < 90; i++) { g.fillStyle = R() > .5 ? `rgba(12,8,28,${day ? .016 : .05})` : 'rgba(255,230,240,.025)'; g.beginPath(); g.ellipse(x0 + R() * w, ROOF * R(), .1 + R() * .4, .04 + R() * .14, 0, 0, TAU); g.fill(); }
    g.fillStyle = 'rgba(10,6,22,.28)'; g.fillRect(x0, -2.04, w, .26); g.fillStyle = c.gilt; g.fillRect(x0, -2.05, w, .014); g.fillRect(x0, -1.785, w, .014);
    g.strokeStyle = c.gilt; g.lineWidth = .008; g.beginPath(); for (let x = sd * (EDGE + .12); x > XL && x < XR; x += sd * .23) { star8(g, x, -1.91, .083); g.moveTo(x + .03, -1.91); g.arc(x, -1.91, .03, 0, TAU); } g.stroke();
    g.fillStyle = 'rgba(8,5,18,.22)'; g.fillRect(x0, -.05, w, .05);
    for (let x = sd * (RX + 1.72); x > XL - 1 && x < XR + 1; x += sd * 1.72) { g.beginPath(); arch(g, x, AW * .84, .01, AT + .16); g.fillStyle = 'rgba(12,8,28,.3)'; g.fill(); g.strokeStyle = c.gilt; g.lineWidth = .012; g.stroke(); } // blind arches along the front
    // the room itself: its back wall, its floor
    const x = sd * RX; g.beginPath(); arch(g, x, AW * 1.09, .01, AT - .05); g.strokeStyle = c.gilt; g.lineWidth = .016; g.stroke();
    g.beginPath(); arch(g, x, AW, .01, AT); g.clip();
    g.fillStyle = lin(g, AT, -.26, ...(sd < 0 ? c.inn : c.maj)); g.fillRect(x - 1, AT - .1, 2, 2); g.fillStyle = lin(g, -.26, 0, ...c.fl); g.fillRect(x - 1, -.26, 2, .3);
    if (sd < 0) { // the inner room: a window, a niche, a reed mat; nothing else
      g.beginPath(); arch(g, x - .27, .34, -.68, -1.25, 3); g.fillStyle = lin(g, -1.25, -.68, ...c.win); g.fill(); g.strokeStyle = day ? '#5d4560' : '#1a1026'; g.lineWidth = .014; g.save(); g.clip(); g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(x - .44 + i * .085, -1.3); g.lineTo(x - .44 + i * .085, -.6); } for (const v of [-.82, -.96, -1.1]) { g.moveTo(x - .5, v); g.lineTo(x, v); } g.stroke(); g.restore(); g.beginPath(); arch(g, x - .27, .36, -.67, -1.27, 3); g.strokeStyle = c.gilt; g.stroke();
      g.beginPath(); arch(g, x + .33, .2, -.72, -1.06, 3); g.fillStyle = 'rgba(14,8,24,.55)'; g.fill(); g.stroke();
      g.fillStyle = day ? '#c4a27e' : '#6b4c44'; g.beginPath(); g.moveTo(x - .62, -.22); g.lineTo(x + .62, -.22); g.lineTo(x + .74, .02); g.lineTo(x - .74, .02); g.fill();
      g.strokeStyle = 'rgba(40,20,30,.22)'; g.lineWidth = px; g.beginPath(); for (let i = -9; i < 10; i++) { g.moveTo(x + i * .066, -.22); g.lineTo(x + i * .08, .02); } g.stroke();
    } else { // the sitting room: carved stars, bolsters, a rug
      g.strokeStyle = c.gilt; g.globalAlpha = .4; g.lineWidth = .006; g.beginPath(); for (let j = 0, y = -.5; y > AT; y -= .18, j++) for (let u = x - .9 + (j % 2) * .1; u < x + .9; u += .2) star8(g, u, y, .068); g.stroke(); g.globalAlpha = 1;
      for (let i = 0; i < 3; i++) { g.fillStyle = [day ? '#7a4a68' : '#4a2a44', day ? '#4f5a86' : '#2e3156'][i % 2]; g.beginPath(); g.roundRect(x - .67 + i * .45, -.42, .43, .19, .06); g.fill(); }
      g.fillStyle = day ? '#8a3f50' : '#4e2438'; g.beginPath(); g.moveTo(x - .56, -.2); g.lineTo(x + .56, -.2); g.lineTo(x + .66, .01); g.lineTo(x - .66, .01); g.fill(); g.strokeStyle = c.gilt; g.lineWidth = .01; g.beginPath(); g.moveTo(x - .5, -.17); g.lineTo(x + .5, -.17); g.lineTo(x + .58, -.02); g.lineTo(x - .58, -.02); g.closePath(); g.stroke();
    }
    g.fillStyle = lin(g, AT, AT + .7, 'rgba(6,4,14,.6)', 'rgba(6,4,14,0)'); g.fillRect(x - 1, AT - .1, 2, .8); g.restore();
  }
  return cv;
}
// a hanging across a doorway: drawn back 0 (shut) … 1 (gathered to the side sd); one even tone from edge to edge, only folds on it
function curtain(g, x, sd, back, c, hem, T) {
  const w = AW * mix(1.02, .2, back), x0 = sd < 0 ? x - AW / 2 : x + AW / 2 - w, n = 13;
  g.save(); g.beginPath(); arch(g, x, AW, .012, AT); g.clip();
  for (let i = 0; i < n; i++) {
    const a = x0 + (i / n) * w, b = w / n, sw = Math.sin(T * .7 + i * .8) * .006 * (1 - back * .7), q = g.createLinearGradient(a, 0, a + b, 0);
    q.addColorStop(0, rgb(mixc(c, [8, 5, 18], .42))); q.addColorStop(.45, rgb(mixc(c, [255, 232, 238], .1))); q.addColorStop(1, rgb(mixc(c, [8, 5, 18], .34))); g.fillStyle = q;
    g.beginPath(); g.moveTo(a - .004, AT - .1); g.lineTo(a + b + .004, AT - .1); g.lineTo(a + b + .004 + sw, -.015); g.quadraticCurveTo(a + b / 2 + sw, .012, a - .004 + sw, -.015); g.closePath(); g.fill();
  }
  g.fillStyle = hem; g.fillRect(x0, -.13, w, .02); g.fillRect(x0, -.085, w, .008); g.restore();
}
// a bed on the floor: a pillow, a flat quilt; full = someone sleeps under it (a low even rise from end to end, no outline)
function bed(g, x, y, w, c, full) {
  const h = full ? .115 : .045;
  g.fillStyle = 'rgba(8,5,18,.35)'; g.beginPath(); g.ellipse(x + w / 2, y + .01, w * .55, .03, 0, 0, TAU); g.fill();
  g.fillStyle = '#7d6a7e'; g.beginPath(); g.roundRect(x - .02, y - .035, w + .04, .045, .02); g.fill(); g.fillStyle = '#a898a6'; g.beginPath(); g.roundRect(x, y - .09, .17, .07, .03); g.fill();
  g.fillStyle = lin(g, y - h, y, rgb(mixc(c, [255, 225, 200], .22)), rgb(mixc(c, [8, 5, 18], .3))); g.beginPath(); g.moveTo(x + .06, y); g.bezierCurveTo(x + .05, y - h * 1.35, x + .2, y - h * 1.15, x + w * .5, y - h); g.bezierCurveTo(x + w * .8, y - h * .95, x + w, y - h * .9, x + w, y); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(240,205,160,.3)'; g.lineWidth = .007; g.beginPath(); for (let i = 1; i < 6; i++) { const u = x + .1 + i * (w - .12) / 6; g.moveTo(u, y - .008); g.lineTo(u + .03, y - h * .82); } g.stroke();
}
function flame(g, x, y, s, a, T) {
  g.fillStyle = '#b98a4a'; g.beginPath(); g.ellipse(x, y, .06 * s, .02 * s, 0, 0, TAU); g.fill(); g.fillRect(x - .008 * s, y, .016 * s, .07 * s);
  if (a <= .01) return; const f = .1 * s * (.92 + .1 * Math.sin(T * 9) * Math.sin(T * 5.3)); g.save(); g.globalAlpha *= a;
  g.fillStyle = '#ffdf9c'; g.beginPath(); g.moveTo(x - .02 * s, y - .01); g.quadraticCurveTo(x - .026 * s, y - .04 * s, x + Math.sin(T * 5) * .004, y - .01 - f); g.quadraticCurveTo(x + .026 * s, y - .04 * s, x + .02 * s, y - .01); g.fill(); g.restore();
}
const R0 = rng(255), STARS = Array.from({ length: 150 }, () => [R0(), R0(), .5 + R0() * 1.1, R0() * TAU]);
const HAK = hexc('#3d3766'), NAR = hexc('#2f5560'); // the two women: violet, sea-green

const hx = (...c) => c.flatMap(hexc);
const SKY = [[0, hx('#241f4a', '#73558f', '#dd9c8c')], [.13, hx('#17133a', '#44346f', '#8d5f86')], [.26, hx('#070613', '#150f35', '#2c2257')], [.66, hx('#070613', '#150f35', '#2c2257')], [.71, hx('#1d1c48', '#5d4c88', '#c78f9e')], [.78, hx('#40488a', '#9a88bb', '#f1c5b0')], [.89, hx('#7393c8', '#bcc6e2', '#f7e4d1')]];
const DAY = [[0, .5], [.13, .24], [.26, 0], [.664, 0], [.72, .42], [.8, .68], [.89, 1]];
const CAM = [[0, [0, 1]], [.125, [0, 1]], [.145, [-1.55, 1.45]], [.35, [-1.55, 1.45]], [.372, [.75, 1.1]], [.476, [.75, 1.1]], [.496, [-1.25, 1.32]], [.735, [-1.25, 1.32]], [.758, [.1, 1]], [.795, [.1, 1]], [.812, [1.3, 1.25]], [.866, [1.3, 1.25]], [.884, [0, 1]], [1, [0, 1]]];
// Hakima round the edge of a curtain: [x, y, walking]
const GOIN = [[.482, [-.22, .26, 1]], [.494, [-1.6, .24, 0]], [.54, [-1.6, .24, 0]], [.544, [-1.4, .22, 1]], [.552, [-.88, .05, 1]], [.562, [-1.4, .02, 0]]];
const GOOUT = [[.757, [-1.4, .02, 1]], [.766, [-.88, .05, 1]], [.77, [-.7, .24, 1]], [.785, [.7, .24, 1]], [.789, [.88, .05, 1]], [.8, [1.42, .02, 0]]];
const DIM = [[.608, 0], [.628, 1], [.658, 1], [.705, 0]];

S.walad = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, T = reduced && t === 0 ? 1.3 : t;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#0a0814'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; g.save(); g.beginPath(); g.rect(0, oy, W, H); g.clip(); g.translate(0, oy); // a still page: one screen at the foot
    const fh = wide ? Math.min(H * .245, W * .118) : Math.min(W / 5.1, H * .13), vx = wide ? W * .31 : W * .5, gy = H * (wide ? .79 : .83), K = `${W}x${H}x${d}`;
    if (st.key !== K) {
      const m = { XL: -vx / fh - 1.9, XR: (W - vx) / fh + 1.6, YT: -2.4, YB: (H - gy) / fh + .1 }; m.q = Math.min(fh * 1.5 * Math.min(d, 1.6), 4000 / (m.XR - m.XL));
      st.m = m; st.nite = paintHouse(m, 0); st.day = paintHouse(m, 1); st.key = K;
    }
    const [cx, z0] = key(p, CAM), z = wide ? z0 : 1 + (z0 - 1) * 1.25, s = fh * z, X = (u) => vx + (u - cx) * s, Y = (v) => gy + v * s;
    const day = key(p, DAY), sky = key(p, SKY), dim = key(p, DIM), c3 = (i) => rgb(sky.slice(i * 3, i * 3 + 3)), low = sky.slice(6), night = 1 - seg(day, 0, .4), hz = Y(-.6);

    // ----- the sky, looking east: the moon of the fifteenth, stars, the first dawn, then the dawn itself -----
    g.fillStyle = lin(g, 0, hz, c3(0), c3(1), c3(2)); g.fillRect(0, 0, W, hz + 2);
    if (night > 0) for (const [a, b, r, ph] of STARS) { g.fillStyle = `rgba(236,230,252,${((.5 + .3 * Math.sin(T * 1.3 + ph)) * night).toFixed(3)})`; g.beginPath(); g.arc(a * W, b * hz * .96, r, 0, TAU); g.fill(); }
    const mk = seg(p, -.02, .36), ma = 1 - seg(p, .33, .36); // up from the horizon, southward (to the right), and out of the picture
    if (ma > 0) {
      const mx = vx + fh * mix(.18, .7, mk), my = gy - fh * mix(.98, 4.9, smooth(mk)), r = fh * .15; // far off: the camera's nearness does not move it
      glow(g, mx, my, r * 7, '236,214,220', .4 * ma); g.fillStyle = rgb([250, 238, 218], ma); g.beginPath(); g.arc(mx, my, r, 0, TAU); g.fill();
      g.fillStyle = rgb([206, 186, 186], .35 * ma); for (const [a, b, k] of [[-.3, -.2, .28], [.25, .1, .34], [-.1, .45, .2]]) { g.beginPath(); g.arc(mx + a * r, my + b * r, k * r, 0, TAU); g.fill(); }
    }
    const fs = show(p, .366, .39, .478, .51); // «كذنب السرحان»: one pale streak standing on the horizon, dark on both sides
    if (fs > 0) {
      g.save(); g.globalCompositeOperation = 'lighter'; g.translate(X(.3), hz + s * .1); g.transform(1, 0, -.09, 1, 0, 0);
      for (const [w, a] of [[.42, .15], [.24, .2], [.12, .15]]) { g.save(); g.scale(w * s, s * 1.75); const q = g.createRadialGradient(0, -.36, 0, 0, -.36, .66); q.addColorStop(0, `rgba(214,212,232,${a * fs})`); q.addColorStop(.45, `rgba(196,194,222,${a * .55 * fs})`); q.addColorStop(1, 'rgba(180,180,225,0)'); g.fillStyle = q; g.fillRect(-1, -1.1, 2, 1.5); g.restore(); }
      g.restore();
    }
    // the town beyond the wall, and a palm
    const T0 = mixc([13, 10, 28], [120, 104, 138], day);
    g.fillStyle = rgb(mixc(T0, low, .3)); g.beginPath(); g.moveTo(X(-1), hz + 9); for (const [a, b] of [[-1, .1], [-.62, .1], [-.62, .2], [-.44, .2], [-.44, .08], [-.1, .08], [-.1, .15], [.02, .15], [.02, .06], [.5, .06], [.5, .17], [.7, .17], [.7, .1], [1, .1]]) g.lineTo(X(a), hz - b * s); g.lineTo(X(1), hz + 9); g.fill();
    g.beginPath(); g.arc(X(-.53), hz - .2 * s, .075 * s, Math.PI, 0); g.fill(); g.beginPath(); g.arc(X(.6), hz - .17 * s, .07 * s, Math.PI, 0); g.fill();
    g.save(); g.translate(X(-.42), hz + 3); g.scale(s, s); g.strokeStyle = g.fillStyle = rgb(mixc(T0, [8, 6, 18], .35)); g.lineWidth = .036; g.beginPath(); g.moveTo(.03, 0); g.quadraticCurveTo(.05, -.45, 0, -.88); g.stroke();
    for (let i = 0; i < 8; i++) { const a = Math.PI * (1.03 + i * .1343) + Math.sin(T * .6 + i) * .012, x = Math.cos(a) * .4, y = Math.sin(a) * .4; g.beginPath(); g.moveTo(0, -.88); g.quadraticCurveTo(x * .6, -.93 + y * .8, x, -.75 + y * .5); g.quadraticCurveTo(x * .5, -.88 + y * .45, 0, -.88); g.fill(); }
    g.restore();

    // ----- the house and its court -----
    const units = () => { g.save(); g.translate(X(0), gy); g.scale(s, s); };
    units();
    const M = st.m, sheet = (c) => g.drawImage(c, M.XL, M.YT, M.XR - M.XL, M.YB - M.YT);
    if (day < 1) sheet(st.nite); if (day > 0) { g.globalAlpha = day; sheet(st.day); g.globalAlpha = 1; }
    // the pool keeps the sky's colour
    g.fillStyle = rgb(mixc([30, 24, 48], [150, 128, 140], day)); g.beginPath(); g.ellipse(0, .72, .78, .17, 0, 0, TAU); g.fill();
    g.save(); g.beginPath(); g.ellipse(0, .72, .71, .14, 0, 0, TAU); g.clip(); g.fillStyle = lin(g, .58, .86, c3(2), c3(1), c3(0)); g.fillRect(-1, .5, 2, .5);
    g.strokeStyle = 'rgba(240,230,250,.13)'; g.lineWidth = .008; g.beginPath(); for (let i = 0; i < 5; i++) { const y = .63 + i * .045, w = .2 + .09 * Math.sin(T * .5 + i * 2); g.moveTo(-w + i * .06, y); g.lineTo(w + i * .06, y); } g.stroke(); g.restore();

    const fl = .93 + .07 * Math.sin(T * 7) * Math.sin(T * 4.3), lit = 1 - seg(day, .4, .95), warm = '255,168,92';
    const RIM = [`rgba(255,196,134,${(.75 * lit + .1).toFixed(2)})`, .014], RIMC = [rgb(mixc([150, 146, 205], [255, 226, 214], day), .7), .013];
    const tone = (c) => mixc(mixc(c, [14, 11, 30], .3 * (1 - day)), [255, 235, 230], .1 * day), H1 = { c: tone(HAK) }, N1 = { c: tone(NAR) };
    const inBack = p < .5 ? 1 - ease.io(seg(p, .356, .372)) : ease.io(seg(p, .9, .912)), maBack = p < .75 ? 1 - ease.io(seg(p, .63, .65)) : ease.io(seg(p, .868, .88));
    const inLamp = p < .5 ? lit * (p < .28 ? 1 : mix(1, .6, seg(p, .305, .315))) : 0;

    // the sitting room: he is seated there whenever its curtain is drawn back
    glow(g, 1.38, -1.12, 1, warm, .5 * lit * fl); g.strokeStyle = '#2a1a22'; g.lineWidth = .01; g.beginPath(); g.moveTo(1.38, -1.45); g.lineTo(1.38, -1.05); g.stroke(); flame(g, 1.38, -1.05, 1, lit, T);
    if (maBack > 0) {
      g.fillStyle = 'rgba(8,5,18,.35)'; g.beginPath(); g.ellipse(1.88, -.045, .3, .035, 0, 0, TAU); g.fill();
      g.restore(); if (window.Holy) Holy.draw(g, { who: 'askari', pose: 'sit', x: X(1.88), y: Y(-.05), h: s * .98, t: T, amb: mix(.62, 1, day), glow: .4 * (1 - day) }); units();
    }

    // the inner room, up to the moment its curtain falls
    if (p < .372) {
      glow(g, -1.42, -.86, .95, warm, .55 * inLamp * fl); flame(g, -1.42, -.76, .8, inLamp, T);
      const asleep = p >= .306;
      if (p < .27) {
        const nx = mix(-1.25, -1.46, smooth(seg(p, .15, .163))) + .11 * smooth(seg(p, .197, .21));
        if (p > .145) woman(g, mix(-1.75, -1.9, smooth(seg(p, .145, .15))), -.05, .94, { ...H1, k: seg(p, .147, .155), rim: RIM });
        if (p > .168) { g.fillStyle = '#2a1a1c'; for (const u of [0, .075]) { g.beginPath(); g.ellipse(-1.6 + u, .005, .04, .016, -.2, 0, TAU); g.fill(); } } // the shoes she took off
        woman(g, nx, p > .15 ? -.02 : -.08, .92, { ...N1, k: seg(p, .153, .165), lean: -.16 * show(p, .16, .166, .175, .185), rim: [RIM[0], .013] });
      } else if (!asleep) { // the prayer, then the meal: a tray before her
        const sit = seg(p, .285, .292); woman(g, -1.86, -.04, .94, { ...H1, k: sit, rim: RIM });
        if (sit > .3) {
          g.save(); g.globalAlpha = seg(sit, .3, 1); g.fillStyle = '#8a6a3c'; g.beginPath(); g.ellipse(-1.4, -.015, .2, .045, 0, 0, TAU); g.fill(); g.fillStyle = '#c39a58'; g.beginPath(); g.ellipse(-1.4, -.025, .18, .036, 0, 0, TAU); g.fill();
          g.fillStyle = '#ead3a4'; g.beginPath(); g.ellipse(-1.46, -.035, .07, .018, 0, 0, TAU); g.fill(); g.fillStyle = '#4a2620'; for (const [u, v] of [[0, 0], [.03, -.012], [.05, .004]]) { g.beginPath(); g.ellipse(-1.34 + u, -.036 + v, .017, .011, 0, 0, TAU); g.fill(); } g.fillStyle = '#7f94a8'; g.fillRect(-1.28, -.09, .035, .055); g.restore();
        }
      } else {
        const up = p >= .32; bed(g, -2.12, -.13, .86, [74, 92, 104], true); // the sleeper: a quilt, nothing more
        bed(g, -2.36, 0, .84, [92, 70, 116], !up);
        if (up && p < .356) woman(g, -1.28, -.015, .94, { ...H1, k: 1 - seg(p, .32, .328), rim: [RIM[0], -.014] });
      }
      const dk = Math.max(show(p, .262, .27, .27, .28), show(p, .298, .306, .306, .316)); // short dips of the lamp: evening, meal, sleep
      if (dk > 0) { g.save(); g.beginPath(); arch(g, -RX, AW, .012, AT); g.clip(); g.fillStyle = `rgba(8,5,16,${dk})`; g.fillRect(-2.6, AT, 1.8, 1.7); g.restore(); }
    } else if (p > .88) flame(g, -1.42, -.76, .8, 0, T); // morning: the lamp is out, the room is bare

    // the two curtains, and Hakima where the court sees her; hide = the door whose curtain edge covers her
    const cloth = (c, k) => mixc(mixc(c, [14, 10, 28], .42 * (1 - day)), low, k), hem = `rgba(222,178,110,${mix(.45, .8, day)})`;
    const step = (a, b, x0, x1, y0, y1) => { const k = seg(p, a, b), x = mix(x0, x1, smooth(k)); return [x, mix(y0, y1, smooth(k)), Math.min(1, 6 * Math.min(k, 1 - k)), x * 9]; };
    const far = -vx / fh - .3; let at = null, hide = 0; // far: just outside the picture
    if (p < .145) at = p < .125 ? step(-.01, .06, far, -.3, .36, .3) : step(.125, .145, -.3, -1.75, .3, -.05);
    else if (p >= .356 && p < .482) at = step(.356, .376, -1.28, -.22, -.015, .26);
    else if ((p >= .482 && p < .562) || (p > .757 && p < .803)) {
      const q = key(p, p < .6 ? GOIN : GOOUT); at = [q[0], q[1], q[2], q[0] * 9];
      hide = p < .6 ? (p > .552 ? -1 : 0) : p < .766 ? -1 : p > .789 ? 1 : 0;
    }
    else if (p > .872) at = p < .915 ? step(.872, .898, far, -.86, .36, .24) : step(.917, .933, -.86, .62, .24, .24);
    curtain(g, -RX, -1, inBack, cloth([128, 58, 84], .27 * seg(p, .69, .77) * (1 - .5 * seg(p, .8, .88))), hem, T);
    curtain(g, RX, 1, maBack, cloth([52, 78, 112], .1 * day), hem, T + 3);
    if (at) { g.save(); if (hide) { g.beginPath(); g.rect(hide < 0 ? -1.09 : -9, -3, hide < 0 ? 20 : 10.09, 6); g.clip(); } woman(g, at[0], at[1], .97, { ...H1, walk: at[2], ph: at[3], rim: RIMC, k: p > .49 && p < .56 ? seg(p, .493, .5) * (1 - seg(p, .538, .545)) : 0 }); g.restore(); }
    g.restore();

    // ----- the dim, then the lamp on the pier: it burns outside the room from dusk to the dawn -----
    if (dim > 0) { g.fillStyle = `rgba(7,5,14,${(.97 * dim).toFixed(3)})`; g.fillRect(0, 0, W, H); }
    const lp = 1 - seg(day, .35, .8); units(); glow(g, LAMP[0], LAMP[1] - .05, mix(.95, .6, dim), warm, .55 * lp * fl);
    g.strokeStyle = '#7a5630'; g.lineWidth = .014; g.beginPath(); g.moveTo(LAMP[0] + .09, LAMP[1] + .12); g.quadraticCurveTo(LAMP[0], LAMP[1] + .13, LAMP[0], LAMP[1] + .05); g.stroke(); flame(g, ...LAMP, 1, lp, T); g.restore();

    // ----- the words -----
    const fz = Math.max(16, Math.min(26, s * .115)), say = (txt, u, v, k, a, b, c, e, col) => label(g, W, txt, X(u), Y(v), fz * k, reduced ? 0 : show(p, a, b, c, e), col);
    say('يا سيّدتي وسيّدة أهلي', -1.4, -.8, 1, .162, .168, .174, .178, '226,220,244');
    say('بل أنتِ سيّدتي وسيّدة أهلي', -1.82, -.8, 1, .178, .183, .194, .2);
    say('لا تعجلي يا عمّة', 1.88, -.86, 1.15, .432, .44, .468, .476);
    say('الم السجدة', -1.6, mix(-.72, -1, seg(p, .5, .535)), 1.25, .5, .508, .532, .54); say('يس', -1.6, mix(-.46, -.72, seg(p, .508, .535)), 1.25, .51, .518, .532, .54);
    // English is twice as long: each testimony in two lines, the first growing upward and the second downward, clear of the captions
    const say2 = (up, txt, u, v, k, ...z) => {
      if (!window.EN?.on) return say(txt, u, v, k, ...z);
      const w = enTr(txt).split(' '), len = (a) => a.join(' ').length, lh = fz * k * 1.35 / s; let i = 1; while (len(w.slice(0, i)) < len(w.slice(i))) i++;
      say(w.slice(0, i).join(' '), u, up ? v - lh : v, k, ...z); say(w.slice(i).join(' '), u, up ? v : v + lh, k, ...z);
    };
    const w0 = wide ? RX : 1.3; say2(1, 'أشهد أن لا إله إلّا الله وحده لا شريك له', w0, mix(-1.05, -1.3, smooth(seg(p, .815, .85))), 1.15, .815, .825, .86, .868);
    say2(0, 'وأشهد أنّ محمّداً رسول الله صلى الله عليه وآله', w0, mix(-.8, -1.04, smooth(seg(p, .827, .855))), 1.05, .827, .837, .86, .868);

    // grain, and shade at the edges
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat'); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const q = g.createRadialGradient(vx, gy - fh * .8, Math.min(W, H) * .4, vx, gy - fh * .8, Math.hypot(W, H) * .72); q.addColorStop(0, 'rgba(8,6,16,0)'); q.addColorStop(1, 'rgba(8,6,16,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    if (wide && !reduced && day > 0) { const e = g.createLinearGradient(W * .42, 0, W * .8, 0); e.addColorStop(0, 'rgba(14,11,28,0)'); e.addColorStop(1, `rgba(14,11,28,${Math.min(.8, 1.1 * day)})`); g.fillStyle = e; g.fillRect(W * .42, 0, W * .58, H); }
    g.fillStyle = lin(g, H * .85, H, 'rgba(8,6,16,0)', 'rgba(8,6,16,.55)'); g.fillRect(0, H * .85, W, H * .15);
    g.restore();
  },
};
})();
