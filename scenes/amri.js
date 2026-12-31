(() => {
// الثقة الأمين ('Uthman b. Sa'id al-'Amri, «السمّان»): al-Ghayba of al-Tusi 1:354–355, 358 and al-Kafi 1:330.
//   -.05–.315  a market lane by day: the ghee seller's stall; a man brings a purse (.03–.165), it goes into a skin (.228–.262), tied (.272–.295)
//   .315–.485  the road: he leads the mule himself, the skins ride on it; the watch post looks elsewhere
//   .485–.675  al-'Askari's house by day: Ahmad b. Ishaq has asked; al-'Amri stands with his head lowered
//   .675–.855  after 260, Ahmad b. Ishaq's house by lamp: Ahmad, al-Himyari (who asks) and al-'Amri
//   .855–.938  the mosque wall, its mihrab, and beside it the small door; two men go in
//   .938–1     the narrow dark room: one lamp, a plain covered grave; held to the end
// NEVER drawn: the twelfth Imam in any form, or a light or a lit place for him; a body or a bier; anyone seized or searched.
// al-'Askari is drawn only by Holy.draw ('askari'), and only in .485–.675. The bowing down, the weeping and the gesture are caption only.
// Invented (art): lane, stall, road, post, animals, rooms, lamps, hours, clothes, the number of men. al-'Amri wears one teal robe all through.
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

const mixA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const rad = (g, x, y, r, st) => { const q = g.createRadialGradient(x, y, 0, x, y, Math.max(.01, r)); st.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
const oval = (q, x, y, rx, ry, c, a = 0) => { q.fillStyle = c; q.beginPath(); q.ellipse(x, y, rx, ry, a, 0, TAU); q.fill(); };

// ---------- the figure kit (S.amri.F): men and the mule from askari-life rukub.js, seated men from samuri.js ----------
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1; A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]); }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]); for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.closePath();
}

const HEAD = '#1a1512';
const head = (g, y, tc) => {
  g.fillStyle = HEAD; g.fillRect(-.022, y + .015, .06, .05); g.beginPath(); g.ellipse(.014, y, .05, .06, 0, 0, TAU); g.fill(); y -= .047;
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, y, .088, .047, -.05, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, y - .034, .062, .036, -.05, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(28,22,18,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.moveTo(-.05, y + .032); g.quadraticCurveTo(.03, y, .096, y + .012); g.stroke();
};
const turban = (g, y, tc) => {
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, y, .088, .047, -.05, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, y - .034, .062, .036, -.05, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(30,18,34,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.stroke();
};
const TOP = new Path2D('M-.05 -.875 C-.11 -.86 -.152 -.835 -.158 -.77 C-.165 -.68 -.125 -.56 -.12 -.49 L.12 -.49 C.125 -.58 .165 -.68 .158 -.77 C.152 -.835 .11 -.86 .05 -.875Z');
const TOPSH = new Path2D('M-.05 -.875 C-.11 -.86 -.152 -.835 -.158 -.77 C-.165 -.68 -.125 -.56 -.12 -.49 L-.05 -.49 Q-.02 -.7 -.06 -.86Z');
function sleeve(g, sx, to, near, robe) { // folded, or out to a hand's place; the sleeve closes over the hand
  const up = to && to[1] < -.8, el = to ? [mix(sx, to[0], .5) + (up ? .05 : 0), mix(-.77, to[1], .5) + (up ? .03 : .06)] : near ? [-.1, -.64] : [.15, -.65], hd = to || (near ? [.05, -.565] : [.07, -.58]);
  g.fillStyle = robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .008; g.beginPath(); limb(g, [[sx, -.78], el, hd], [.05, .05, .036]); g.fill(); g.stroke();
}
function upper(g, o) {
  if (o.arms?.[1]) sleeve(g, .1, o.arms[1], 0, o.dark || o.robe);
  g.fillStyle = o.robe; g.fill(TOP); g.fillStyle = 'rgba(0,0,0,.2)'; g.fill(TOPSH);
  g.fillStyle = o.inner; g.beginPath(); g.moveTo(0, -.875); g.lineTo(.05, -.872); g.lineTo(.088, -.49); g.lineTo(.035, -.49); g.closePath(); g.fill();
  g.fillStyle = o.sash || '#3a2430'; g.fillRect(-.122, -.535, .244, .042);
  if (!o.arms?.[1]) sleeve(g, .118, null, 0, o.robe);
  sleeve(g, -.115 + (o.arms?.[0] ? .06 : 0), o.arms?.[0], 1, o.robe);
  g.fillStyle = HEAD; g.fillRect(-.022, -.9, .06, .05); g.beginPath(); g.ellipse(.014, -.915, .05, .06, 0, 0, TAU); g.fill(); turban(g, -.962, o.tc);
}
function man(g, x, y, h, dir, o) {
  const w = o.walk || 0, s = Math.sin(o.ph || 0) * w;
  g.save(); g.translate(x, y - Math.abs(s) * h * .008); g.scale(h * dir, h);
  g.fillStyle = '#1b1218'; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * (.055 + s * .075) + .02, -.008, .05, .017, 0, 0, TAU); g.fill(); }
  g.beginPath(); g.moveTo(-.118, -.52); g.bezierCurveTo(-.13, -.3, -.15 - w * .02, -.14, -.155 + s * .03 - w * .02, -.012); g.quadraticCurveTo(0, .014, .15 + s * .03 + w * .03, -.012); g.bezierCurveTo(.142, -.16, .13, -.32, .118, -.52); g.closePath(); g.fillStyle = o.robe; g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.118, -.5); g.bezierCurveTo(-.13, -.3, -.15, -.14, -.155 + s * .03, -.012); g.lineTo(-.06 + s * .03, 0); g.quadraticCurveTo(-.03, -.3, -.05, -.5); g.closePath(); g.fill();
  g.fillStyle = o.inner; g.beginPath(); g.moveTo(.035, -.5); g.lineTo(.085, -.5); g.lineTo(.105 + s * .03, -.01); g.lineTo(.03 + s * .03, 0); g.closePath(); g.fill();
  g.translate(0, -.5); g.rotate(o.bow || 0); g.translate(0, .5); upper(g, o); g.restore();
}
// seated cross-legged; turn -1..1 leans him to one side
function seat(g, x, y, h, turn, o) {
  g.save(); g.translate(x, y); g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 0, h * .34, h * .045, 0, 0, TAU); g.fill();
  g.transform(h, 0, -turn * .13 * h, h, 0, 0);
  const body = () => { g.beginPath(); g.moveTo(-.045, -.49); g.bezierCurveTo(-.1, -.475, -.148, -.455, -.155, -.39); g.bezierCurveTo(-.17, -.28, -.185, -.19, -.25, -.125); g.bezierCurveTo(-.32, -.07, -.31, 0, -.24, .006); g.quadraticCurveTo(0, .03, .24, .006); g.bezierCurveTo(.31, 0, .32, -.07, .25, -.125); g.bezierCurveTo(.185, -.19, .17, -.28, .155, -.39); g.bezierCurveTo(.148, -.455, .1, -.475, .045, -.49); g.closePath(); };
  if (o.rim) { g.save(); g.translate(o.rim[1], -.01); g.fillStyle = o.rim[0]; body(); g.fill(); g.translate(0, -.3); g.rotate((o.nod || 0) * .16); g.translate(0, .3); g.beginPath(); g.arc(.012, -.545, .064, 0, TAU); g.fill(); g.restore(); }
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
const KIND = { horse: { nl: .52, ear: .085, hl: .37, nw: 1, tail: 1 }, mule: { nl: .47, ear: .15, hl: .38, nw: .88, tail: .7 }, donkey: { nl: .43, ear: .21, hl: .41, nw: .86, tail: 0 } };
const BODY = (() => { const p = new Path2D(); blob(p, [[.2, -1.02], [.04, -.95], [-.12, -.93], [-.3, -1], [-.45, -.94], [-.51, -.8], [-.49, -.62], [-.36, -.52], [-.14, -.5], [.1, -.46], [.3, -.5], [.44, -.6], [.48, -.76], [.4, -.94]]); return p; })();
const coats = new Map();
function coatGrad(g, c) { // one gradient per coat, in the animal's own units
  const k = c.join(); let q = coats.get(k);
  if (!q) { q = lin(g, .1, -1.04, -.06, -.42, [[0, css(mixA(c, [255, 236, 200], .24))], [.38, css(c)], [1, css(mixA(c, [34, 20, 34], .55))]]); coats.set(k, q); }
  return q;
}
function equid(g, x, y, s, dir, o) {
  const K = KIND[o.kind], c = o.coat, dk = mixA(c, [30, 18, 30], .5), hair = css(o.hair || mixA(c, [22, 14, 20], .72)), w = o.walk || 0, ph = o.ph || 0, low = o.low || 0, toss = o.toss || 0;
  g.save(); g.translate(x, y); g.scale(s * dir, s); g.translate(0, -Math.abs(Math.sin(ph)) * .012 * w);
  const leg = (hx, hy, kn, back, a, col, paw) => {
    const sw = Math.sin(ph + a) * w * .15, lift = Math.max(0, Math.cos(ph + a)) * w * .07 + paw * .16, kx = hx + (back ? -.05 : .01) + sw * .45 + paw * .1, fx = hx + (back ? -.02 : 0) + sw - paw * .02;
    g.fillStyle = col; g.beginPath(); limb(g, [[hx, hy], [mix(hx, kx, .55), mix(hy, kn, .5)], [kx, kn - lift * .4], [fx - .004, -.09 - lift], [fx + .012, -.03 - lift]], [back ? .115 : .085, back ? .075 : .055, .04, .026, .034]); g.fill();
    g.fillStyle = '#2a1d1e'; g.beginPath(); g.moveTo(fx - .022, -.045 - lift); g.lineTo(fx + .04, -.045 - lift); g.lineTo(fx + .055, -lift); g.lineTo(fx - .03, -lift); g.fill();
  };
  const far = css(dk); leg(-.29, -.68, -.33, 1, Math.PI, far, 0); leg(.35, -.62, -.31, 0, .2, far, 0);
  g.fillStyle = hair; g.beginPath(); const sy = Math.sin((o.t || 0) * 1.7 + x) * .03 * (1 - low * .6); // the tail
  if (K.tail) limb(g, [[-.48, -.9], [-.56, -.76], [-.57 + sy, -.5], [-.54 + sy * 2, -.26 - (1 - K.tail) * .1]], [.025, .045 * K.tail + .01, .055 * K.tail, .012]); else limb(g, [[-.48, -.88], [-.54, -.7], [-.54 + sy, -.5], [-.54 + sy, -.44], [-.53 + sy * 1.5, -.34]], [.02, .014, .012, .036, .008]); g.fill();
  const coat = coatGrad(g, c); g.fillStyle = coat; g.fill(BODY);
  const near = css(mixA(c, [30, 18, 30], .16)); leg(-.38, -.7, -.33, 1, 0, near, 0); leg(.27, -.62, -.31, 0, Math.PI + .2, near, o.paw || 0);
  // the neck and the head swing on the withers
  const na = mix(-1.02, .12, low) - toss * .3, bx = .33, by = -.8, dx = Math.cos(na), dy = Math.sin(na), px = bx + dx * K.nl, py = by + dy * K.nl, mx = bx + dx * K.nl * .5 + dy * .035, my = by + dy * K.nl * .5 - dx * .035;
  g.fillStyle = hair; g.beginPath(); limb(g, [[bx - .1, by - .16], [mx + dy * .1, my - dx * .1], [px + dy * .075, py - dx * .075], [px + dx * .05 + dy * .06, py + dy * .05 - dx * .06]], o.kind === 'horse' ? [.03, .06, .055, .03] : [.012, .026, .03, .02]); g.fill();
  g.fillStyle = coat; g.beginPath(); limb(g, [[bx - .07, by + .03], [mx, my], [px, py]], [.215 * K.nw, .132 * K.nw, .088]); g.fill();
  g.save(); g.translate(px, py); g.rotate(mix(.62, 1.02, low) - toss);
  const L = K.hl; for (const [e, col] of [[0, css(dk)], [.05, css(c)]]) { g.fillStyle = col; g.save(); g.translate(-.035 + e, -.06); g.rotate(-.87 + low * .75); g.beginPath(); blob(g, [[-.028, .01], [-.032, -K.ear * .55], [0, -K.ear * 1.08], [.03, -K.ear * .5], [.026, .01]]); g.fill(); g.restore(); }
  g.fillStyle = css(c); g.beginPath(); blob(g, [[-.07, -.05], [.02, -.098], [L * .4, -.082], [L * .78, -.052], [L * 1.02, -.04], [L * 1.06, .02], [L * .95, .062], [L * .66, .05], [L * .42, .085], [.06, .11], [-.06, .07]]); g.fill();
  oval(g, L * .97, .008, .052, .05, o.kind === 'donkey' ? 'rgba(236,224,206,.8)' : 'rgba(34,20,28,.45)'); oval(g, L * .36, -.035, .014, .012, '#140c12');
  g.strokeStyle = o.kind === 'donkey' ? '#8a5a34' : '#5c2c26'; g.lineWidth = .017; g.beginPath(); g.moveTo(L * .7, -.056); g.lineTo(L * .66, .05); g.moveTo(.03, -.095); g.quadraticCurveTo(.05, .02, .04, .1); g.moveTo(L * .68, -.01); g.lineTo(.05, .02); g.stroke(); // the halter
  g.restore();
  if (o.kind === 'donkey') { g.strokeStyle = hair; g.lineWidth = .022; g.beginPath(); g.moveTo(.17, -.98); g.quadraticCurveTo(.21, -.86, .2, -.72); g.stroke(); }
  if (o.tack === 'pack') { g.fillStyle = o.cloth; g.beginPath(); blob(g, [[-.3, -.96], [-.32, -.66], [-.18, -.53], [.05, -.54], [.17, -.68], [.14, -1], [-.02, -1.1], [-.2, -1.08]]); g.fill(); g.strokeStyle = 'rgba(50,28,20,.5)'; g.lineWidth = .016; g.beginPath(); g.moveTo(-.2, -1.07); g.quadraticCurveTo(-.23, -.8, -.18, -.55); g.moveTo(.04, -1.07); g.quadraticCurveTo(.07, -.8, .04, -.55); g.stroke(); }
  if (o.tack === 'skins') { // a saddle cloth, a rope, two full ghee skins on this side and the tops of two beyond
    skin(g, -.2, -.88, .3, [104, 66, 44], 0, -.5); skin(g, .1, -.9, .28, [130, 86, 54], 0, .4); g.fillStyle = '#8a3f34'; g.beginPath(); blob(g, [[-.34, -.95], [-.36, -.62], [-.05, -.55], [.24, -.62], [.2, -.98], [-.05, -.99]]); g.fill(); g.strokeStyle = '#d9b468'; g.lineWidth = .014; g.stroke();
    skin(g, -.23, -.47, .5, [142, 88, 50], 0, .1); skin(g, .09, -.48, .47, [160, 110, 66], 0, -.12); g.strokeStyle = '#d8bd84'; g.lineWidth = .016; g.beginPath(); g.moveTo(-.44, -.72); g.quadraticCurveTo(-.06, -.6, .3, -.74); g.stroke();
  }
  g.restore();
}
function palm(q, x, y, h, air, r) {
  const c = mixA([58, 92, 74], air, .35), k = mixA([98, 72, 62], air, .35), top = y - h * .8; q.fillStyle = css(k); q.beginPath(); limb(q, [[x + h * .05, y], [x + h * .03, y - h * .45], [x, top]], [h * .024, h * .017, h * .015]); q.fill();
  for (let i = 0; i < 15; i++) {
    const an = -Math.PI * (-.08 + i * 1.16 / 14), len = h * (.32 + r() * .07), ex = x + Math.cos(an) * len, ey = top + Math.sin(an) * len * .55 + h * .1, mx = x + Math.cos(an) * len * .55, my = top - h * .02 + Math.sin(an) * len * .95;
    q.strokeStyle = css(mixA(c, [214, 214, 150], c01(Math.cos(an)) * .4 + (i % 2) * .08)); q.lineWidth = Math.max(.7, h * .008); q.beginPath(); q.moveTo(x, top); q.quadraticCurveTo(mx, my, ex, ey);
    for (let j = 2; j < 14; j++) { const u = j / 14, a = (1 - u) ** 2, b = 2 * u * (1 - u), d = u * u, X = a * x + b * mx + d * ex, Y = a * top + b * my + d * ey, l = h * .08 * Math.sin(Math.PI * (u * .8 + .15)); q.moveTo(X + Math.cos(an) * l * .5, Y + l); q.lineTo(X, Y); q.lineTo(X + Math.cos(an) * l * .8, Y - l * .3); } q.stroke();
  }
}
function plaster(q, r, x, y, w, h, m, lit = .13) { // stains, cracks, the damp at the foot
  q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip();
  for (let i = 0; i < Math.min(500, w * h / (m * m) * 1.5); i++) { const a = x + r() * w, b = y + r() * h, s = m * (.25 + r() * .8); q.fillStyle = rad(q, a, b, s, [[0, r() > .5 ? `rgba(255,240,214,${lit})` : 'rgba(104,62,72,.11)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(a - s, b - s, s * 2, s * 2); }
  for (let i = 0; i < w / m; i++) { let a = x + r() * w, b = y + r() * h * .7; q.strokeStyle = 'rgba(96,58,58,.24)'; q.lineWidth = Math.max(.5, m * .013); q.beginPath(); q.moveTo(a, b); for (let k = 0; k < 4; k++) q.lineTo(a += (r() - .5) * m * .22, b += m * (.08 + r() * .14)); q.stroke(); }
  q.fillStyle = lin(q, 0, y + h - m * .8, 0, y + h, [[0, 'rgba(92,54,62,0)'], [1, 'rgba(92,54,62,.36)']]); q.fillRect(x, y + h - m * .8, w, m * .8); q.restore();
}
// a ghee skin on its foot, h high: a whole goat skin, its leg ends tied. open 0..1: the mouth wide, or drawn shut with a cord
function skin(g, x, y, h, c, open = 0, a = 0) {
  const dk = css(mixA(c, [24, 14, 12], .35)), n = mix(.055, .17, open);
  g.save(); g.translate(x, y); g.rotate(a); g.scale(h, h);
  for (const [u, v, b] of [[-.3, -.16, 2.5], [.3, -.16, .6], [-.27, -.6, 3.7], [.27, -.6, -.5]]) oval(g, u + Math.cos(b) * .07, v + Math.sin(b) * .07, .1, .045, dk, b);
  g.fillStyle = lin(g, -.34, 0, .34, 0, [[0, css(mixA(c, [22, 12, 10], .5))], [.35, css(c)], [.62, css(mixA(c, [255, 226, 176], .32))], [1, css(mixA(c, [22, 12, 10], .3))]]);
  g.beginPath(); blob(g, [[-n, -.86], [-n * 1.05, -.8], [-.29, -.66], [-.36, -.34], [-.3, -.03], [0, .02], [.3, -.03], [.36, -.34], [.29, -.66], [n * 1.05, -.8], [n, -.86]]); g.fill();
  g.strokeStyle = 'rgba(30,14,8,.35)'; g.lineWidth = .014; g.beginPath(); g.moveTo(-.12, -.7); g.quadraticCurveTo(-.2, -.4, -.1, -.08); g.moveTo(.1, -.68); g.quadraticCurveTo(.2, -.45, .15, -.12); g.stroke();
  if (open > .02) { oval(g, 0, -.84, n * 1.05, .055 * open + .012, '#6d4527'); oval(g, 0, -.832, n * .84, .04 * open, '#e2b64f'); } // the ghee
  else { g.fillStyle = css(mixA(c, [255, 226, 176], .15)); g.beginPath(); g.moveTo(-.03, -.84); g.lineTo(-.085, -.99); g.quadraticCurveTo(0, -.95, .085, -.99); g.lineTo(.03, -.84); g.fill(); }
  if (open < .5) { g.strokeStyle = '#d8bd84'; g.lineWidth = .03; g.globalAlpha *= 1 - open * 2; g.beginPath(); g.moveTo(-n - .015, -.85); g.quadraticCurveTo(0, -.82, n + .015, -.85); g.moveTo(.03, -.84); g.quadraticCurveTo(.12, -.76, .1, -.66); g.stroke(); }
  g.restore();
}
function purse(g, x, y, s) { // red leather, its mouth tied, a clay seal on the cord
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = lin(g, -.5, 0, .5, 0, [[0, '#5e2019'], [.6, '#b0493a'], [1, '#7a2b22']]); g.beginPath(); blob(g, [[-.12, -.9], [-.45, -.5], [-.5, -.12], [0, .03], [.5, -.12], [.45, -.5], [.12, -.9]]); g.fill();
  g.beginPath(); g.moveTo(-.1, -.8); g.lineTo(-.26, -1.08); g.quadraticCurveTo(0, -.98, .26, -1.08); g.lineTo(.1, -.8); g.fill(); g.strokeStyle = '#e8c878'; g.lineWidth = .09; g.beginPath(); g.moveTo(-.17, -.8); g.lineTo(.17, -.8); g.stroke(); oval(g, .1, -.62, .1, .1, '#d9b98a'); g.restore();
}
function jar(g, x, y, h, c) { // a glazed jar with a cloth over its mouth
  const dk = [16, 14, 18]; g.save(); g.translate(x, y); g.scale(h, h);
  g.fillStyle = lin(g, -.4, 0, .4, 0, [[0, css(mixA(c, dk, .5))], [.62, css(c)], [.74, css(mixA(c, [255, 250, 230], .45))], [1, css(mixA(c, dk, .25))]]); g.beginPath(); g.moveTo(-.18, 0); g.bezierCurveTo(-.48, -.3, -.42, -.7, -.17, -.82); g.lineTo(.17, -.82); g.bezierCurveTo(.42, -.7, .48, -.3, .18, 0); g.closePath(); g.fill();
  g.fillStyle = '#d6c39b'; g.beginPath(); g.moveTo(-.24, -.76); g.quadraticCurveTo(0, -1.12, .24, -.76); g.quadraticCurveTo(0, -.7, -.24, -.76); g.fill(); g.strokeStyle = '#7d5a34'; g.lineWidth = .035; g.beginPath(); g.moveTo(-.19, -.8); g.quadraticCurveTo(0, -.75, .19, -.8); g.stroke(); g.restore();
}
const AMRI = { robe: '#2c5f63', dark: '#1d4347', inner: '#d9c9a0', tc: '#efe6d0', sash: '#1e3134' };
const AHMAD = { robe: '#4c5a8a', dark: '#353f63', inner: '#cdbb93', tc: '#e6dabd', sash: '#2a2c44' }, HIMY = { robe: '#7a4a2e', dark: '#553220', inner: '#d6c69e', tc: '#d9c08a', sash: '#3a2418' };
const FOLK = [{ robe: '#8a4238', inner: '#dcc79c', tc: '#ece0c4', sash: '#3a2430' }, { robe: '#5d6a43', inner: '#cbb88c', tc: '#d8c7a4', sash: '#33301f' }, { robe: '#6b4f7c', inner: '#d6c6a4', tc: '#e4dccf', sash: '#35273f' }, { robe: '#a37a3c', inner: '#e6d8b4', tc: '#c9b48a', sash: '#4a3020' }, { robe: '#46627a', inner: '#d2c09a', tc: '#eee4cc', sash: '#26323f' }];
const HIDE = [[142, 88, 50], [112, 70, 46], [160, 110, 66], [92, 62, 46]], GLAZE = [[62, 128, 122], [176, 122, 58], [48, 92, 128], [122, 140, 78]];
const F = { blob, limb, man, seat, equid, skin, purse, jar, palm };
const R0 = rng(516), MOTES = many(26, () => [R0(), R0(), R0() * TAU, .5 + R0()]), CLOUDS = many(9, () => [R0(), .08 + R0() * .6, .14 + R0() * .2, .012 + R0() * .014]);
function daySky(g, W, h, p, stops) {
  g.fillStyle = lin(g, 0, 0, 0, h, stops); g.fillRect(0, 0, W, h + 2);
  for (const [a, b, l, k] of CLOUDS) { const rx = l * W; g.save(); g.translate(((a + p * .3) % 1.2 - .1) * W, b * h); g.scale(1, k * h * 3.4 / rx); g.fillStyle = rad(g, 0, 0, rx, [[0, 'rgba(255,252,242,.75)'], [1, 'rgba(255,252,242,0)']]); g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); }
}

// ---------- the market lane. X, Y in men's heights from the vanishing point's foot; k = 1 at the shop front (after samuri.js) ----------
const CX = .7, LX = -1.05, KF = .2, LTOP = 2.3, S0 = .92, S1 = 2.52, SHOP = 1.5, PLAT = .3;
const laneCam = (W, H, wide) => { const m = wide ? Math.min(H * .3, W * .19) : Math.min(W * .31, H * .16), fy = H * (wide ? .8 : .86), vx = W * (wide ? .1 : .115), vy = fy - .95 * m; return { W, H, m, fy, wide, P: (X, Y, k = 1) => [vx + X * m * k, vy + (.95 - Y) * m * k] }; };
const AWN = [['#a5453a', '#ecdab4'], ['#33677c', '#e8dabb'], ['#b7852f', '#efe0b9'], ['#5b7a4a', '#e9dcb8']];
function paintLane(C, q) {
  const { W, H, m, fy, P } = C, [cv, g] = sheet(W, H, q), R = rng(354), air = [226, 214, 200], hz = P(0, 1.35, KF)[1], line = 'rgba(96,58,30,.24)', hi = 'rgba(255,240,206,.62)';
  // far roofs, a plain minaret, palms
  palm(g, P(-.7, 0, .3)[0], hz + m * .1, m * .62, air, R); palm(g, P(.5, 0, .3)[0], hz + m * .1, m * .5, air, R);
  const mx = P(1.35, 0, KF)[0]; g.fillStyle = lin(g, mx - m * .05, 0, mx + m * .05, 0, [[0, '#b39a88'], [1, '#dcc4a4']]); g.fillRect(mx - m * .045, hz - m * .66, m * .09, m * .8); g.fillRect(mx - m * .07, hz - m * .52, m * .14, m * .03); oval(g, mx, hz - m * .66, m * .05, m * .075, '#c9b096');
  for (let i = 0, x = -m * .2; x < P(CX, 0)[0] + m * .3; i++) { const w = m * (.16 + R() * .2), h = m * (.1 + R() * .2); g.fillStyle = i % 2 ? '#c9ae92' : '#d9bf9c'; g.fillRect(x, hz - h, w, h + m * .4); g.fillStyle = 'rgba(110,74,60,.5)'; g.fillRect(x + w * .35, hz - h * .6, w * .14, h * .22); x += w * .85; }
  // the lane's end: a covered passage, daylight beyond it
  const e = (X, Y) => P(X, Y, KF); poly(g, [e(LX - .3, 1.75), e(CX + .3, 1.75), e(CX + .3, 0), e(LX - .3, 0)], '#cfae86');
  const [ax, ay] = e((LX + CX) / 2, 0); g.fillStyle = '#6d4c38'; g.beginPath(); arch(g, ax, m * KF * .5, ay, ay - m * KF * .8, ay - m * KF * 1.25); g.fill(); g.fillStyle = '#f2d9ab'; g.beginPath(); arch(g, ax, m * KF * .28, ay, ay - m * KF * .6, ay - m * KF * .9); g.fill();
  // beaten earth
  g.fillStyle = lin(g, 0, ay, 0, H, [[0, '#dcbb8d'], [.35, '#c29a6c'], [1, '#7a5638']]); g.fillRect(0, ay, W, H - ay);
  for (let i = 0; i < 1100; i++) { const k = KF + R() ** 1.4 * 2.2, [x, y] = P(mix(LX, W / m / k, R()), 0, k); if (x > W || y > H) continue; const s = m * k * (.006 + R() * .016); oval(g, x + s * .5, y + s * .3, s * 1.7, s * .5, 'rgba(70,40,24,.2)'); oval(g, x, y, s * 1.6, s * .5, R() > .4 ? 'rgba(255,236,196,.32)' : 'rgba(120,80,50,.3)'); }
  // the side walls, their shops and awnings going away from us
  const side = (X, kn, top, base) => {
    poly(g, [P(X, top, KF), P(X, top, kn), P(X, 0, kn), P(X, 0, KF)], base); g.save(); g.clip(); g.strokeStyle = line; g.lineWidth = 1; g.beginPath(); for (let y = .06; y < top; y += .085) { g.moveTo(...P(X, y, KF)); g.lineTo(...P(X, y, kn)); } g.stroke();
    for (let i = 0; i < 60; i++) { const k = mix(KF, kn, R()), [x, y] = P(X, R() * top, k); oval(g, x, y, m * k * (.03 + R() * .1), m * k * (.05 + R() * .2), R() > .5 ? 'rgba(90,50,30,.08)' : 'rgba(255,236,200,.12)'); }
    g.restore(); g.strokeStyle = hi; g.lineWidth = Math.max(1, m * .01); g.beginPath(); g.moveTo(...P(X, top, KF)); g.lineTo(...P(X, top, kn)); g.stroke();
  };
  side(CX, 1, LTOP, lin(g, ...P(CX, 0, KF), ...P(CX, 0), [[0, '#ab855f'], [1, '#84603f']])); side(LX, 3.2, 2.05, lin(g, ...P(LX, 0, KF), ...P(LX, 0, 1.6), [[0, '#dcb98c'], [1, '#b98f62']]));
  const stall = (X, k0, k1, out, col) => {
    poly(g, [P(X, 1.12, k0), P(X, 1.12, k1), P(X, 0, k1), P(X, 0, k0)], '#3f2a20'); const o = X + out * .25;
    for (let j = 0; j < 7; j++) { const k = mix(k0, k1, (j + .5) / 7), [x, y] = P(X, .28, k); jar(g, x, y, m * k * (.16 + R() * .08), GLAZE[j % 4]); }
    poly(g, [P(X, .28, k0), P(X, .28, k1), P(o, .24, k1), P(o, .24, k0)], '#a97a48'); poly(g, [P(o, .24, k0), P(o, .24, k1), P(o, 0, k1), P(o, 0, k0)], '#7c5532');
    for (let j = 0; j < 5; j++) { const k = mix(k0, k1, (j + .5) / 5), [x, y] = P(X + out * .13, .26, k); oval(g, x, y - m * k * .03, m * k * .07, m * k * .05, ['#c7762e', '#8d9a3a', '#b23a2c', '#d8b04a'][j % 4]); }
    for (let j = 0; j < 5; j++) { const a = mix(k0, k1, j / 5), b = mix(k0, k1, (j + 1) / 5); poly(g, [P(X, 1.38, a), P(X, 1.38, b), P(X + out * .5, 1.12, b), P(X + out * .5, 1.12, a)], col[j % 2]); }
  };
  stall(LX, .27, .36, 1, AWN[1]); stall(CX, .3, .42, -1, AWN[2]); stall(LX, .44, .62, 1, AWN[0]); stall(CX, .52, .74, -1, AWN[3]); stall(LX, .8, 1.15, 1, AWN[2]);
  // cloths stretched over the lane
  for (const [k, c] of [[.34, '#c98a4a'], [.5, '#a9564a'], [.76, '#d9b877']]) { const a = P(LX, 1.98, k), b = P(CX, 2.02, k), l = P(LX, 1.96, k * 1.2), d = P(CX, 2, k * 1.2), s = m * k * .16; g.globalAlpha = .92; g.fillStyle = c; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + s * 2, ...b); g.lineTo(...d); g.quadraticCurveTo((l[0] + d[0]) / 2, l[1] + s * 2.2, ...l); g.closePath(); g.fill(); g.globalAlpha = 1; }
  // ----- the shop front -----
  const [x0, y0] = P(CX, LTOP), X = (v) => P(v, 0)[0], Y = (v) => fy - v * m; g.fillStyle = lin(g, 0, y0, 0, fy, [[0, '#e9c696'], [1, '#c39869']]); g.fillRect(x0, y0, W - x0, fy - y0); plaster(g, R, x0, y0, W - x0, fy - y0, m * .5, .16);
  g.save(); g.beginPath(); g.rect(x0, y0, W - x0, fy - y0); g.clip(); g.strokeStyle = line; g.lineWidth = 1; g.beginPath(); for (let y = fy, i = 0; y > y0; y -= m * .062, i++) { g.moveTo(x0, y); g.lineTo(W, y); for (let x = x0 + (i % 2) * m * .07; x < W; x += m * .14) if (R() > .35) { g.moveTo(x, y); g.lineTo(x, y - m * .062); } } g.stroke(); g.restore();
  g.fillStyle = '#edcc9e'; for (let x = x0; x < W; x += m * .12) g.fillRect(x, y0 - m * .1, m * .075, m * .11); g.fillRect(x0, y0 - m * .13, W - x0, m * .035); g.fillStyle = 'rgba(90,50,30,.28)'; g.fillRect(x0, y0 + m * .02, W - x0, m * .03);
  for (let x = x0 + m * .15; x < W; x += m * .27) { g.fillStyle = '#6a4629'; g.fillRect(x, y0 + m * .06, m * .06, m * .06); g.fillStyle = 'rgba(80,44,26,.24)'; g.fillRect(x + m * .01, y0 + m * .12, m * .06, m * .12); }
  g.fillStyle = hi; g.fillRect(x0, y0, Math.max(1, m * .012), fy - y0);
  // inside: a back wall in shade, two shelves of jars, skins on hooks
  const a = X(S0), b = X(S1), w = b - a, t = Y(SHOP); g.fillStyle = '#8f6238'; g.fillRect(a - m * .06, t - m * .07, w + m * .12, fy - t + m * .07); g.fillStyle = lin(g, 0, t, 0, fy, [[0, '#22150f'], [.55, '#55382a'], [1, '#6e4a33']]); g.fillRect(a, t, w, fy - t);
  g.save(); g.beginPath(); g.rect(a, t, w, fy - t); g.clip(); g.fillStyle = lin(g, a, 0, a + m * .3, 0, [[0, 'rgba(14,8,6,.65)'], [1, 'rgba(14,8,6,0)']]); g.fillRect(a, t, m * .3, fy - t);
  for (const [v, h, n] of [[.98, .2, 9], [.68, .23, 8]]) { for (let i = 0; i < n; i++) jar(g, a + w * (i + .6) / n, Y(v), m * h * (.84 + R() * .25), mixA(GLAZE[(i * 3 + n) % 4], [40, 26, 20], .34)); g.fillStyle = '#7b5433'; g.fillRect(a, Y(v), w, m * .035); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(a, Y(v) + m * .035, w, m * .04); }
  g.fillStyle = '#5c3b24'; g.fillRect(a, t + m * .05, w, m * .05);
  for (const [v, h, c] of [[1.08, .4, 0], [1.33, .33, 2], [2.16, .36, 1], [2.38, .42, 0]]) { g.strokeStyle = '#c9ab72'; g.lineWidth = Math.max(1, m * .009); g.beginPath(); g.moveTo(X(v), t + m * .08); g.lineTo(X(v), t + m * .17); g.stroke(); skin(g, X(v), t + m * (.15 + h), m * h, HIDE[c]); }
  g.restore();
  // the platform he sits on, a mat, jars and skins before it
  const pa = X(1.42); poly(g, [[pa, Y(PLAT)], [b, Y(PLAT)], [b + m * .03, Y(PLAT - .09)], [pa - m * .05, Y(PLAT - .09)]], '#c9965e'); g.fillStyle = lin(g, 0, Y(PLAT - .09), 0, fy + m * .04, [[0, '#8f6238'], [1, '#5d3d24']]); g.fillRect(pa - m * .05, Y(PLAT - .09), b - pa + m * .08, m * (PLAT - .05));
  g.strokeStyle = 'rgba(40,22,12,.45)'; g.lineWidth = Math.max(1, m * .008); g.beginPath(); for (let x = pa + m * .1; x < b; x += m * .17) { g.moveTo(x, Y(PLAT - .1)); g.lineTo(x, fy + m * .03); } g.stroke(); poly(g, [[X(1.55), Y(PLAT - .015)], [X(2.3), Y(PLAT - .015)], [X(2.34), Y(PLAT - .075)], [X(1.51), Y(PLAT - .075)]], '#7d3630');
  for (const [v, h, c, d] of [[2.62, .42, 1, .07], [2.86, .34, 0, .04], [3.06, .4, 3, .08]]) { oval(g, X(v), fy + m * d, m * h * .5, m * .03, 'rgba(50,26,14,.35)'); jar(g, X(v), fy + m * d, m * h, GLAZE[c]); }
  skin(g, X(2.32), fy + m * .1, m * .36, HIDE[1]); skin(g, X(2.08), fy + m * .13, m * .32, HIDE[2]);
  // the awning
  const N = 13, A0 = X(S0 - .12), A1 = X(S1 + .14), o = (z) => A0 + (z - A0) * 1.05 - m * .06; for (let i = 0; i < N; i++) { const u = mix(A0, A1, i / N), v = mix(A0, A1, (i + 1) / N); poly(g, [[u, Y(1.86)], [v, Y(1.86)], [o(v), Y(1.5)], [o(u), Y(1.5)]], AWN[0][i % 2]); g.beginPath(); g.moveTo(o(u), Y(1.5)); g.quadraticCurveTo((o(u) + o(v)) / 2, Y(1.38), o(v), Y(1.5)); g.fill(); }
  poly(g, [[A0, Y(1.86)], [A1, Y(1.86)], [o(A1), Y(1.5)], [o(A0), Y(1.5)]], lin(g, 0, Y(1.86), 0, Y(1.5), [[0, 'rgba(60,26,18,.34)'], [.4, 'rgba(255,230,180,.12)'], [1, 'rgba(60,26,18,.14)']]));
  // sunlight in long bars down the lane
  g.save(); g.globalCompositeOperation = 'lighter'; for (const [v, w1, al] of [[-.5, .3, .16], [.35, .22, .13]]) poly(g, [P(v, 0, .3), P(v + w1, 0, .3), P(v + w1 * 2.4 - .3, 0, 2), P(v - .5, 0, 2)], `rgba(255,214,140,${al})`); g.restore();
  grain(g, W, H, .05); return cv;
}
const PASS = [[-.55, .46, 3.1, .5, 1, 1], [.2, .42, 2.6, 1.3, 3, -1], [-.1, .5, 3.6, .1, 4, 1], [-.75, .48, 2.3, .9, 2, -1]]; // passers-by: X, nearest k, pace, start, clothes, direction
function lane(g, p, T, st) {
  const { W, H, m, fy, P, wide } = st.C, near = smooth(seg(p, .185, .23)), z = 1 + .75 * near, [fx, fz] = P(1.62, .42);
  g.save(); g.translate(mix(fx, W * (wide ? .34 : .5), near), mix(fz, H * (wide ? .6 : .74), near)); g.scale(z, z); g.translate(-fx, -fz); // in to the skin
  daySky(g, W, P(0, 1.2, KF)[1], p, [[0, '#6fa6c8'], [.6, '#bcd6d6'], [1, '#f4e4c2']]); g.drawImage(st.lane, 0, 0, W, H);
  PASS.map(([X, k1, v, s, c, d]) => { const f = ((p + .1) * v + s) % 1; return { X, c, d, f, k: mix(.24, k1, d > 0 ? f : 1 - f) }; }).sort((a, b) => a.k - b.k).forEach(({ X, c, d, f, k }) => { const [x, y] = P(X, 0, k); g.save(); g.globalAlpha = seg(f, 0, .03) * (1 - seg(f, .97, 1)); oval(g, x + m * k * .15, y, m * k * .3, m * k * .04, 'rgba(70,36,22,.28)'); man(g, x, y, m * k, d, { ...FOLK[c], walk: 1, ph: f * 60 }); g.restore(); });
  // al-'Amri on his platform; the skin that stands open; the purse on its way into it
  const sx = P(1.93, 0)[0], sy = fy - m * (PLAT - .05), give = smooth(seg(p, .135, .165)), put = seg(p, .228, .262), tie = smooth(seg(p, .272, .295));
  seat(g, sx, sy, m, -.25, { ...AMRI, rim: ['rgba(255,228,170,.5)', .012], nod: -.55 * give });
  const bx = P(1.62, 0)[0], by = fy + m * .14, bh = m * .5, lap = [sx - m * .1, sy - m * .17], my = by - bh * .84, over = [bx + m * .02, my - m * .16], ps = m * .15;
  oval(g, bx + m * .05, by, m * .24, m * .035, 'rgba(50,24,14,.4)'); skin(g, bx, by, bh, HIDE[0], 1 - tie);
  const sleeveTo = (hx, hy) => { g.fillStyle = AMRI.robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = m * .008; g.beginPath(); limb(g, [[sx - m * .1, sy - m * .41], [mix(sx - m * .1, hx, .5) - m * .02, mix(sy - m * .41, hy, .5) + m * .09], [hx, hy]], [m * .045, m * .046, m * .034]); g.fill(); g.stroke(); };
  if (put > 0 && put < 1) { // his sleeve holds it over the mouth; it sinks behind the rim and the sleeve goes back
    const up = ease.out(seg(put, 0, .5)), down = seg(put, .5, 1), x = mix(lap[0], over[0], up), y = mix(lap[1], over[1], up) + seg(down, 0, .8) * m * .34, back = smooth(seg(down, .55, 1)), hx = mix(x, lap[0], back) + m * .02, hy = mix(Math.min(y - ps * .85, my - m * .03), lap[1], back);
    g.save(); g.beginPath(); g.rect(-W, -H, W * 3, H + my + bh * .035); g.clip(); purse(g, x, y, ps); g.restore();
    sleeveTo(hx, hy);
  }
  // the man who brings it
  const come = smooth(seg(p, .03, .11)), go = smooth(seg(p, .19, .222)), vk = mix(.62, 1.05, come), vx = mix(P(-.35, 0)[0], P(1.13, 0)[0], come) - go * m * 1.5, vy = P(0, 0, vk)[1], reach = smooth(seg(p, .118, .14));
  if (come > 0 && go < 1) { g.save(); g.globalAlpha = Math.min(seg(come, 0, .06), 1 - seg(go, .6, 1)); oval(g, vx + m * .1, vy, m * .3, m * .04, 'rgba(60,30,18,.35)'); man(g, vx, vy, m * vk, go > 0 ? -1 : 1, { ...FOLK[0], walk: come < 1 || go > 0 ? 1 : 0, ph: come * 24 + go * 14, bow: .1 * reach * (1 - go), arms: go > 0 ? null : [mix2([.24, -.64], [.05, -.565], smooth(seg(p, .165, .185)), reach), null] }); if (give < 1) { const x = mix(vx + m * vk * (.27 + .1 * reach), lap[0], give), y = mix(vy - m * vk * .58, lap[1], give) - Math.sin(give * Math.PI) * m * .05, r = smooth(seg(p, .125, .137)); purse(g, x, y, ps); if (r > 0) sleeveTo(mix(lap[0], x + ps * .3, r), mix(lap[1], y - ps * .6, r)); } g.restore(); }
  if (give >= 1 && put <= 0) purse(g, lap[0], lap[1], ps);
  if (!reduced) for (const [a, b, ph, s] of MOTES) { const k = (b + T * .008 * s) % 1; glow(g, P(-.9 + a * 1.9, 0)[0] + Math.sin(T * .3 + ph) * 5, fy - m * (.1 + k * 1.5), m * .014 * s, '255,226,160', .5 * Math.sin(k * Math.PI)); }
  g.restore();
}
const mix2 = (a, b, k, reach) => [mix(a[0] + .1 * reach, b[0], k), mix(a[1], b[1], k)];

// ---------- the road. World X in men's heights along it, z = 1 at the mule; he goes left ----------
const roadCam = (W, H, wide) => { const h = wide ? Math.min(H * .235, W * .17) : Math.min(H * .155, W * .32), gy = H * (wide ? .84 : .87), hz = gy - h * 1.62, cx = W * (wide ? .36 : .52); return { W, H, h, gy, hz, wide, cx, at: (X, z, cam) => [cx + (X - cam) * h / z, hz + (gy - hz) / z, h / z] }; };
function paintTown(w, h, q) { // a town far off: roofs, palms and the spiral minaret, pale with distance
  const [cv, g] = sheet(w, h, q), R = rng(236), air = [226, 214, 200], tx = w * .4;
  for (let i = 0; i < 7; i++) { const w0 = h * .27 * (1 - i * .13), y0 = h - h * .92 * i / 7, h1 = h * .92 / 7; poly(g, [[tx - w0, y0], [tx + w0, y0], [tx + w0 * .93, y0 - h1], [tx - w0 * .93, y0 - h1]], lin(g, tx - w0, 0, tx + w0, 0, [[0, '#b0998f'], [.6, '#d2b698'], [1, '#ecd5b0']])); g.strokeStyle = 'rgba(120,84,78,.38)'; g.lineWidth = h * .018; g.beginPath(); g.moveTo(tx - w0, y0 - h1 * .15); g.lineTo(tx + w0 * .95, y0 - h1 * .8); g.stroke(); }
  for (let i = 0; i < 9; i++) palm(g, w * (.04 + i * .115), h, h * (.32 + R() * .14), air, R);
  for (let i = 0, x = 0; x < w * .95; i++) { const a = w * (.05 + R() * .05), b = h * (.12 + R() * .14); g.fillStyle = ['#d8bd9a', '#c9ab8c', '#e2caa4'][i % 3]; g.fillRect(x, h - b, a, b); g.fillStyle = 'rgba(112,78,70,.45)'; for (let j = 0; j < 2; j++) g.fillRect(x + a * (.25 + j * .4), h - b * .65, a * .12, b * .24); x += a * .92; }
  return cv;
}
function paintPost(h, q) { // the watch post: a squat mud-brick tower, a mat roof on a pole, a bench; h = a man there, 3.1 x 2.7 men
  const w = h * 3.1, B = h * 2.7, [cv, g] = sheet(w, B, q), R = rng(77), x = h * .3, tw = h * 1.35, y = B - h * 2.15; oval(g, w * .5, B - h * .05, w * .48, h * .05, 'rgba(70,40,24,.3)');
  poly(g, [[x, y], [x + tw, y], [x + tw + h * .1, B - h * .04], [x - h * .1, B - h * .04]], lin(g, x, 0, x + tw, 0, [[0, '#e6c492'], [.55, '#cfa574'], [1, '#97704c']])); g.save(); g.clip(); plaster(g, R, x - h * .1, y, tw + h * .2, h * 2.1, h * .35, .16); g.strokeStyle = 'rgba(90,54,30,.2)'; g.lineWidth = 1; g.beginPath(); for (let v = y; v < B; v += h * .07) { g.moveTo(0, v); g.lineTo(w, v); } g.stroke(); g.restore();
  g.fillStyle = '#ddb986'; for (let i = 0; i < 6; i++) g.fillRect(x + i * tw / 5.7, y - h * .15, h * .15, h * .16); g.fillStyle = 'rgba(80,46,28,.35)'; g.fillRect(x - h * .02, y + h * .03, tw + h * .04, h * .05); for (const v of [.3, .72]) { g.fillStyle = '#4a3022'; g.fillRect(x + tw * v, y + h * .4, h * .09, h * .28); }
  g.fillStyle = '#3c261b'; g.beginPath(); arch(g, x + tw * .45, h * .24, B - h * .04, B - h * .85, B - h * 1.12); g.fill();
  poly(g, [[x + tw + h * .06, B - h * 1.24], [w - h * .12, B - h * 1.12], [w - h * .12, B - h * .05], [x + tw + h * .08, B - h * .05]], 'rgba(60,34,22,.2)'); poly(g, [[x + tw, B - h * 1.42], [w - h * .1, B - h * 1.28], [w, B - h * 1.12], [x + tw + h * .02, B - h * 1.25]], '#a98350'); g.strokeStyle = '#5f4028'; g.lineWidth = h * .035; g.beginPath(); g.moveTo(w - h * .1, B - h * 1.2); g.lineTo(w - h * .1, B - h * .03); g.stroke();
  g.fillStyle = '#b48a5a'; g.fillRect(x + tw + h * .15, B - h * .28, h * .95, h * .24); g.strokeStyle = '#5a3a26'; g.lineWidth = h * .024; g.beginPath(); g.moveTo(x + tw + h * .03, B - h * .05); g.lineTo(x + tw - h * .04, B - h * 1.6); g.stroke(); // a spear left leaning on the wall
  grain(g, w, B, .05); return cv;
}
const POST = [-7.2, 1.62], RB = rng(9), PALMS = many(17, () => ({ X: -19 + RB() * 24, z: 2.1 + RB() * 2.6, h: 1.9 + RB() * .9 })).filter((v) => v.z > 3 || v.X < -9.6 || v.X > -4.6), STONES = many(230, () => [RB(), 1 / mix(1 / 5, 1.35, RB() ** .8), .5 + RB(), RB()]);
const BAND = (hz, gy, z) => hz + (gy - hz) / z;
function road(g, p, T, st) {
  const { W, H, h, gy, hz, wide, at, cx } = st.D, k = seg(p, .318, .487), cam = mix(-.6, -13.4, k), L = [];
  daySky(g, W, hz, p, [[0, '#5f97c2'], [.55, '#a9cbd6'], [.86, '#efe0c4'], [1, '#f6e2ba']]);
  const tw = W * (wide ? .3 : .66) * mix(.75, 1.25, k), th = tw * .42; glow(g, W * (wide ? .2 : .3), hz, W * .4, '255,228,176', .3); g.save(); g.globalAlpha = .9; g.drawImage(st.town, W * (wide ? .17 : .3) - tw * .4, hz - th + 2, tw, th); g.restore(); // it grows as he nears it
  // the plain in bands: fields, the river, green along the bank, the road
  g.fillStyle = lin(g, 0, hz, 0, H, [[0, '#d3c79a'], [.1, '#b9b77e'], [.3, '#cdb282'], [.55, '#d3ae7c'], [1, '#8b6241']]); g.fillRect(0, hz, W, H - hz);
  const r0 = BAND(hz, gy, 26), r1 = BAND(hz, gy, 7.6); g.fillStyle = lin(g, 0, r0, 0, r1, [[0, '#e8ecd9'], [1, '#7fb0ba']]); g.beginPath(); for (let i = 0; i <= 12; i++) g.lineTo(W * i / 12, r0 + Math.sin(i * 1.3 + cam * .12) * h * .008); for (let i = 12; i >= 0; i--) g.lineTo(W * i / 12, r1 + Math.sin(i * .9 + 2 + cam * .15) * h * .02); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,244,.75)'; g.lineWidth = Math.max(1, h * .006); g.beginPath(); for (let i = 0; i < 46; i++) { const y = mix(r0, r1, .12 + .8 * ((i * .37) % 1)), x = ((i * .173 - cam * .02) % 1 + 1) % 1 * W, l = h * (.05 + .1 * ((i * .61) % 1)) * (.6 + .4 * Math.sin(T * 1.6 + i)); g.moveTo(x - l, y); g.lineTo(x + l, y); } g.stroke();
  g.fillStyle = 'rgba(104,132,72,.5)'; for (let i = 0; i < 6; i++) g.fillRect(0, BAND(hz, gy, 6.4 - i * .62), W, h * .018 * (1 + i * .3));
  const e0 = BAND(hz, gy, 1.36); g.fillStyle = lin(g, 0, e0, 0, H, [[0, '#e6c897'], [.4, '#d2a976'], [1, '#8a5f3e']]); g.fillRect(0, e0, W, H - e0); g.fillStyle = 'rgba(110,68,40,.2)'; g.fillRect(0, e0 - h * .02, W, h * .035);
  for (const z of [1.12, .86]) { const y = BAND(hz, gy, z); g.fillStyle = 'rgba(96,58,34,.2)'; g.beginPath(); for (let i = 0; i <= 24; i++) g.lineTo(W * i / 24, y + Math.sin(i * .8 + cam * 2) * h * .012); for (let i = 24; i >= 0; i--) g.lineTo(W * i / 24, y + h * .05 + Math.sin(i * 1.1 + cam * 2) * h * .012); g.fill(); } // ruts
  for (const [a, z, s, c] of STONES) {
    const sp = W * 1.2 * z / h, [x, y, u] = at(cam + (((a * sp - cam) % sp) + sp) % sp - sp * (cx / W + .1) / 1.2, z, cam), r = u * .022 * s; if (y > H) continue;
    if (c > .82 && z > 1.4) { g.strokeStyle = c > .91 ? '#7f8a4c' : '#a29a58'; g.lineWidth = Math.max(.8, u * .012); g.beginPath(); for (let i = -3; i < 4; i++) { g.moveTo(x, y); g.quadraticCurveTo(x + i * u * .015, y - u * .06, x + i * u * .035, y - u * .1 * s); } g.stroke(); }
    else { oval(g, x + r * .5, y + r * .3, r * 1.4, r * .5, 'rgba(80,46,28,.28)'); oval(g, x, y, r * 1.3, r * .55, c > .4 ? 'rgba(248,226,184,.75)' : 'rgba(150,108,74,.7)'); }
  }
  PALMS.forEach((o, i) => L.push([o.z, () => { const [x, y, u] = at(o.X, o.z, cam), s = u * o.h; if (x < -s || x > W + s) return; oval(g, x + s * .16, y, s * .26, s * .025, 'rgba(70,50,30,.25)'); g.drawImage(st.palms[i % 3], x - s * .5, y - s * 1.2, s, s * 1.22); }]));
  // the watch post: one man of it sits on the bench, one stands at the wall; both look away from the road
  L.push([POST[1], () => { const [x, y, u] = at(...POST, cam), c = { robe: '#8a3f34', dark: '#5f2a24', inner: '#c9a55e', tc: '#e6d8b8', sash: '#2c211c' }; if (x < -u * 3 || x > W + u * 3) return; g.drawImage(st.post, x - u * 1.5, y - u * 2.67, u * 3.1, u * 2.7); seat(g, x + u * .82, y - u * .26, u, .7, { ...c, back: 1 }); man(g, x - u * 1.32, y - u * .02, u, -1, { ...c, robe: '#6a4038' }); }]);
  // others on the road: two, going the other way, clear of the post
  for (const [X0, z, v, c, donkey] of [[-5.5, 1.24, .32, 3, 1], [-14.5, 1.2, .3, 4, 0]]) L.push([z, () => { const X = X0 + v * (-.6 - cam), [x, y, u] = at(X, z, cam), d = v > 0 ? 1 : -1; if (x < -u * 2 || x > W + u * 2) return; oval(g, x + u * .1, y, u * .3, u * .05, 'rgba(70,38,24,.28)'); if (donkey) { oval(g, x - d * u * .8, y, u * .5, u * .05, 'rgba(70,38,24,.28)'); equid(g, x - d * u * .85, y, u * .62, d, { kind: 'donkey', coat: [140, 126, 116], tack: 'pack', cloth: '#a8875a', low: .5, walk: 1, ph: X * 9, t: T }); } man(g, x, y, u, d, { ...FOLK[c], walk: 1, ph: X * 8 }); }]);
  // he leads the mule himself
  L.push([1, () => {
    const s = h * .78, x = cx + h * .28, mx = cx - h * .82; oval(g, x + h * .12, gy + h * .01, h * .8, h * .055, 'rgba(66,34,22,.34)'); equid(g, x, gy, s, -1, { kind: 'mule', coat: [124, 92, 72], tack: 'skins', low: .42 + .05 * Math.sin(cam * 5), walk: 1, ph: -cam * 7.2, t: T });
    g.strokeStyle = '#5c3a26'; g.lineWidth = Math.max(1.2, h * .012); g.beginPath(); g.moveTo(mx + h * .16, gy - h * .6); g.quadraticCurveTo(mx + h * .3, gy - h * .5, x - h * .62, gy - h * .66); g.stroke(); oval(g, mx + h * .1, gy + h * .01, h * .3, h * .04, 'rgba(66,34,22,.32)'); man(g, mx, gy, h, -1, { ...AMRI, walk: 1, ph: -cam * 6.4, arms: [[-.16, -.6], null] });
  }]);
  L.sort((a, b) => b[0] - a[0]).forEach((o) => o[1]());
  g.fillStyle = lin(g, 0, hz - h * .5, 0, hz + h * .4, [[0, 'rgba(248,226,186,0)'], [.55, 'rgba(248,226,186,.3)'], [1, 'rgba(248,226,186,0)']]); g.fillRect(0, hz - h * .5, W, h * .9); // haze on the horizon
  if (!reduced) for (const [a, b, , s] of MOTES) { const f = (b + T * .1 * s) % 1, r = h * (.05 + f * .16), x = cx + h * (.9 + a * .5 + f * .6), y = gy - h * f * .12; g.fillStyle = rad(g, x, y, r, [[0, `rgba(226,190,140,${.16 * (1 - f)})`], [1, 'rgba(226,190,140,0)']]); g.fillRect(x - r, y - r, r * 2, r * 2); }
}

// ---------- the two rooms, in men's heights from the middle of the back wall's foot ----------
const roomCam = (W, H, wide) => { const u = wide ? Math.min(H * .3, W * .185) : Math.min(W * .32, H * .165), cx = W * (wide ? .3 : .5), by = H * (wide ? .67 : .74); return { W, H, u, cx, by, wide, D: (a, b) => [cx + a * u * (1 + b * .3), by + b * u] }; };
const DAY = { wall: ['#d9c29a', '#ecd9b2', '#dcc196'], beam: ['#5b3b24', '#94673e'], dado: '#8fa08a', floor: ['#c8a274', '#a57d52', '#54391f'], rug: ['#7a2f3c', '#d8b36a', '#2d5b58', '#8f3b44'], edge: 'rgba(255,246,218,.7)', cut: 'rgba(120,78,44,.4)' };
const LAMP = { wall: ['#2c1d14', '#5d402a', '#7d5939'], beam: ['#120b08', '#4a321f'], dado: '#3c3028', floor: ['#7a5a3a', '#4a3423', '#120c08'], rug: ['#273f49', '#a87d47', '#5a231f', '#2f4a50'], edge: 'rgba(232,190,130,.38)', cut: 'rgba(20,10,6,.4)' };
const beams = (g, W, cx, u, ct, a, b) => { g.fillStyle = a; g.fillRect(0, 0, W, ct); for (let i = -9; i < 16; i += .36) { const x = cx + i * u * .7, z = cx + i * u * 1.35; poly(g, [[x, ct], [x + u * .11, ct], [z + u * .22, 0], [z, 0]], lin(g, 0, 0, 0, ct, [[0, a], [1, b]])); } g.fillStyle = 'rgba(30,14,8,.4)'; g.fillRect(0, ct, W, u * .05); };
const vignette = (g, W, H, x, y, r0, r1, c, a, mid) => { const v = g.createRadialGradient(x, y, r0, x, y, r1); v.addColorStop(0, `rgba(${c},0)`); if (mid) v.addColorStop(.5, `rgba(${c},${mid})`); v.addColorStop(1, `rgba(${c},${a})`); g.fillStyle = v; g.fillRect(0, 0, W, H); };
function paintRoom(M, q, day) {
  const { W, H, u, cx, by } = M, [cv, g] = sheet(W, H, q), R = rng(day ? 11 : 12), c = day ? DAY : LAMP, ct = by - u * 1.98, X = (a) => cx + a * u, Fl = (a, b) => [cx + a * u * (1 + b * .55), by + b * u];
  g.fillStyle = lin(g, 0, ct, 0, by, [[0, c.wall[0]], [.5, c.wall[1]], [1, c.wall[2]]]); g.fillRect(0, 0, W, by); plaster(g, R, 0, ct, W, by - ct, u * .5, day ? .16 : .04); beams(g, W, cx, u, ct, ...c.beam);
  // a frieze of cut stucco: eight-point stars by day, a running vine by lamp
  const fy = ct + u * .22; g.fillStyle = c.cut; g.fillRect(0, fy - u * .1, W, u * .2); g.strokeStyle = c.edge; g.lineWidth = Math.max(1, u * .009); g.beginPath(); for (const s of [-.1, .1]) { g.moveTo(0, fy + s * u); g.lineTo(W, fy + s * u); }
  for (let a = -4; a < 12; a += .22) { const x = X(a); if (day) for (const e of [0, Math.PI / 4]) for (let k = 0; k <= 4; k++) { const v = e + k * Math.PI / 2; g[k ? 'lineTo' : 'moveTo'](x + Math.cos(v) * u * .075, fy + Math.sin(v) * u * .075); } else { g.moveTo(x - u * .11, fy); g.bezierCurveTo(x - u * .05, fy - u * .12, x + u * .05, fy + u * .12, x + u * .11, fy); } } g.stroke();
  const rec = (a, w, b, h, fill) => { const y = by - b * u; g.fillStyle = c.edge; g.beginPath(); arch(g, X(a), w * u * 1.13, y + u * .03, y - h * u * .66, y - h * u - u * .05); g.fill(); g.fillStyle = fill; g.beginPath(); arch(g, X(a), w * u, y, y - h * u * .66, y - h * u); g.fill(); return y; };
  const shelf = (a, w, b, h, n) => { // n books, or a jar of glaze -n
    let y = rec(a, w, b, h, lin(g, X(a - w), 0, X(a + w), 0, day ? [[0, '#8d6a44'], [1, '#c39c6a']] : [[0, '#24150e'], [1, '#4d3320']])); if (n < 0) return jar(g, X(a), y, u * h * .62, mixA(GLAZE[-n], [30, 20, 16], day ? .05 : .4));
    for (let i = 0; i < n; i++) { const bw = w * u * (1 + R() * .5), bh = u * (.045 + R() * .02); y -= bh; g.fillStyle = ['#6c342b', '#33525f', '#7a5f38', '#474357'][(i + n) % 4]; g.fillRect(X(a) - bw / 2, y, bw, bh * .92); g.fillStyle = '#d8c8a0'; g.fillRect(X(a) + bw / 2 - u * .02, y + bh * .15, u * .018, bh * .6); }
  };
  if (day) { // two windows on a garden, their low lattice, and shelves between
    for (const a of [-1.12, .98]) {
      rec(a, .36, .42, 1.02, lin(g, 0, by - u * 1.4, 0, by - u * .42, [[0, '#8fbfd4'], [.62, '#dfe9d4'], [.64, '#8fa564'], [1, '#6d8748']])); g.save(); g.beginPath(); arch(g, X(a), .36 * u, by - .42 * u, by - (.42 + 1.02 * .66) * u, by - 1.44 * u); g.clip();
      palm(g, X(a - .12), by - u * .62, u * .62, [200, 214, 200], R); palm(g, X(a + .2), by - u * .66, u * .46, [214, 220, 206], R); g.strokeStyle = '#7b5230'; g.lineWidth = u * .016; g.beginPath(); for (let i = -9; i < 10; i++) { const x = X(a) + i * u * .11; g.moveTo(x - u * .3, by - u * .42); g.lineTo(x, by - u * .72); g.moveTo(x + u * .3, by - u * .42); g.lineTo(x, by - u * .72); } g.moveTo(X(a) - u, by - u * .72); g.lineTo(X(a) + u, by - u * .72); g.stroke(); g.restore(); g.fillStyle = '#e9d3a6'; g.fillRect(X(a) - u * .46, by - u * .42, u * .92, u * .05);
    }
    shelf(-.28, .2, .72, .6, 5); shelf(.22, .2, .72, .6, -1); for (let a = 1.75, i = 0; X(a) < W + u; a += .62, i++) shelf(a, .22, .66, .66, i % 2 ? -3 : 4);
  } else { shelf(-1.55, .24, .62, .68, 6); shelf(-.88, .22, .66, .66, 4); shelf(-.3, .2, .7, .6, -2); shelf(.28, .2, .7, .6, 6); shelf(.88, .22, .66, .66, -1); for (let a = 1.55, i = 3; X(a) < W + u; a += .66, i++) shelf(a, .24, .62, .68, 3 + i % 4); }
  g.save(); g.globalAlpha = .55; g.fillStyle = c.dado; g.fillRect(0, by - u * .34, W, u * .34); g.restore(); g.strokeStyle = c.edge; g.lineWidth = Math.max(1, u * .01); g.beginPath(); g.moveTo(0, by - u * .345); g.lineTo(W, by - u * .345); for (let x = cx % (u * .3) - u * .3; x < W; x += u * .3) { g.moveTo(x, by - u * .04); g.quadraticCurveTo(x + u * .02, by - u * .3, x + u * .15, by - u * .3); g.quadraticCurveTo(x + u * .28, by - u * .3, x + u * .3, by - u * .04); } g.stroke();
  g.fillStyle = lin(g, 0, by, 0, H, [[0, c.floor[0]], [.4, c.floor[1]], [1, c.floor[2]]]); g.fillRect(0, by, W, H - by); g.strokeStyle = 'rgba(50,26,12,.2)'; g.lineWidth = 1; g.beginPath(); for (let a = -5; a < 10; a += .16) { g.moveTo(...Fl(a, 0)); g.lineTo(...Fl(a, 1.6)); } for (let b = .05; b < 1.6; b *= 1.35) { g.moveTo(0, by + b * u); g.lineTo(W, by + b * u); } g.stroke();
  const rug = (k, col) => { const e = .1 + .4 * (1 - k), f = .92 - (1 - k) * .5; poly(g, [Fl(-1.36 * k, e), Fl(1.36 * k, e), Fl(1.36 * k, f), Fl(-1.36 * k, f)], col); }; rug(1, '#2c1713'); rug(.985, c.rug[1]); rug(.965, c.rug[0]); rug(.88, c.rug[1]); rug(.87, c.rug[2]); rug(.82, c.rug[3]);
  for (const b of [.34, .54, .74]) for (let a = -1; a <= 1.01; a += .25) { const [x, y] = Fl(a, b); poly(g, [[x - u * .06, y], [x, y - u * .022], [x + u * .06, y], [x, y + u * .022]], 'rgba(226,184,112,.5)'); }
  if (day) { g.save(); g.globalCompositeOperation = 'lighter'; for (const a of [-1.12, .98]) poly(g, [[X(a - .3), by - u * .45], [X(a + .3), by - u * .45], [X(a + .75), by + u * .95], [X(a - .15), by + u * .95]], lin(g, 0, by - u * .4, 0, by + u, [[0, 'rgba(255,232,176,.02)'], [.45, 'rgba(255,226,160,.2)'], [1, 'rgba(255,226,160,.05)']])); g.restore(); }
  grain(g, W, H, .05); vignette(g, W, H, cx, by - u * .5, u * 1.1, Math.max(W, H) * .8, day ? '20,12,8' : '8,6,5', day ? .6 : .92, day ? .2 : .45); return cv;
}
function cushion(g, x, y, u, c, back) {
  g.lineWidth = Math.max(1, u * .011); g.strokeStyle = 'rgba(230,192,120,.55)';
  if (back) { g.fillStyle = lin(g, 0, y - u * .42, 0, y - u * .05, [[0, css(mixA(c, [255, 236, 190], .25))], [1, css(mixA(c, [20, 14, 12], .4))]]); g.beginPath(); g.roundRect(x - u * .44, y - u * .4, u * .88, u * .36, u * .09); g.fill(); g.stroke(); }
  oval(g, x, y + u * .05, u * .44, u * .06, 'rgba(20,10,6,.35)'); g.fillStyle = lin(g, 0, y - u * .06, 0, y + u * .06, [[0, css(c)], [1, css(mixA(c, [16, 10, 10], .5))]]); g.beginPath(); g.roundRect(x - u * .38, y - u * .06, u * .76, u * .12, u * .05); g.fill(); g.stroke();
}
const push = (g, z, x, y) => { g.translate(x, y); g.scale(z, z); g.translate(-x, -y); };
function house(g, p, T, st) { // al-'Askari's: he sits, Ahmad b. Ishaq sits before him, al-'Amri stands with his head lowered
  const { W, H, u, D } = st.M; g.save(); push(g, 1 + .07 * smooth(seg(p, .49, .675)), ...D(0, -.3)); g.drawImage(st.day, 0, 0, W, H);
  const [ix, iy] = D(.5, .3), [ax, ay] = D(-.22, .24), [qx, qy] = D(-.98, .58);
  cushion(g, ix, iy, u * 1.05, [58, 104, 92], 1); Holy.draw(g, { who: 'askari', pose: 'sit', x: ix, y: iy - u * .02, h: u * 1.05, t: T, amb: 1, flip: true });
  oval(g, ax + u * .06, ay, u * .26, u * .035, 'rgba(50,26,14,.32)'); man(g, ax, ay, u * 1.02, 1, { ...AMRI, bow: .05 + .2 * smooth(seg(p, .497, .53)) });
  cushion(g, qx, qy, u, [122, 66, 52]); seat(g, qx, qy, u * 1.06, .5, { ...AHMAD, rim: ['rgba(255,236,190,.55)', .013], nod: .3 + .5 * smooth(seg(p, .58, .61)) });
  if (!reduced) for (const [a, b, ph, s] of MOTES) { const f = (b + T * .01 * s) % 1, [x, y] = D(-1.2 + a * 1.2, .6 - f * 1.3); glow(g, x + Math.sin(T * .3 + ph) * 4, y, u * .012 * s, '255,236,186', .55 * Math.sin(f * Math.PI)); }
  g.restore();
}
function evening(g, p, T, st) { // Ahmad b. Ishaq's, after 260: three men and a lamp
  const { W, H, u, cx, by, D } = st.M, fl = flick(T), [lx, ly] = D(-.62, .16), lt = ly - u * .92, [hx, hy] = D(-.84, .6), [mx, my] = D(.66, .52), [ax, ay] = D(.02, .18), low = smooth(seg(p, .69, .712)), ask = smooth(seg(p, .768, .78)), rim = (s) => ['rgba(255,196,124,.6)', s * .015];
  g.save(); push(g, 1 + .1 * smooth(seg(p, .685, .85)), ...D(.1, -.1)); g.drawImage(st.night, 0, 0, W, H);
  g.strokeStyle = '#a87a46'; g.lineWidth = Math.max(1.5, u * .02); g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx, lt + u * .03); g.moveTo(lx - u * .1, ly + u * .03); g.quadraticCurveTo(lx, ly - u * .05, lx + u * .1, ly + u * .03); g.stroke(); oval(g, lx, lt + u * .02, u * .085, u * .028, '#c9975a'); glow(g, lx, lt, u * 1.9, '244,160,88', .5 * fl); flame(g, lx, lt + u * .01, u * .12, T); g.save(); g.translate(cx, by + u * .5); g.scale(1, .26); glow(g, 0, 0, u * 1.7, '240,160,96', .34 * fl); g.restore();
  cushion(g, ax, ay, u, [70, 78, 104], 1); seat(g, ax, ay, u, .1, { ...AHMAD, rim: rim(-1), nod: .25 });
  cushion(g, hx, hy, u, [104, 66, 48]); seat(g, hx, hy, u * 1.07, .55 + .35 * ask, { ...HIMY, rim: rim(1), nod: .2 + .3 * ask });
  cushion(g, mx, my, u, [66, 84, 74]); seat(g, mx, my, u * 1.06, -.5, { ...AMRI, rim: rim(-1), nod: -(.5 + 1.1 * low) });
  if (!reduced) for (const [a, b, ph, s] of MOTES) { const f = (b + T * .012 * s) % 1; glow(g, lx + (a - .4) * u * 1.6 + Math.sin(T * .4 + ph) * 4, lt + u * (.7 - f * 1.1), u * .012 * s, '255,220,160', .5 * Math.sin(f * Math.PI)); }
  g.restore();
}

// ---------- the mosque wall: the mihrab, and beside it the door (al-Ghayba 1:358) ----------
const DX = .92, DWD = .2, DHT = .98;
function paintMosque(M, q) {
  const { W, H, u, cx, by } = M, [cv, g] = sheet(W, H, q), R = rng(408), X = (a) => cx + a * u, ct = by - u * 2.25, Fl = (a, b) => [cx + a * u * (1 + b * .55), by + b * u], BR = 'rgba(112,66,36,.55)', loz = (x, y, s) => poly(g, [[x, y - s * 1.35], [x + s, y], [x, y + s * 1.35], [x - s, y]], BR);
  g.fillStyle = lin(g, 0, ct, 0, by, [[0, '#8f7556'], [.5, '#c5a679'], [1, '#b28d61']]); g.fillRect(0, 0, W, by); plaster(g, R, 0, 0, W, by, u * .5, .13);
  g.strokeStyle = 'rgba(84,50,28,.2)'; g.lineWidth = 1; g.beginPath(); for (let y = by, i = 0; y > 0; y -= u * .065, i++) { g.moveTo(0, y); g.lineTo(W, y); for (let x = (i % 2) * u * .08; x < W; x += u * .16) if (R() > .4) { g.moveTo(x, y); g.lineTo(x, y - u * .065); } } g.stroke(); beams(g, W, cx, u, ct, '#2b1b11', '#6f4a2c');
  // the mihrab: a frame of cut brick, two colonnettes, a hollow that holds shade
  const mx = X(-.28), w = u * .44; g.fillStyle = '#d3b283'; g.fillRect(mx - w * 1.62, by - u * 1.86, w * 3.24, u * 1.86); g.strokeStyle = 'rgba(255,238,200,.65)'; g.lineWidth = Math.max(1, u * .012); g.strokeRect(mx - w * 1.62, by - u * 1.86, w * 3.24, u * 1.86); g.strokeStyle = 'rgba(96,58,32,.5)'; g.strokeRect(mx - w * 1.36, by - u * 1.74, w * 2.72, u * 1.74); g.fillStyle = 'rgba(70,36,20,.26)'; g.fillRect(mx + w * 1.62, by - u * 1.83, u * .05, u * 1.83);
  for (let i = 0; i < 11; i++) for (const s of [-1, 1]) loz(mx + s * w * 1.49, by - u * (.09 + i * .155), u * .04); for (let x = mx - w * 1.3; x < mx + w * 1.4; x += u * .125) loz(x, by - u * 1.8, u * .035);
  g.fillStyle = '#eccf9c'; g.beginPath(); arch(g, mx, w * 1.16, by, by - u * 1.02, by - u * 1.56); g.fill(); g.fillStyle = '#8b6340'; g.beginPath(); arch(g, mx, w * 1.05, by, by - u, by - u * 1.48); g.fill(); g.fillStyle = lin(g, mx - w, 0, mx + w, 0, [[0, '#4a3222'], [.35, '#7d5a3a'], [.75, '#b98f5f'], [1, '#93693f']]); g.beginPath(); arch(g, mx, w * .94, by, by - u * .98, by - u * 1.4); g.fill();
  g.save(); g.clip(); g.strokeStyle = 'rgba(60,34,18,.35)'; g.lineWidth = Math.max(1, u * .008); g.beginPath(); for (let i = -6; i <= 6; i++) { g.moveTo(mx, by - u * 1.4); g.quadraticCurveTo(mx + i * w * .2, by - u * 1.16, mx + i * w * .17, by - u * .95); } for (const v of [.95, .42]) { g.moveTo(mx - w, by - u * v); g.quadraticCurveTo(mx, by - u * (v - .08), mx + w, by - u * v); } g.stroke(); g.fillStyle = lin(g, 0, by - u * 1.4, 0, by, [[0, 'rgba(24,12,6,.5)'], [.6, 'rgba(24,12,6,0)']]); g.fillRect(mx - w, by - u * 1.4, w * 2, u * 1.4); g.restore();
  for (const s of [-1, 1]) { const x = mx + s * w * 1.02; g.fillStyle = lin(g, x - u * .04, 0, x + u * .04, 0, [[0, '#7c6a58'], [.6, '#e6dcc4'], [1, '#a4937a']]); g.fillRect(x - u * .035, by - u * .98, u * .07, u * .98); g.fillRect(x - u * .055, by - u * 1.03, u * .11, u * .06); g.fillRect(x - u * .055, by - u * .05, u * .11, u * .05); }
  // the door beside it: low, narrow, dark inside; its leaf stands open
  const dx = X(DX), dw = DWD * u, lf = dx + dw * 1.75; g.fillStyle = '#d7b689'; g.fillRect(dx - dw * 1.5, by - u * (DHT + .16), dw * 3, u * (DHT + .16)); g.strokeStyle = 'rgba(96,58,32,.45)'; g.strokeRect(dx - dw * 1.5, by - u * (DHT + .16), dw * 3, u * (DHT + .16)); g.fillStyle = '#6d4929'; g.beginPath(); arch(g, dx, dw * 1.14, by, by - u * DHT * .8, by - u * (DHT + .04)); g.fill(); g.fillStyle = lin(g, 0, by - u * DHT, 0, by, [[0, '#0d0806'], [1, '#1d120c']]); g.beginPath(); arch(g, dx, dw, by, by - u * DHT * .8, by - u * DHT); g.fill();
  poly(g, [[dx + dw, by - u * DHT * .84], [lf, by - u * DHT * .88], [lf, by + u * .07], [dx + dw, by]], lin(g, dx + dw, 0, lf, 0, [[0, '#4a2f1b'], [1, '#8a5c36']])); for (const v of [.2, .66]) poly(g, [[dx + dw, by - u * v], [lf, by - u * (v + .01)], [lf, by - u * (v - .035)], [dx + dw, by - u * (v - .035)]], '#3a2616');
  for (let a = 1.75; X(a) < W + u; a += 1.05) { g.fillStyle = 'rgba(255,236,196,.3)'; g.beginPath(); arch(g, X(a), u * .38, by - u * .1, by - u * 1.1, by - u * 1.6); g.fill(); g.fillStyle = 'rgba(120,80,48,.5)'; g.beginPath(); arch(g, X(a), u * .33, by - u * .1, by - u * 1.08, by - u * 1.52); g.fill(); }
  // reed mats, the light of the court across them
  g.fillStyle = lin(g, 0, by, 0, H, [[0, '#c2a068'], [.45, '#94713f'], [1, '#33210f']]); g.fillRect(0, by, W, H - by); for (let i = -8; i < 15; i++) { const a = i * .62; poly(g, [Fl(a + .02, .07), Fl(a + .6, .07), Fl(a + .6, 2.4), Fl(a + .02, 2.4)], i & 1 ? 'rgba(226,192,120,.28)' : 'rgba(120,132,74,.24)'); }
  g.strokeStyle = 'rgba(70,42,18,.24)'; g.lineWidth = 1; g.beginPath(); for (let b = .07; b < 2.4; b += .035 + b * .04) { g.moveTo(0, by + b * u); g.lineTo(W, by + b * u); } for (let i = -8; i < 15; i++) { g.moveTo(...Fl(i * .62, .07)); g.lineTo(...Fl(i * .62, 2.4)); } g.stroke();
  g.save(); g.globalCompositeOperation = 'lighter'; for (const a of [-1.5, -.35]) poly(g, [Fl(a, .1), Fl(a + .55, .1), Fl(a + .25, 1.6), Fl(a - .55, 1.6)], 'rgba(255,220,150,.13)'); g.restore();
  // a near pillar and the spring of an arch, in shade
  const x = X(-1.72), pw = u * .3, sp = x + pw + u * .9; g.fillStyle = lin(g, x - pw, 0, x + pw, 0, [[0, '#1e130c'], [.75, '#4b3220'], [1, '#7a5636']]); g.fillRect(x - pw, 0, pw * 2, by + u * .72 ); g.fillRect(x - pw * 1.2, by + u * .6, pw * 2.4, u * .16); g.beginPath(); g.moveTo(x + pw, by - u * 1.5); g.quadraticCurveTo(x + pw * 1.3, ct - u * .1, sp, Math.max(0, ct - u * .4)); g.lineTo(sp, 0); g.lineTo(x - pw, 0); g.lineTo(x - pw, by - u * 1.5); g.fill(); g.fillRect(x - pw * 1.12, by - u * 1.56, pw * 2.24, u * .09);
  grain(g, W, H, .05); vignette(g, W, H, X(.2), by - u * .5, u * 1.1, Math.max(W, H) * .8, '12,8,5', .78); return cv;
}
function mosque(g, p, T, st) {
  const { W, H, u, cx, by } = st.M, fx = cx + DX * u; g.save(); push(g, 1 + 2.6 * ease.in(seg(p, .912, .938)), fx, by - u * .5); g.drawImage(st.mosque, 0, 0, W, H);
  for (const [o, a0, x0, b0] of [[FOLK[4], .872, -.75, .3], [FOLK[1], .88, -1.12, .46]]) { const k = smooth(seg(p, a0, a0 + .036)), x = mix(cx + x0 * u, fx, k), y = by + mix(b0, .03, k) * u, h = u * mix(.98 + b0 * .1, .84, k); if (k >= 1) continue; g.save(); g.globalAlpha = 1 - seg(k, .93, 1); oval(g, x, y, h * .26, h * .035, 'rgba(30,14,8,.35)'); man(g, x, y, h, 1, { ...o, walk: k > 0 ? 1 : 0, ph: k * 22, bow: .16 * seg(k, .8, 1) }); g.restore(); }
  g.restore();
}
// ---------- the narrow dark room, its lamp, the covered grave ----------
function paintGrave(M, q) {
  const { W, H, u, cx } = M, by = M.by - u * .1, [cv, g] = sheet(W, H, q), R = rng(358), X = (a) => cx + a * u, bw = .84, t = by - u * 1.62, ey = by - u * .5, V = (a, y) => [cx + a * u * 5, ey + (y - ey) * 5], L = X(-bw), RT = X(bw); // V: the near edge of walls, vault and floor
  g.fillStyle = '#0a0705'; g.fillRect(0, 0, W, H);
  for (const s of [-1, 1]) { const x = X(s * bw); poly(g, [[x, t], V(s * bw, t), V(s * bw, by), [x, by]], lin(g, x, 0, V(s * bw, 0)[0], 0, [[0, s < 0 ? '#6a4a30' : '#573b26'], [.2, '#2a1b12'], [.55, '#0c0806'], [1, '#0a0705']])); g.save(); g.clip(); g.strokeStyle = 'rgba(16,8,4,.4)'; g.lineWidth = 1; g.beginPath(); for (let y = 0; y < 1.62; y += .075) { g.moveTo(x, by - y * u); g.lineTo(...V(s * bw, by - y * u)); } g.stroke(); g.restore(); }
  poly(g, [[L, t], [RT, t], V(bw, t), V(-bw, t)], lin(g, 0, t, 0, t - u * 1.2, [[0, '#3a271a'], [1, '#0b0705']])); poly(g, [[L, by], [RT, by], V(bw, by), V(-bw, by)], lin(g, 0, by, 0, by + u * 1.4, [[0, '#6b4a2e'], [.6, '#332114'], [1, '#0b0705']]));
  g.fillStyle = lin(g, 0, t, 0, by, [[0, '#3d2919'], [.45, '#6e4d31'], [1, '#5a3e27']]); g.fillRect(L, t, RT - L, by - t); g.save(); g.beginPath(); g.rect(L, t, RT - L, by - t); g.clip(); plaster(g, R, L, t, RT - L, by - t, u * .3, .06); g.strokeStyle = 'rgba(20,10,5,.36)'; g.lineWidth = 1; g.beginPath(); for (let y = by, i = 0; y > t; y -= u * .07, i++) { g.moveTo(L, y); g.lineTo(RT, y); for (let x = L + (i % 2) * u * .08; x < RT; x += u * .16) { g.moveTo(x, y); g.lineTo(x, y - u * .07); } } g.stroke(); g.restore();
  for (const [k, c, d] of [[.155, '#80593a', 0], [.125, '#2b1a10', .01]]) { g.fillStyle = c; g.beginPath(); arch(g, X(-.5), u * k, by - u * (.83 + d), by - u * 1.02, by - u * (1.045 + k)); g.fill(); } // a niche for the lamp
  // the grave: a low plastered mound on the ground, a plain cloth laid over it
  const a0 = X(-.52), a1 = X(.56), fy = by + u * .4, bk = by + u * .12, hh = u * .2; oval(g, X(.02), fy + u * .02, u * .74, u * .06, 'rgba(6,3,2,.55)'); g.fillStyle = lin(g, 0, fy - hh, 0, fy, [[0, '#a98a64'], [1, '#5b4029']]); g.beginPath(); g.moveTo(a0 - u * .1, fy); g.quadraticCurveTo(a0 - u * .06, fy - hh, a0 + u * .05, bk - hh); g.lineTo(a1 - u * .05, bk - hh); g.quadraticCurveTo(a1 + u * .06, fy - hh, a1 + u * .1, fy); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(a0 + u * .1, bk - hh); g.quadraticCurveTo(X(.02), bk - hh * 1.14, a1 - u * .1, bk - hh); g.lineTo(a1 - u * .02, fy - hh * .78); g.lineTo(a1 - u * .03, fy - u * .035); for (let i = 1; i <= 14; i++) { const x = mix(a1 - u * .03, a0 + u * .03, i / 14); g.quadraticCurveTo(x + u * .05, fy - u * (i % 2 ? .01 : .05), x, fy - u * .035); } g.lineTo(a0 + u * .02, fy - hh * .78); g.closePath(); g.fillStyle = lin(g, a0, 0, a1, 0, [[0, '#4c6a4c'], [.5, '#38523d'], [1, '#1e3026']]); g.fill();
  g.save(); g.clip(); g.fillStyle = lin(g, 0, bk - hh, 0, fy, [[0, 'rgba(255,224,160,.22)'], [.42, 'rgba(255,224,160,.06)'], [.5, 'rgba(0,0,0,.12)'], [1, 'rgba(0,0,0,.45)']]); g.fillRect(a0, bk - hh * 1.2, a1 - a0, u); g.strokeStyle = 'rgba(8,16,10,.32)'; g.lineWidth = Math.max(1, u * .009); g.beginPath(); for (let i = 1; i < 14; i++) { const x = mix(a0, a1, i / 14 + (R() - .5) * .03); g.moveTo(x, fy - hh * .74); g.quadraticCurveTo(x + (R() - .5) * u * .05, fy - hh * .4, x + (R() - .5) * u * .04, fy); } g.stroke(); g.restore();
  grain(g, W, H, .05); return cv;
}
const DIM = [{ ...FOLK[4], robe: '#263340' }, { ...FOLK[1], robe: '#2f3423' }].map((o) => ({ ...o, tc: '#a8957a', back: 1 }));
function grave(g, p, T, st) {
  const { W, H, u, cx, by } = st.M, fl = flick(T), lx = cx - .5 * u, ly = by - u * .97; g.save(); push(g, 1 + .08 * smooth(seg(p, .94, 1)), cx, by); g.drawImage(st.grave, 0, 0, W, H);
  glow(g, lx, ly, u * 1.4, '240,156,84', .4 * fl); oval(g, lx, ly + u * .03, u * .055, u * .022, '#b07a48'); flame(g, lx, ly + u * .02, u * .1, T); g.save(); g.translate(cx - .2 * u, by + u * .2); g.scale(1, .3); glow(g, 0, 0, u * 1.1, '236,156,92', .3 * fl); g.restore();
  seat(g, cx - .8 * u, by + .74 * u, u * 1.12, .35, { ...DIM[0], nod: .55, rim: ['rgba(255,186,112,.5)', .012] }); seat(g, cx + .62 * u, by + .84 * u, u * 1.12, -.35, { ...DIM[1], nod: -.55, rim: ['rgba(255,186,112,.5)', -.014] });
  g.restore(); vignette(g, W, H, lx + u * .5, by - u * .3, u * .55, u * 2, '6,4,3', .92);
}

const CUTS = [.315, .485, .675, .855, .938]; // each set gives way to the next through a short dark
S.amri = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`, q = Math.min(d, 1.5), i = CUTS.filter((c) => p >= c).length;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#0b0a07'; g.fillRect(0, 0, W, Hc); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    if (st.key !== key) Object.assign(st, { key, C: laneCam(W, H, wide), D: roadCam(W, H, wide), M: roomCam(W, H, wide), lane: 0, town: 0, day: 0, night: 0, mosque: 0, grave: 0 });
    if (i === 0) { st.lane ||= paintLane(st.C, q); lane(g, p, T, st); }
    else if (i === 1) {
      if (!st.town) { const R = rng(8), s = st.D.h * 1.3; st.town = paintTown(W * (wide ? .38 : .84), W * (wide ? .16 : .35), q); st.post = paintPost(st.D.h / POST[1], q * 1.2); st.palms = many(3, () => { const [c, k] = sheet(s, s * 1.22, q); palm(k, s * .5, s * 1.2, s * .98, [210, 206, 176], R); return c; }); }
      road(g, p, T, st);
    } else if (i === 2) { st.day ||= paintRoom(st.M, q, 1); house(g, p, T, st); }
    else if (i === 3) { st.night ||= paintRoom(st.M, q, 0); evening(g, p, T, st); }
    else if (i === 4) { st.mosque ||= paintMosque(st.M, q); mosque(g, p, T, st); }
    else { st.grave ||= paintGrave(st.M, q); grave(g, p, T, st); }
    const a = Math.max(0, ...CUTS.map((c) => 1 - Math.abs(p - c) / .009)); if (a > 0) { g.fillStyle = `rgba(8,7,5,${smooth(a)})`; g.fillRect(0, 0, W, H); }
  },
};
})();
