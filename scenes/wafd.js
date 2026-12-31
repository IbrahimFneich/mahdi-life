(() => {
// ثيابٌ خضر (Kamal al-Din 2:476–479, the delegation of Qom and the Jibal): seven sets, a short dark veil between them (CUT).
//   A –.112     the road to Samarra: the caravan comes in from the right, halts at .05; two townsmen; the news (.07–.1)
//   B .112–.22  the Tigris: a far boat with nobody drawn on it; the men wait on the near bank
//   C .22–.446  a sitting room: the sealed purses between the men and one seated man; the seals catch the light in turn (.29–.34)
//   D .446–.58  the caliph's palace from afar, no figure of him; from .54 an escort leads the men away
//   E .58–.686  outside the town: a servant comes out to them (.59–.612); from .655 they turn back with him
//   F .686–.916 the house of al-Hasan b. 'Ali: they come in (.69–.725); the boy is on the couch in every frame of it;
//               .8–.856 words rise over the purses; .864–.874 the men turn to the mihrab, and only then (.878–.898) go down
//   G .916–     the road that led to Samarra fades and one to Baghdad is trodden (.93–.98); two labels
// The boy is drawn only by Holy.draw ('mahdi', child: true), no glow; the moon simile is read, never drawn: the light of that
// room does not change when he is seen, and no lamp, window or moon stands by him. The men bow toward the mihrab in the
// wall, away from the couch, which stands nearer to us. The servant wears no green, veil or disc. The seated man of C is drawn with the
// same kit and colours as the rest. Invented (art): every place, hour, animal, garment and count.
const L = (a, b, k) => a + (b - a) * k;
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const lin = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
const poly = (g, P, c) => { g.fillStyle = c; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const oval = (g, x, y, rx, ry, c, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, TAU); g.fill(); };
const sheet = (w, h, q = 1) => { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * q)); cv.height = Math.max(1, Math.ceil(h * q)); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
// value noise (from scenes/shams.js)
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, n = 4) => { let s = 0, a = .5; for (; n--; a /= 2, x = x * 2.03 + 7, y = y * 2.03 + 3) s += a * vn(x, y); return s; };

// ---------- the figure kit: man, seat, arch from scenes/ahmad.js; equid from askari-life/scenes/rukub.js ----------
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1; A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]); }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]); for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.closePath();
}
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath();
}
const HEAD = '#1a1220';
const turban = (g, y, tc) => {
  oval(g, .012, y, .088, .047, tc, -.05); oval(g, .016, y - .034, .062, .036, tc, -.05);
  g.strokeStyle = 'rgba(30,18,34,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.stroke();
};
const shade = (g, x, y, r, a = .3) => oval(g, x, y, r, r * .15, `rgba(20,12,8,${a})`);
// a man on foot. o: robe, inner, tc, sash, rim [css, dx], walk 0..1 with ph, bow, back: seen from behind
function man(g, x, y, h, dir, o) {
  const w = o.walk || 0, s = Math.sin(o.ph || 0) * w, robe = o.robe;
  g.save(); g.translate(x, y - Math.abs(s) * h * .008); g.scale(h * dir, h);
  const skirt = () => { g.beginPath(); g.moveTo(-.118, -.52); g.bezierCurveTo(-.13, -.3, -.15 - w * .02, -.14, -.155 + s * .03 - w * .02, -.012); g.quadraticCurveTo(0, .014, .15 + s * .03 + w * .03, -.012); g.bezierCurveTo(.142, -.16, .13, -.32, .118, -.52); g.closePath(); };
  const top = () => { g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(.12, -.49); g.bezierCurveTo(.125, -.58, .165, -.68, .158, -.77); g.bezierCurveTo(.152, -.835, .11, -.86, .05, -.875); g.closePath(); };
  const lean = (f) => { g.save(); g.translate(0, -.5); g.rotate((o.bow || 0) * .85); g.translate(0, .5); f(); g.restore(); };
  for (const k of [-1, 1]) oval(g, k * (.055 + s * .075) + .02, -.008, .05, .017, '#120c16');
  if (o.rim) { g.save(); g.translate(o.rim[1], -.008); g.fillStyle = o.rim[0]; skirt(); g.fill(); lean(() => { top(); g.fill(); g.beginPath(); g.arc(.012, -.925, .062, 0, TAU); g.fill(); }); g.restore(); }
  g.fillStyle = robe; skirt(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.118, -.5); g.bezierCurveTo(-.13, -.3, -.15, -.14, -.155 + s * .03, -.012); g.lineTo(-.06 + s * .03, 0); g.quadraticCurveTo(-.03, -.3, -.05, -.5); g.closePath(); g.fill();
  if (!o.back) { g.fillStyle = o.inner; g.beginPath(); g.moveTo(.035, -.5); g.lineTo(.085, -.5); g.lineTo(.105 + s * .03, -.01); g.lineTo(.03 + s * .03, 0); g.closePath(); g.fill(); }
  lean(() => {
    g.fillStyle = robe; top(); g.fill();
    g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(-.05, -.49); g.quadraticCurveTo(-.02, -.7, -.06, -.86); g.closePath(); g.fill();
    if (!o.back) { g.fillStyle = o.inner; g.beginPath(); g.moveTo(0, -.875); g.lineTo(.05, -.872); g.lineTo(.088, -.49); g.lineTo(.035, -.49); g.closePath(); g.fill(); }
    g.fillStyle = o.sash || '#2b1a26'; g.fillRect(-.122, -.535, .244, .042);
    g.fillStyle = robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .008;
    if (!o.back) { g.beginPath(); limb(g, [[-.115, -.78], [-.1, -.64], [.05, -.565]], [.05, .052, .036]); g.fill(); g.stroke(); g.beginPath(); limb(g, [[.118, -.78], [.15, -.65], [.07, -.58]], [.045, .046, .036]); g.fill(); g.stroke(); }
    else for (const k of [-1, 1]) { g.beginPath(); limb(g, [[k * .118, -.78], [k * .148, -.65], [k * .13, -.54]], [.045, .046, .034]); g.fill(); g.stroke(); }
    g.fillStyle = HEAD; g.fillRect(-.022, -.9, .06, .05); oval(g, .014, -.915, .05, .06, HEAD); turban(g, -.962, o.tc);
  });
  g.restore();
}
function seat(g, x, y, h, turn, o) {
  g.save(); g.translate(x, y); g.transform(h, 0, -turn * .13 * h, h, 0, 0);
  g.beginPath(); g.moveTo(-.045, -.49); g.bezierCurveTo(-.1, -.475, -.148, -.455, -.155, -.39); g.bezierCurveTo(-.17, -.28, -.185, -.19, -.25, -.125); g.bezierCurveTo(-.32, -.07, -.31, 0, -.24, .006); g.quadraticCurveTo(0, .03, .24, .006); g.bezierCurveTo(.31, 0, .32, -.07, .25, -.125); g.bezierCurveTo(.185, -.19, .17, -.28, .155, -.39); g.bezierCurveTo(.148, -.455, .1, -.475, .045, -.49); g.closePath();
  g.fillStyle = o.robe; g.fill();
  g.fillStyle = o.inner; g.beginPath(); g.moveTo(-.025, -.49); g.lineTo(.04, -.49); g.lineTo(.045, -.13); g.lineTo(-.03, -.13); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = .009; g.fillStyle = o.robe;
  for (const k of [-1, 1]) { g.beginPath(); limb(g, [[k * .115, -.4], [k * .17, -.25], [k * .07, -.15]], [.045, .046, .034]); g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(-.24, -.04); g.quadraticCurveTo(-.08, -.1, .06, -.03); g.moveTo(.24, -.04); g.quadraticCurveTo(.1, -.09, -.02, -.055); g.stroke();
  g.fillStyle = HEAD; g.fillRect(-.022, -.52, .06, .05); oval(g, .014, -.536, .05, .06, HEAD); turban(g, -.583, o.tc); g.restore();
}
// a man from behind going down in prostration, away from us: k 0 on his knees, 1 his forehead on the floor beyond his back
function prostrate(g, x, y, h, k, o) {
  const sh = L(.5, .27, k), sw = L(.15, .135, k), hd = L(.565, .218, k), hip = L(.17, .225, k);
  g.save(); g.translate(x, y); g.scale(h, h);
  g.save(); g.scale(1, L(1, .8, k)); if (k < .6) oval(g, .012, -hd / L(1, .8, k), .05, .06, HEAD); turban(g, -(hd + .047) / L(1, .8, k), o.tc); g.restore();
  g.beginPath(); g.moveTo(-.2, 0); g.bezierCurveTo(-.25, -.06, -hip, -.12, -hip * .97, -.17); g.bezierCurveTo(-hip * .9, -.24, -sw * 1.05, -sh + .1, -sw, -sh + .06); g.quadraticCurveTo(-sw * .8, -sh, 0, -sh - .005); g.quadraticCurveTo(sw * .8, -sh, sw, -sh + .06); g.bezierCurveTo(sw * 1.05, -sh + .1, hip * .9, -.24, hip * .97, -.17); g.bezierCurveTo(hip, -.12, .25, -.06, .2, 0); g.quadraticCurveTo(0, .02, -.2, 0); g.closePath();
  g.fillStyle = o.robe; g.fill(); g.fillStyle = lin(g, -sh, 0, `rgba(0,0,0,${.3 * k})`, 'rgba(0,0,0,0)', 'rgba(0,0,0,.28)'); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = .009; g.beginPath(); for (const s of [-1, -.35, .35, 1]) { g.moveTo(s * sw * .55, -sh + .035); g.quadraticCurveTo(s * hip * .9, -.16, s * .15, -.015); } g.stroke();
  for (const s of [-1, 1]) oval(g, s * .07, -.022, .042, .026, '#3a2a22'); g.restore();
}
const KIND = { mule: { nl: .47, ear: .15, hl: .38, nw: .88, tail: .7 }, donkey: { nl: .43, ear: .21, hl: .41, nw: .86, tail: 0 } };
const BODY = [[.2, -1.02], [.04, -.95], [-.12, -.93], [-.3, -1], [-.45, -.94], [-.51, -.8], [-.49, -.62], [-.36, -.52], [-.14, -.5], [.1, -.46], [.3, -.5], [.44, -.6], [.48, -.76], [.4, -.94]];
// a pack animal side on, facing +x; s = height at the withers. o: kind, coat, low (the head hangs), ph with walk, pack (css)
function equid(g, x, y, s, dir, o) {
  const K = KIND[o.kind], c = o.coat, dk = mixc(c, [30, 18, 30], .5), hair = rgb(mixc(c, [22, 14, 20], .72)), w = o.walk || 0, ph = o.ph || 0, low = o.low || 0;
  g.save(); g.translate(x, y); g.scale(s * dir, s); g.translate(0, -Math.abs(Math.sin(ph)) * .012 * w);
  const leg = (hx, hy, kn, back, a, col) => {
    const sw = Math.sin(ph + a) * w * .15, lift = Math.max(0, Math.cos(ph + a)) * w * .07, kx = hx + (back ? -.05 : .01) + sw * .45, fx = hx + (back ? -.02 : 0) + sw;
    g.fillStyle = col; g.beginPath(); limb(g, [[hx, hy], [L(hx, kx, .55), L(hy, kn, .5)], [kx, kn - lift * .4], [fx - .004, -.09 - lift], [fx + .012, -.03 - lift]], [back ? .115 : .085, back ? .075 : .055, .04, .026, .034]); g.fill();
    g.fillStyle = '#2a1d1e'; g.beginPath(); g.moveTo(fx - .022, -.045 - lift); g.lineTo(fx + .04, -.045 - lift); g.lineTo(fx + .055, -lift); g.lineTo(fx - .03, -lift); g.fill();
  };
  leg(-.29, -.68, -.33, 1, Math.PI, rgb(dk)); leg(.35, -.62, -.31, 0, .2, rgb(dk));
  const sy = Math.sin((o.t || 0) * 1.7 + x) * .02; g.fillStyle = hair; g.beginPath();
  if (K.tail) limb(g, [[-.48, -.9], [-.56, -.76], [-.57 + sy, -.5], [-.54 + sy * 2, -.26 - (1 - K.tail) * .1]], [.025, .045 * K.tail + .01, .055 * K.tail, .012]); else limb(g, [[-.48, -.88], [-.54, -.7], [-.54 + sy, -.5], [-.54 + sy, -.44], [-.53 + sy * 1.5, -.34]], [.02, .014, .012, .036, .008]); g.fill();
  const coat = lin(g, -1.04, -.42, rgb(mixc(c, [255, 236, 200], .24)), rgb(c), rgb(mixc(c, [34, 20, 34], .55))); g.fillStyle = coat; g.beginPath(); blob(g, BODY); g.fill();
  const near = rgb(mixc(c, [30, 18, 30], .16)); leg(-.38, -.7, -.33, 1, 0, near); leg(.27, -.62, -.31, 0, Math.PI + .2, near);
  const na = L(-1.02, .12, low), bx = .33, by = -.8, dx = Math.cos(na), dy = Math.sin(na), px = bx + dx * K.nl, py = by + dy * K.nl, mx = bx + dx * K.nl * .5 + dy * .035, my = by + dy * K.nl * .5 - dx * .035;
  g.fillStyle = hair; g.beginPath(); limb(g, [[bx - .1, by - .16], [mx + dy * .1, my - dx * .1], [px + dy * .075, py - dx * .075], [px + dx * .05 + dy * .06, py + dy * .05 - dx * .06]], [.012, .026, .03, .02]); g.fill();
  g.fillStyle = coat; g.beginPath(); limb(g, [[bx - .07, by + .03], [mx, my], [px, py]], [.215 * K.nw, .132 * K.nw, .088]); g.fill();
  g.save(); g.translate(px, py); g.rotate(L(.62, 1.02, low)); const l = K.hl;
  for (const [e, col] of [[0, rgb(dk)], [.05, rgb(c)]]) { g.fillStyle = col; g.save(); g.translate(-.035 + e, -.06); g.rotate(-.87 + low * .75); g.beginPath(); blob(g, [[-.028, .01], [-.032, -K.ear * .55], [0, -K.ear * 1.08], [.03, -K.ear * .5], [.026, .01]]); g.fill(); g.restore(); }
  g.fillStyle = rgb(c); g.beginPath(); blob(g, [[-.07, -.05], [.02, -.098], [l * .4, -.082], [l * .78, -.052], [l * 1.02, -.04], [l * 1.06, .02], [l * .95, .062], [l * .66, .05], [l * .42, .085], [.06, .11], [-.06, .07]]); g.fill();
  oval(g, l * .97, .008, .052, .05, 'rgba(34,20,28,.4)'); oval(g, l * .36, -.035, .014, .012, '#140c12');
  g.strokeStyle = '#5c2c26'; g.lineWidth = .017; g.beginPath(); g.moveTo(l * .7, -.056); g.lineTo(l * .66, .05); g.moveTo(.03, -.095); g.quadraticCurveTo(.05, .02, .04, .1); g.moveTo(l * .68, -.01); g.lineTo(.05, .02); g.stroke(); g.restore();
  if (o.pack) {
    g.fillStyle = o.pack; g.beginPath(); blob(g, [[-.33, -.98], [-.36, -.66], [-.2, -.5], [.05, -.51], [.19, -.66], [.16, -1.02], [-.02, -1.14], [-.22, -1.12]]); g.fill(); g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); blob(g, [[-.33, -.72], [-.2, -.5], [.05, -.51], [.19, -.66], [.1, -.62], [-.18, -.62]]); g.fill();
    g.strokeStyle = 'rgba(240,222,170,.6)'; g.lineWidth = .02; g.beginPath(); g.moveTo(-.22, -1.11); g.quadraticCurveTo(-.26, -.8, -.2, -.52); g.moveTo(.05, -1.11); g.quadraticCurveTo(.09, -.8, .05, -.53); g.stroke();
  }
  g.restore();
}
function arch(g, x, w, base, top, n = 5) {
  const a = w / 2, sp = Math.min(base, top + w * .72), P = [];
  for (let i = 0; i <= n * 2; i++) { const u = i / n, l = u <= 1, t = (l ? u : 2 - u) * Math.PI / 2; P.push([x + (l ? -1 : 1) * a * Math.cos(t), sp - (sp - top) * (Math.sin(t) * .84 + .16 * t / (Math.PI / 2))]); }
  g.moveTo(x - a, base); g.lineTo(x - a, sp);
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - x, dy = my - sp, l = Math.hypot(dx, dy) || 1, b = w * .075; g.quadraticCurveTo(mx + dx / l * b, my + dy / l * b, x1, y1); }
  g.lineTo(x + a, base); g.closePath();
}
// a plain pointed arch
const pointed = (g, x, w, base, top) => { const a = w / 2, sp = Math.min(base, top + w * .75); g.moveTo(x - a, base); g.lineTo(x - a, sp); g.quadraticCurveTo(x - a * .9, top + w * .16, x, top); g.quadraticCurveTo(x + a * .9, top + w * .16, x + a, sp); g.lineTo(x + a, base); g.closePath(); };
// a purse tied at the neck, its clay seal hanging from the cord; lit 0..1: the seal catches the light. No writing on it
function purse(g, x, y, s, c, lit) {
  shade(g, x, y, s * .55, .35); g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-.12, -.72); g.bezierCurveTo(-.2, -.62, -.5, -.42, -.46, -.12); g.quadraticCurveTo(-.4, .03, 0, .03); g.quadraticCurveTo(.4, .03, .46, -.12); g.bezierCurveTo(.5, -.42, .2, -.62, .12, -.72); g.closePath(); g.fillStyle = lin(g, -.75, .03, rgb(mixc(c, [255, 240, 206], .3)), rgb(c), rgb(mixc(c, [30, 18, 14], .45))); g.fill();
  g.beginPath(); g.moveTo(-.1, -.72); g.quadraticCurveTo(-.26, -.86, -.2, -.96); g.quadraticCurveTo(-.08, -.88, 0, -.98); g.quadraticCurveTo(.09, -.88, .2, -.95); g.quadraticCurveTo(.25, -.86, .1, -.72); g.closePath(); g.fillStyle = rgb(mixc(c, [255, 240, 206], .12)); g.fill();
  g.strokeStyle = 'rgba(30,16,10,.35)'; g.lineWidth = .025; g.beginPath(); for (const k of [-.22, -.06, .14]) { g.moveTo(k * .4, -.68); g.quadraticCurveTo(k * 1.3, -.45, k * 1.5, -.12); } g.stroke();
  g.strokeStyle = '#7c2c22'; g.lineWidth = .06; g.beginPath(); g.moveTo(-.13, -.73); g.quadraticCurveTo(0, -.68, .13, -.73); g.stroke(); g.lineWidth = .03; g.beginPath(); g.moveTo(.04, -.7); g.quadraticCurveTo(.12, -.55, .08, -.42); g.stroke();
  oval(g, .08, -.34, .125, .125, rgb(mixc([134, 58, 40], [240, 176, 112], lit * .7))); g.strokeStyle = rgb(mixc([84, 32, 24], [255, 232, 180], lit)); g.lineWidth = .02; g.beginPath(); g.arc(.08, -.34, .088, 0, TAU); g.moveTo(.03, -.34); g.lineTo(.13, -.34); g.moveTo(.08, -.39); g.lineTo(.08, -.29); g.stroke(); g.restore();
}
function label(g, txt, x, y, size, a, W) { // ink on a small slip of paper, kept inside [0, W]
  if (a <= .01) return;
  g.save(); g.globalAlpha = a; g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt); x = enFit(g, s, x); const hw = g.measureText(s).width / 2 + size * .5; x = Math.max(hw + 4, Math.min(W - hw - 4, x));
  g.fillStyle = 'rgba(30,18,8,.3)'; g.beginPath(); g.roundRect(x - hw + 2, y - size * 1.08 + 3, hw * 2, size * 1.62, size * .16); g.fill(); g.fillStyle = '#f3e8cc'; g.beginPath(); g.roundRect(x - hw, y - size * 1.08, hw * 2, size * 1.62, size * .16); g.fill(); g.strokeStyle = 'rgba(138,98,40,.6)'; g.lineWidth = 1; g.stroke();
  g.fillStyle = '#2b1d10'; g.fillText(s, x, y); g.restore();
}
const F = { limb, blob, man, seat, prostrate, equid, arch, pointed, purse, label };

// ---------- outdoors: painted once per size, in css px ----------
// sky with thin cloud, from noise. s: sky [top, middle, foot], cloud colour and how much of it
function sky(g, W, y1, s, seed) {
  g.fillStyle = lin(g, 0, y1, ...s.sky.map((c) => rgb(c))); g.fillRect(0, 0, W, y1 + 2);
  const [cv, q] = sheet(420, 180), im = q.createImageData(420, 180), asp = W / y1;
  for (let j = 0, n = 0; j < 180; j++) for (let i = 0; i < 420; i++, n += 4) { const v = j / 180, u = i / 420 * asp, w = fbm(u * 1.6 + seed, v * 3 + seed, 3), f = fbm(u * 2.2 + w * 1.4 + seed, v * 7 + w * 1.6, 5); im.data[n] = s.cloud[0]; im.data[n + 1] = s.cloud[1]; im.data[n + 2] = s.cloud[2]; im.data[n + 3] = 255 * s.cl * smooth(c01((f - .46) * 4.2)) * smooth(seg(v, 0, .25)) * (1 - .55 * seg(v, .7, 1)); }
  q.putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, W, y1);
}
function ridges(g, W, H, hor, s, seed, amp = 1) {
  for (let k = 0; k < 3; k++) {
    const y = (x) => hor - H * [.12, .075, .035][k] * amp * (.2 + 1.2 * fbm(x / H * [2, 3, 4.6][k] + seed + k * 31, k * 9 + 2, 5)), c = mixc(s.hill, s.sky[2], [.62, .42, .2][k]);
    g.fillStyle = lin(g, hor - H * .12 * amp, hor, rgb(c), rgb(mixc(c, s.sky[2], .5))); g.beginPath(); g.moveTo(0, hor + 3); for (let x = 0; x <= W + 3; x += 3) g.lineTo(x, y(x)); g.lineTo(W, hor + 3); g.fill();
    g.strokeStyle = rgb(mixc(c, [30, 26, 40], .4), .13); g.lineWidth = 1.2; const R = rng(seed * 7 + k + 1); for (let x = -20; x < W; x += 10) { const y0 = y(Math.max(0, x)), n = 8 + R() * 22; g.beginPath(); g.moveTo(x, y0 + 3); g.quadraticCurveTo(x + n * .3, y0 + n * .5, x + n * (R() - .2), Math.min(hor, y0 + n)); g.stroke(); }
  }
}
// ground (or water) running away to the horizon: noise laid in perspective, then grain, stones and tufts
function plain(g, W, y0, y1, a, b, far, seed, o = {}) {
  const [cv, q] = sheet(480, 200), im = q.createImageData(480, 200), asp = W / (y1 - y0);
  for (let j = 0, n = 0; j < 200; j++) { const v = (j + .5) / 200, Z = 1 / (v + .07), hz = Math.exp(-v * 5); for (let i = 0; i < 480; i++, n += 4) { const u = (i / 480 - .5) * asp * Z, f = c01((fbm(u * (o.sx || 1.6) + seed + 50, Z * (o.sz || 3) + seed, 5) - .28) * 2.1), c0 = a[0] + (b[0] - a[0]) * f, c1 = a[1] + (b[1] - a[1]) * f, c2 = a[2] + (b[2] - a[2]) * f, l = 1.06 - v * .3; im.data[n] = L(c0 * l, far[0], hz); im.data[n + 1] = L(c1 * l, far[1], hz); im.data[n + 2] = L(c2 * l, far[2], hz); im.data[n + 3] = 255; } }
  q.putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, y0, W, y1 - y0);
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = o.water ? .12 : .26; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, y0, W, y1 - y0); g.restore(); if (o.water) return;
  const R = rng(seed + 9), tuft = o.tuft || [112, 112, 62];
  for (let i = 0; i < W * (y1 - y0) / 2600; i++) { const v = R() ** .75, x = R() * W, y = L(y0, y1, .06 + v * .94), s = 1 + v * 5; if (R() < .55) { oval(g, x, y + s * .25, s * 1.1, s * .35, 'rgba(30,18,10,.22)'); oval(g, x, y, s * .8, s * .45, rgb(mixc(b, R() < .5 ? [255, 246, 220] : [70, 52, 40], .35), .8)); } else { g.strokeStyle = rgb(mixc(tuft, far, .3 * (1 - v)), .8); g.lineWidth = .6 + v * 1.1; g.beginPath(); for (let k = -3; k <= 3; k++) { g.moveTo(x + k * s * .18, y); g.quadraticCurveTo(x + k * s * .3, y - s * 1.4, x + k * s * .75, y - s * (2.3 - Math.abs(k) * .3)); } g.stroke(); } }
}
function palm(g, x, y, h, R, c, far, hz) {
  const lean = (R() - .5) * .16, tx = x + lean * h, ty = y - h, t = (v) => rgb(mixc(mixc(v, c, .25), far, hz));
  oval(g, x + h * .08, y, h * .2, h * .03, 'rgba(24,26,16,.25)'); g.strokeStyle = t([112, 86, 58]); g.lineWidth = h * .05; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * h * .2, y - h * .6, tx, ty); g.stroke();
  for (let i = 0; i < 13; i++) { const a = -Math.PI * (.02 + .96 * i / 12) + (R() - .5) * .16, l = h * (.34 + R() * .1), ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * .62 + l * .34; g.strokeStyle = t(i % 2 ? [66, 100, 52] : [104, 138, 66]); g.lineWidth = h * .035; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(L(tx, ex, .5), ty + Math.sin(a) * l * .7 - h * .03, ex, ey); g.stroke(); }
}
function house(g, x, y, w, h, c, R) { // a mud-brick box: a lit face, a side in shade, a flat roof, a door and windows
  const s = w * .2; poly(g, [[x + w, y], [x + w + s, y - s * .7], [x + w + s, y - h - s * .7], [x + w, y - h]], rgb(mixc(c, [60, 42, 44], .42))); g.fillStyle = lin(g, y - h, y, rgb(mixc(c, [255, 244, 214], .16)), rgb(mixc(c, [90, 62, 46], .16))); g.fillRect(x, y - h, w, h); poly(g, [[x, y - h], [x + s, y - h - s * .7], [x + w + s, y - h - s * .7], [x + w, y - h]], rgb(mixc(c, [255, 246, 222], .4)));
  g.fillStyle = rgb(mixc(c, [50, 34, 32], .7)); const n = w > h ? 3 : 2; for (let i = 0; i < n; i++) if (R() < .7) g.fillRect(x + w * (i + .36) / n, y - h * .7, w * .09, h * .2);
}
// a wall with half-round buttresses and a stepped top
function wall(g, x0, x1, y, h, c, far, hz, step = h * 1.1) {
  const t = (k, o = [255, 240, 204]) => rgb(mixc(mixc(c, o, k), far, hz)), dk = [66, 44, 44];
  g.fillStyle = lin(g, y - h, y, t(.12), t(.18, dk)); g.fillRect(x0, y - h, x1 - x0, h); g.fillStyle = t(.1); for (let x = x0; x < x1 - h * .1; x += h * .2) g.fillRect(x, y - h * 1.08, h * .11, h * .1);
  g.fillStyle = t(.35, dk); g.fillRect(x0, y - h * .84, x1 - x0, Math.max(.8, h * .03));
  for (let x = x0 + step * .5; x < x1; x += step) { const w = h * .3, q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); q.addColorStop(0, t(.42)); q.addColorStop(.45, t(.1)); q.addColorStop(1, t(.55, dk)); g.fillStyle = q; g.fillRect(x - w / 2, y - h * 1.04, w, h * 1.04); oval(g, x, y - h * 1.04, w / 2, w * .12, t(.45)); }
}
// the spiral minaret of the great mosque: a square foot, five turns, a small drum
function malwiya(g, x, y, h, c, far, hz) {
  const t = (k, o = [255, 240, 204]) => rgb(mixc(mixc(c, o, k), far, hz)), dk = [66, 44, 44], W = (v) => h * L(.27, .075, v); g.fillStyle = t(.1); g.fillRect(x - h * .32, y - h * .08, h * .64, h * .08);
  for (let i = 0; i < 5; i++) { const a = i / 5, b = (i + 1) / 5, ya = y - h * (.08 + a * .82), yb = y - h * (.08 + b * .82), wa = W(a), wb = W(a) * .93, q = g.createLinearGradient(x - wa, 0, x + wa, 0); q.addColorStop(0, t(.5)); q.addColorStop(.4, t(.12)); q.addColorStop(1, t(.6, dk)); poly(g, [[x - wa, ya], [x + wa, ya], [x + wb, yb], [x - wb, yb]], q); g.strokeStyle = t(.62, dk); g.lineWidth = Math.max(1, h * .012); g.beginPath(); g.moveTo(x - wa, ya - h * .005); g.quadraticCurveTo(x, ya - h * .02, x + wb, yb + h * .012); g.stroke(); }
  g.fillStyle = t(.2); g.fillRect(x - h * .045, y - h * .98, h * .09, h * .08); oval(g, x, y - h * .98, h * .045, h * .014, t(.5));
}
function samarra(g, x, y, s, far, hz, seed = 836) {
  const R = rng(seed), c = [196, 160, 116]; malwiya(g, x + s * 1.35, y - s * .25, s * 2.3, [206, 170, 122], far, hz + .08);
  for (let i = 0; i < 26; i++) { const u = (i * .618) % 1, w = s * (.34 + R() * .3); house(g, x + L(-3.5, 3.2, u) * s, y - s * (.36 - i * .012), w, s * (.4 + R() * .42), mixc(mixc(c, [170, 128, 96], R()), far, hz), R); }
  for (let i = 0; i < 9; i++) palm(g, x + L(-3.7, 3.7, (i * .618 + .2) % 1) * s, y - s * .12, s * (.7 + R() * .4), R, c, far, hz);
  wall(g, x - s * 4, x + s * 4, y, s * .48, c, far, hz); g.fillStyle = rgb(mixc([206, 170, 124], far, hz)); g.fillRect(x - s * .42, y - s * .74, s * .84, s * .74); g.beginPath(); pointed(g, x, s * .44, y, y - s * .6); g.fillStyle = rgb(mixc([58, 40, 40], far, hz)); g.fill();
}
function roadTo(g, P, c, a) { // P: [x, y, half width] from near to far
  const side = (k) => P.map(([x, y, w]) => [x + w * k, y]); poly(g, side(-1.18).concat(side(1.18).reverse()), rgb(mixc(c, [90, 62, 40], .5), a * .35)); poly(g, side(-1).concat(side(1).reverse()), rgb(c, a));
  for (const k of [-.45, .4]) { g.strokeStyle = `rgba(96,66,40,${.3 * a})`; for (let i = 1; i < P.length; i++) { g.lineWidth = Math.max(.6, P[i][2] * .1); g.beginPath(); g.moveTo(P[i - 1][0] + P[i - 1][2] * k, P[i - 1][1]); g.lineTo(P[i][0] + P[i][2] * k, P[i][1]); g.stroke(); } }
}
const bez = (A, n = 36) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return A[0].map((_, k) => u * u * u * A[0][k] + 3 * u * u * t * A[1][k] + 3 * u * t * t * A[2][k] + t * t * t * A[3][k]); });
const MORN = { sky: [[86, 136, 176], [158, 192, 206], [240, 222, 190]], cloud: [255, 248, 232], cl: .75, hill: [118, 120, 138], a: [186, 154, 110], b: [214, 186, 140], far: [226, 208, 176], road: [238, 218, 180] };
const NOON = { sky: [[70, 132, 184], [140, 188, 212], [222, 228, 214]], cloud: [255, 255, 250], cl: .85, hill: [120, 134, 138], a: [150, 140, 92], b: [190, 174, 122], far: [206, 208, 184], road: [214, 194, 150] };
const LATE = { sky: [[74, 104, 152], [176, 170, 176], [250, 206, 148]], cloud: [255, 224, 188], cl: .8, hill: [122, 100, 120], a: [172, 126, 88], b: [214, 166, 112], far: [240, 200, 150], road: [244, 208, 158] };
const DAWN = { sky: [[92, 126, 166], [182, 190, 196], [246, 220, 180]], cloud: [255, 236, 210], cl: .7, hill: [112, 118, 134], a: [122, 134, 78], b: [180, 166, 106], far: [214, 206, 172], road: [222, 200, 154] };
function paintTownRoad(m, s, seed) { // A and E: Samarra on the left of the view, the road out of its gate
  const [cv, g] = sheet(m.W, m.H, m.q), { W, H, hor, aw, u } = m, tx = aw * (m.wide ? .27 : .36), ts = u * (m.wide ? .72 : .62), ty = hor + H * .035;
  sky(g, W, hor, s, seed); ridges(g, W, H, hor, s, seed); plain(g, W, hor - 1, H, s.a, s.b, s.far, seed); samarra(g, tx, ty, ts, s.far, .2);
  roadTo(g, bez([[W * 1.12, H * 1.02, H * .11], [aw * .8, H * .84, H * .055], [tx + ts * 1.2, H * .66, H * .02], [tx, ty, H * .006]]), s.road, .9);
  g.fillStyle = lin(g, hor - H * .05, hor + H * .12, rgb(s.far, 0), rgb(s.far, .45), rgb(s.far, 0)); g.fillRect(0, hor - H * .05, W, H * .17); return cv;
}
function paintRiver(m) { // B: the far bank, the water, the near bank
  const [cv, g] = sheet(m.W, m.H, m.q), { W, H, hor, u } = m, s = NOON, R = rng(477), yb = hor + H * .035, y1 = m.bank; sky(g, W, hor, s, 21); ridges(g, W, H, hor, s, 21, .55);
  g.fillStyle = lin(g, hor - 4, yb, rgb(mixc([120, 146, 84], s.far, .4)), rgb([126, 142, 82])); g.fillRect(0, hor - 3, W, yb - hor + 4);
  for (let i = 0; i < W / 42; i++) { const x = R() * W; if (R() < .35) house(g, x, yb - 3, u * (.2 + R() * .2), u * (.16 + R() * .14), mixc([206, 178, 132], s.far, .3), R); else palm(g, x, yb - R() * H * .015, u * (.38 + R() * .3), R, s.b, s.far, .3); }
  plain(g, W, yb, y1 + H * .05, [58, 116, 142], [112, 166, 178], [186, 210, 206], 31, { water: 1, sx: .7, sz: 9 }); g.fillStyle = lin(g, yb, yb + H * .05, 'rgba(48,76,60,.55)', 'rgba(48,76,60,0)'); g.fillRect(0, yb, W, H * .05);
  const top = (x) => y1 + Math.sin(x / W * 5 + 1) * H * .012 + fbm(x / 60, 3) * H * .02; g.save(); g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 4; x += 4) g.lineTo(x, top(x)); g.lineTo(W, H); g.closePath(); g.clip(); plain(g, W, y1 - 4, H, [148, 122, 78], [196, 170, 118], [176, 158, 108], 47, { tuft: [96, 120, 58] }); g.fillStyle = lin(g, y1, y1 + H * .03, 'rgba(52,40,26,.6)', 'rgba(52,40,26,0)'); g.fillRect(0, y1 - 4, W, H * .05); g.restore();
  for (let i = 0; i < W / 9; i++) { const x = R() * W, k = fbm(x / 130 + 9, 1); if (k < .47) continue; const y = top(x) + R() * 8, h = u * (.2 + R() * .38); g.strokeStyle = R() < .5 ? '#5f7d3c' : '#86a052'; g.lineWidth = 1.6; const b = (R() - .4) * 12; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * .6, x + b, y - h); g.stroke(); if (R() < .3) { g.strokeStyle = '#8a6238'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x + b * .85, y - h * .92); g.lineTo(x + b * 1.05, y - h * 1.1); g.stroke(); } } // reeds
  return cv;
}
function paintPalace(m) { // D: its great front above a flight of steps, no one at it
  const [cv, g] = sheet(m.W, m.H, m.q), { W, H, hor, aw, u } = m, s = LATE, x = aw * .46, y = hor + H * .02, k = m.wide ? H * .3 : W * .42, c = [214, 166, 116], R = rng(221), t = (v, o = [255, 240, 204]) => rgb(mixc(mixc(c, o, v), s.far, .12)), dk = [74, 44, 48];
  sky(g, W, hor, s, 63); ridges(g, W, H, hor, s, 63, .7); plain(g, W, hor - 1, H, s.a, s.b, s.far, 63);
  for (let i = 0; i < 16; i++) house(g, L(-.1, 1.5, (i * .618) % 1) * aw, y - k * .2, k * (.14 + R() * .12), k * (.18 + R() * .16), mixc([196, 146, 108], s.far, .4), R);
  for (const e of [-.62, .66]) { oval(g, x + e * k, y - k * .74, k * .15, k * .16, rgb(mixc([176, 128, 100], s.far, .3))); g.fillStyle = rgb(mixc([190, 142, 108], s.far, .3)); g.fillRect(x + e * k - k * .16, y - k * .72, k * .32, k * .4); }
  for (let i = 0; i < 12; i++) palm(g, x + (i % 2 ? 1 : -1) * k * (.75 + R() * 1.6), y - k * .1, k * (.42 + R() * .22), R, c, s.far, .22);
  wall(g, -20, x - k * .56, y, k * .4, c, s.far, .12); wall(g, x + k * .56, W + 20, y, k * .4, c, s.far, .12);
  g.fillStyle = lin(g, y - k * .9, y, t(.2), t(.05)); g.fillRect(x - k * .58, y - k * .86, k * 1.16, k * .86); g.fillStyle = t(.16); for (let i = 0; i < 12; i++) g.fillRect(x - k * .58 + i * k * .0985, y - k * .915, k * .055, k * .06);
  for (const v of [.8, .72]) { g.fillStyle = t(.45, dk); g.fillRect(x - k * .58, y - k * v, k * 1.16, k * .012); }
  g.strokeStyle = t(.4, dk); g.lineWidth = Math.max(.8, k * .006); g.beginPath(); for (let i = 0; i < 17; i++) { const X = x - k * .545 + i * k * .068; g.moveTo(X, y - k * .785); g.lineTo(X + k * .024, y - k * .752); g.lineTo(X, y - k * .72); g.lineTo(X - k * .024, y - k * .752); g.closePath(); } g.stroke();
  for (const [e, w, h] of [[0, .4, .66], [-.4, .25, .5], [.4, .25, .5]]) { g.beginPath(); pointed(g, x + e * k, w * k * 1.18, y, y - (h + .04) * k); g.fillStyle = t(.4); g.fill(); g.beginPath(); pointed(g, x + e * k, w * k, y, y - h * k); g.fillStyle = lin(g, y - h * k, y, rgb([70, 42, 48]), rgb([128, 82, 66])); g.fill(); g.beginPath(); pointed(g, x + e * k, w * k * .42, y, y - h * k * .52); g.fillStyle = rgb([44, 28, 34]); g.fill(); }
  for (let i = 0; i < 6; i++) { const w = k * (.62 + i * .06), Y = y + i * k * .034; g.fillStyle = t(.34 - i * .03); g.fillRect(x - w, Y, w * 2, k * .02); g.fillStyle = t(.32, dk); g.fillRect(x - w, Y + k * .02, w * 2, k * .015); }
  g.fillStyle = lin(g, hor - H * .1, hor + H * .16, rgb(s.far, 0), rgb(s.far, .34), rgb(s.far, 0)); g.fillRect(0, hor - H * .1, W, H * .26); return cv;
}
// G: the land between the two towns, seen from a height
const geoG = (m) => { const { H, hor, aw } = m, D = H - hor, sx = aw * (m.wide ? .2 : .22), bx = aw * (m.wide ? .7 : .74), sy = hor + D * .15, by = hor + D * .3, f = [aw * .4, hor + D * .62, D * .034]; return { S: [sx, sy], B: [bx, by], f, stem: bez([[aw * .3, H * 1.02, D * .09], [aw * .36, hor + D * .9, D * .07], [aw * .44, hor + D * .76, D * .05], f]), toS: bez([f, [aw * .37, hor + D * .5, D * .028], [sx + aw * .08, hor + D * .38, D * .016], [sx, sy, D * .006]]), toB: bez([f, [aw * .35, hor + D * .46, D * .028], [bx - aw * .22, hor + D * .52, D * .024], [bx, by, D * .01]]) }; };
function paintBetween(m) {
  const [cv, g] = sheet(m.W, m.H, m.q), { W, H, hor, aw, u } = m, s = DAWN, R = rng(478), G = geoG(m), D = H - hor; sky(g, W, hor, s, 81); ridges(g, W, H, hor, s, 81, .8); plain(g, W, hor - 1, H, s.a, s.b, s.far, 81, { tuft: [92, 116, 56] });
  for (let i = 0; i < 46; i++) { const v = .16 + .8 * R() ** 1.3, x = R() * W, y = hor + D * v, w = aw * (.05 + .12 * v) * (1 + R()), h = D * .06 * (.3 + v), c = [[122, 146, 76], [146, 156, 84], [164, 160, 94], [104, 134, 70]][R() * 4 | 0]; g.save(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y - h * .15); g.lineTo(x + w * .9, y + h); g.lineTo(x - w * .12, y + h * 1.1); g.closePath(); g.fillStyle = rgb(mixc(c, s.far, .45 * (1 - v)), .42); g.fill(); g.clip(); g.strokeStyle = 'rgba(60,72,30,.25)'; g.lineWidth = 1; for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(x + w * k / 13, y - h * .2); g.lineTo(x + w * (k / 13 * 1.02 - .12), y + h * 1.2); g.stroke(); } g.restore(); }
  const rv = bez([[-aw * .1, hor + D * .1, D * .012], [aw * .55, hor + D * .12, D * .02], [aw * .5, hor + D * .36, D * .035], [W * 1.05, hor + D * .47, D * .06]], 60), e = (k, w) => rv.map(([x, y, h]) => [x, y + k * h * w]); poly(g, e(-1, 1.5).concat(e(1, 1.5).reverse()), 'rgba(86,120,62,.7)'); poly(g, e(-1, 1).concat(e(1, 1).reverse()), lin(g, hor, hor + D * .5, rgb([196, 214, 210]), rgb([104, 156, 172])));
  samarra(g, G.S[0], G.S[1], u * (m.wide ? .36 : .34), s.far, .3);
  { const [x, y] = G.B, k = u * (m.wide ? .5 : .46), c = [212, 176, 128]; for (const [o, r] of [[-1.3, .3], [.95, .36], [-.1, .52]]) { g.fillStyle = rgb(mixc([206, 170, 124], s.far, .2)); g.fillRect(x + o * k - r * k, y - k * 1.05, r * k * 2, k * .7); oval(g, x + o * k, y - k * 1.05, r * k, r * k * 1.05, rgb(mixc([188, 150, 112], s.far, .16))); oval(g, x + o * k - r * k * .3, y - k * 1.15, r * k * .4, r * k * .6, rgb([244, 220, 176], .3)); }
    for (let i = 0; i < 24; i++) house(g, x + L(-2.1, 1.9, (i * .618) % 1) * k, y - k * (.4 - i * .013), k * (.3 + R() * .26), k * (.34 + R() * .34), mixc(mixc(c, [180, 134, 100], R()), s.far, .14), R); for (const o of [-1.75, 1.55]) { g.fillStyle = rgb(mixc([218, 182, 134], s.far, .14)); g.fillRect(x + o * k, y - k * 1.7, k * .13, k * 1.5); oval(g, x + o * k + k * .065, y - k * 1.7, k * .09, k * .1, rgb([196, 156, 116])); }
    for (let i = 0; i < 8; i++) palm(g, x + L(-2.4, 2.4, (i * .618) % 1) * k, y - k * .08, k * (.7 + R() * .4), R, c, s.far, .14); wall(g, x - k * 2.2, x + k * 2.2, y, k * .4, c, s.far, .12); g.beginPath(); pointed(g, x, k * .4, y, y - k * .5); g.fillStyle = '#4a3230'; g.fill(); }
  for (let i = 0; i < 20; i++) { const v = .35 + R() * .6, x = R() * W; if (Math.abs(x - aw * .4) > aw * .14) palm(g, x, hor + D * v, u * (.25 + v * .45), R, s.b, s.far, .3 * (1 - v)); }
  g.fillStyle = lin(g, hor - H * .04, hor + D * .3, rgb(s.far, 0), rgb(s.far, .5), rgb(s.far, 0)); g.fillRect(0, hor - H * .04, W, D * .4); return cv;
}

// ---------- the two rooms, in units of a standing man; x 0 = the middle of the view, y 0 = the line they stand on ----------
const BY = -.42, MIH = { x: -.46, w: .56, top: -1.72 }, COUCH = .7, CY = .22, JX = .86;
const star8 = (g, x, y, r) => { for (const a of [0, Math.PI / 4]) for (let i = 0; i <= 4; i++) { const t = a + i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } };
const PALE = { wall: ['#8f7a5a', '#cdb68d', '#b89d72'], lo: 'rgba(74,50,24,.3)', hi: 'rgba(255,244,214,.5)', gilt: 'rgba(126,84,30,.75)', dado: ['#d8c49c', '#b39a6e'], beam: ['#5c3f26', '#7d5936'], floor: ['#a98d66', '#7d6446', '#3c3022'], rug: ['#7c2f2c', '#23503f', '#d8bb7c'] }; // the house of scenes/ahmad.js
const ROSE = { wall: ['#7d6a60', '#c4aa94', '#ab8d78'], lo: 'rgba(60,34,30,.28)', hi: 'rgba(255,238,222,.42)', gilt: 'rgba(64,78,104,.6)', dado: ['#8d9aa2', '#5f7180'], beam: ['#4c3630', '#6b4c3e'], floor: ['#a08874', '#75604f', '#382c26'], rug: ['#2f4666', '#8a5a34', '#dcc49a'] };
function shell(m, c, seed) { // wall, ceiling, floor
  const [cv, g] = sheet(m.W, m.H, m.d), R = rng(seed), X0 = -m.cx / m.fh - .1, X1 = (m.W - m.cx) / m.fh + .1, Y0 = -m.iy / m.fh - .1, Y1 = (m.H - m.iy) / m.fh + .1, w = X1 - X0; g.translate(m.cx, m.iy); g.scale(m.fh, m.fh);
  g.fillStyle = lin(g, -2.6, BY, ...c.wall); g.fillRect(X0, Y0, w, BY - Y0); for (let i = 0; i < 130; i++) oval(g, X0 + R() * w, Y0 + R() * (BY - Y0), .08 + R() * .35, .03 + R() * .12, R() > .5 ? c.lo.replace(/[\d.]+\)$/, '.045)') : c.hi.replace(/[\d.]+\)$/, '.05)'));
  const top = -2.4; g.fillStyle = lin(g, top - 1.3, top, '#1d130b', c.beam[0]); g.fillRect(X0, Y0, w, top - Y0);
  for (let x = Math.floor(X0 / .2) * .2; x < X1; x += .2) { const u = (x + .055) * 1.9; g.globalAlpha = .55; poly(g, [[x, top], [x + .11, top], [u + .1, top - 1.3], [u - .1, top - 1.3]], c.beam[1]); g.globalAlpha = 1; }
  g.fillStyle = lin(g, top - 1.2, top - .1, 'rgba(9,8,5,.85)', 'rgba(9,8,5,0)'); g.fillRect(X0, Y0, w, top - Y0); for (let x = Math.floor(X0 / .2) * .2; x < X1; x += .2) { g.fillStyle = lin(g, top - .02, top + .11, c.beam[1], c.beam[0]); g.fillRect(x, top - .02, .11, .13); } g.fillStyle = c.lo; g.fillRect(X0, top + .11, w, .07);
  g.fillStyle = lin(g, BY, Y1, ...c.floor); g.fillRect(X0, BY, w, Y1 - BY); g.strokeStyle = c.lo; g.lineWidth = 1.3 / m.fh; g.globalAlpha = .6; g.beginPath(); for (let i = -30; i <= 40; i++) { g.moveTo(i * .22, BY); g.lineTo(i * .22 * 2.1, Y1 + .4); } for (let y = BY + .04, s = .04; y < Y1; y += s *= 1.28) { g.moveTo(X0, y); g.lineTo(X1, y); } g.stroke(); g.globalAlpha = 1; g.fillStyle = lin(g, BY, BY + .1, 'rgba(10,6,2,.42)', 'rgba(10,6,2,0)'); g.fillRect(X0, BY, w, .1);
  return { cv, g, X0, X1, Y0, Y1, w, top, R };
}
function carpet(g, c, x0, x1, y0, y1, diamonds) {
  const Q = (u, v) => [L(x0, x1, u) + (u - .5) * (v - .5) * .5, L(y0, y1, v)], quad = (a, b) => { g.beginPath(); [[a, b], [1 - a, b], [1 - a, 1 - b], [a, 1 - b]].forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...Q(...p))); g.closePath(); }, r = c.rug;
  g.save(); g.translate(0, .02); quad(-.004, 0); g.fillStyle = 'rgba(8,5,2,.3)'; g.fill(); g.restore(); quad(0, 0); g.fillStyle = r[0]; g.fill(); g.strokeStyle = r[2]; g.lineWidth = .009; quad(.018, .045); g.stroke(); quad(.03, .08); g.fillStyle = r[1]; g.fill(); quad(.075, .18); g.fillStyle = r[0]; g.fill(); g.stroke();
  g.lineWidth = .007; for (let i = 0; i < 25; i++) for (const v of [.13, .87]) { const [x, y] = Q(.05 + i / 24 * .9, v); g.save(); g.translate(x, y); g.scale(1, .42); g.beginPath(); if (diamonds) { g.moveTo(-.035, 0); g.lineTo(0, -.035); g.lineTo(.035, 0); g.lineTo(0, .035); g.closePath(); } else star8(g, 0, 0, .03); g.stroke(); g.restore(); }
  for (let i = 0; i < 5; i++) { const [x, y] = Q(.14 + i * .18, .5); g.save(); g.translate(x, y); g.scale(1, .36); for (const [q, s] of [[.17, r[1]], [.1, r[0]]]) { g.beginPath(); if (diamonds) { g.moveTo(-q, 0); g.lineTo(0, -q); g.lineTo(q, 0); g.lineTo(0, q); g.closePath(); } else star8(g, 0, 0, q); g.fillStyle = s; g.fill(); g.stroke(); } g.restore(); }
  g.lineWidth = .006; g.globalAlpha = .7; g.beginPath(); for (const u of [0, 1]) for (let i = 0; i <= 26; i++) { const [x, y] = Q(u, i / 26); g.moveTo(x, y); g.lineTo(x + (u ? .035 : -.035), y + .004); } g.stroke(); g.globalAlpha = 1;
}
const pad = (g, x, y, bw, bh, r, c) => { g.beginPath(); g.roundRect(x - bw / 2, y - bh, bw, bh, r); g.fillStyle = lin(g, y - bh, y, c[0], c[1]); g.fill(); g.strokeStyle = c[2]; g.lineWidth = .009; for (const s of [-.4, .4]) { g.beginPath(); g.moveTo(x + s * bw, y - bh + .008); g.lineTo(x + s * bw, y - .008); g.stroke(); } };
function paintMajlis(m) { // C: an ordinary sitting room: a garden door, two high lattices, a tiled dado, a mattress on a carpet
  const c = ROSE, { cv, g, X0, X1, w, top } = shell(m, c, 91), dy = -.9;
  g.fillStyle = c.gilt; g.fillRect(X0, top + .2, w, .014); g.fillRect(X0, top + .32, w, .014); g.strokeStyle = c.gilt; g.lineWidth = .012; g.beginPath(); for (let x = Math.floor(X0 / .16) * .16; x < X1; x += .16) { g.moveTo(x, top + .31); g.lineTo(x + .08, top + .22); g.lineTo(x + .16, top + .31); } g.stroke();
  g.fillStyle = lin(g, dy, BY, ...c.dado); g.fillRect(X0, dy, w, BY - dy); g.strokeStyle = 'rgba(236,232,214,.34)'; g.lineWidth = .009; g.beginPath(); for (let x = Math.floor(X0 / .2) * .2; x < X1; x += .2) for (let y = dy + .1; y < BY; y += .16) star8(g, x + .1, y + .02, .062); g.stroke(); g.fillStyle = c.gilt; g.fillRect(X0, dy - .02, w, .02);
  const gx = -.2; g.beginPath(); pointed(g, gx, .86, BY, -2.02); g.fillStyle = '#d6bfa8'; g.fill(); g.strokeStyle = c.gilt; g.lineWidth = .016; g.stroke(); g.save(); g.beginPath(); pointed(g, gx, .72, BY, -1.93); g.clip(); // the garden
  g.fillStyle = lin(g, -1.95, -1, '#8fbbd2', '#e4ead8'); g.fillRect(gx - .5, -2, 1, 1.6); const R = rng(12); for (let i = 0; i < 4; i++) palm(g, gx - .3 + i * .2, -.9, .42 + R() * .25, R, [180, 170, 120], [226, 232, 214], .3); g.fillStyle = '#c8ad88'; g.fillRect(gx - .5, -1.06, 1, .2); g.fillStyle = lin(g, -.88, BY, '#8fa766', '#b9b483'); g.fillRect(gx - .5, -.88, 1, .5); poly(g, [[gx - .06, -.88], [gx + .06, -.88], [gx + .2, BY], [gx - .2, BY]], '#dcc9a2'); for (let i = 0; i < 40; i++) { const x = gx - .4 + R() * .8; if (Math.abs(x - gx) > .15) oval(g, x, -.84 + R() * .4, .03, .03, R() < .8 ? '#6f8f48' : '#c98a7a'); } g.fillStyle = 'rgba(40,24,18,.28)'; g.fillRect(gx - .5, -2, .19, 1.7); g.restore();
  for (const x of [.86, -1.15]) { g.beginPath(); pointed(g, x, .42, -1.18, -1.86); g.fillStyle = '#d6bfa8'; g.fill(); g.save(); g.beginPath(); pointed(g, x, .34, -1.21, -1.8); g.fillStyle = '#e6ecdc'; g.fill(); g.clip(); g.strokeStyle = '#6b4c3e'; g.lineWidth = .016; g.beginPath(); for (let i = -9; i < 10; i++) { g.moveTo(x + i * .075 - .4, -1.1); g.lineTo(x + i * .075 + .4, -1.9); g.moveTo(x + i * .075 + .4, -1.1); g.lineTo(x + i * .075 - .4, -1.9); } g.stroke(); g.restore(); }
  carpet(g, c, -1.1, 1.35, -.26, .4, 1); const p = ['#7a4a40', '#55302c', '#dcc49a']; pad(g, JX - .16, -.16, .32, .28, .06, p); pad(g, JX + .18, -.16, .32, .28, .06, p); shade(g, JX, .09, .52, .3); pad(g, JX, .08, .94, .12, .05, p);
  g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[gx - .3, BY], [gx + .3, BY], [gx + .1, .1], [gx - .62, .1]], 'rgba(255,226,180,.13)'); g.restore(); return cv;
}
function paintHouse(m) { // F: the house of scenes/ahmad.js, another side of it: a door in the left wall, a mihrab, the couch
  const c = PALE, { cv, g, X0, X1, Y0, Y1, w, top } = shell(m, c, 384), dy = -.86, xc = Math.max(X0 + .42, -1.02);
  g.fillStyle = c.gilt; g.fillRect(X0, top + .18, w, .012); g.fillRect(X0, top + .335, w, .012); g.strokeStyle = c.gilt; g.lineWidth = .008; g.beginPath(); for (let x = Math.floor(X0 / .19) * .19; x < X1; x += .19) { star8(g, x, top + .264, .056); g.moveTo(x + .02, top + .264); g.arc(x, top + .264, .02, 0, TAU); } g.stroke();
  g.fillStyle = lin(g, dy, BY, ...c.dado); g.fillRect(X0, dy, w, BY - dy); g.fillStyle = c.gilt; g.fillRect(X0, dy - .014, w, .014); g.fillStyle = c.lo; g.fillRect(X0, dy, w, .02);
  for (const [o, s] of [[.007, c.lo], [0, c.hi]]) { g.strokeStyle = s; g.lineWidth = .013; g.beginPath(); for (let x = Math.floor(X0 / .3) * .3; x < X1; x += .3) for (const f of [-1, 1]) { const y = BY - .05 + o; g.moveTo(x, y); g.bezierCurveTo(x + f * .19, y - .04, x + f * .16, y - .24, x, y - .33); g.moveTo(x, y - .06); g.bezierCurveTo(x + f * .09, y - .08, x + f * .08, y - .2, x, y - .24); g.moveTo(x + f * .15, y - .33); g.bezierCurveTo(x + f * .06, y - .31, x + f * .07, y - .21, x + f * .15, y - .18); } g.stroke(); }
  // the mihrab: a frame of stucco, two small columns, a deep niche
  for (const [e, s] of [[.24, c.dado[0]], [.2, c.gilt], [.18, c.dado[1]]]) { g.fillStyle = s; g.fillRect(MIH.x - (MIH.w + e) / 2, MIH.top - e * .7, MIH.w + e, BY - MIH.top + e * .7); } g.strokeStyle = c.hi; g.lineWidth = .008; g.beginPath(); for (let i = 0; i < 5; i++) star8(g, MIH.x - .28 + i * .14, MIH.top - .062, .04); for (let y = MIH.top + .1; y < BY - .04; y += .14) for (const s of [-1, 1]) star8(g, MIH.x + s * .325, y, .03); g.stroke();
  g.beginPath(); pointed(g, MIH.x, MIH.w, BY, MIH.top); g.fillStyle = '#e0cda4'; g.fill(); g.beginPath(); pointed(g, MIH.x, MIH.w - .08, BY, MIH.top + .06); const q = g.createLinearGradient(MIH.x - .26, 0, MIH.x + .26, 0); q.addColorStop(0, '#4c3c28'); q.addColorStop(.5, '#86704c'); q.addColorStop(1, '#a88f64'); g.fillStyle = q; g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(236,214,160,.4)'; g.lineWidth = .008; g.beginPath(); for (let i = -6; i <= 6; i++) { g.moveTo(MIH.x, -1.3); g.lineTo(MIH.x + i * .07, -1.8); } g.moveTo(MIH.x - .3, -1.3); g.lineTo(MIH.x + .3, -1.3); g.moveTo(MIH.x - .3, -1.27); g.lineTo(MIH.x + .3, -1.27); g.stroke(); g.restore();
  for (const s of [-1, 1]) { const x = MIH.x + s * (MIH.w / 2 - .02); g.fillStyle = '#c9b487'; g.fillRect(x - .018, -1.28, .036, .86); g.fillStyle = '#8c7448'; g.fillRect(x + .006, -1.28, .012, .86); g.fillStyle = '#e6d6ae'; g.fillRect(x - .03, -1.32, .06, .05); g.fillRect(x - .03, BY - .04, .06, .04); }
  // the left wall, aslant, and the door in it: daylight on a courtyard
  const G = (t, y) => { const x = L(X0 - .1, xc, t), s = 1 + (xc - x) * .95; return [x, -1.3 + (y + 1.3) * s]; }; poly(g, [G(0, -4.6), G(1, -4.6), G(1, BY), G(0, BY)], lin(g, -2.6, 0, '#6d5b41', '#a48b62', '#8c7350')); poly(g, [G(0, dy), G(1, dy), G(1, BY), G(0, BY)], '#a8905f'); poly(g, [G(0, -4.6), G(1, -4.6), G(1, top), G(0, top)], '#33230f');
  for (const y of [top + .18, top + .335, dy - .01]) { g.strokeStyle = c.gilt; g.lineWidth = .014; g.beginPath(); g.moveTo(...G(0, y)); g.lineTo(...G(1, y)); g.stroke(); }
  const door = (a, b, tp) => [G(a, BY), G(a, tp + .3), G(L(a, b, .2), tp + .08), G((a + b) / 2, tp), G(L(a, b, .8), tp + .08), G(b, tp + .3), G(b, BY)]; poly(g, door(-.02, .86, -1.92), '#d8c49c'); poly(g, door(.06, .8, -1.84), lin(g, -1.9, 0, '#b9d2d6', '#efe4c4', '#d9c295')); { g.save(); g.beginPath(); door(.06, .8, -1.84).forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.clip(); palm(g, L(X0, xc, .5), -.75, .5, rng(4), [180, 170, 120], [230, 226, 200], .25); poly(g, [G(0, -.86), G(1, -.86), G(1, -.66), G(0, -.66)], '#cbb083'); poly(g, [G(.62, -2), G(.9, -2), G(.9, 0), G(.62, 0)], 'rgba(60,42,22,.4)'); g.restore(); }
  g.fillStyle = 'rgba(40,26,12,.35)'; g.fillRect(xc - .012, top, .02, BY - top);
  carpet(g, c, -1.02, 1.3, -.28, .42, 0);
  // the couch: turned legs, a low back, a crimson cushion (his own green stays the only green on it); it stands out in the room, nearer to us than the men and the mihrab
  const x = COUCH, wd = '#6e4526', hi = '#a5713f'; g.translate(0, CY); shade(g, x, -.02, .56, .34); for (const s of [-.43, .43]) { g.fillStyle = wd; g.fillRect(x + s - .03, -.62, .06, .6); oval(g, x + s, -.64, .042, .042, hi); oval(g, x + s, -.12, .044, .026, hi); } g.fillStyle = lin(g, -.6, -.3, hi, wd); g.fillRect(x - .42, -.57, .84, .06); for (let i = 0; i < 11; i++) { g.fillStyle = wd; g.fillRect(x - .37 + i * .073, -.52, .016, .24); } g.fillStyle = lin(g, -.32, -.2, hi, wd); g.fillRect(x - .46, -.3, .92, .1); g.strokeStyle = 'rgba(243,217,143,.55)'; g.lineWidth = .008; g.beginPath(); for (let i = 0; i < 12; i++) star8(g, x - .4 + i * .073, -.25, .024); g.stroke(); pad(g, x, -.29, .84, .085, .035, ['#a04a40', '#6e2a28', '#e0c080']);
  return cv;
}

// ---------- who is who ----------
const MEN = [[118, 74, 50], [62, 82, 116], [142, 110, 62], [98, 66, 92]], TC = [[234, 224, 200], [216, 196, 158], [240, 234, 220], [206, 178, 140]], COAT = [[128, 98, 72], [156, 134, 108], [104, 82, 68]], PACK = [[142, 62, 48], [70, 92, 124], [168, 122, 62]], SACK = [[186, 148, 96], [150, 96, 68], [204, 178, 134], [122, 104, 120], [172, 122, 72]];
const dress = (i, rim, more) => ({ robe: rgb(MEN[i % 4]), inner: 'rgb(222,206,172)', tc: rgb(TC[i % 4]), sash: '#3a2430', rim: rim && [rim, -.012], ...more });
// the caravan strung out behind its leader; d: the way it faces; each member [what, behind, down the picture, which]
const TRAIN = [['man', 0, .1, 0], ['mule', 1.12, -.04, 0], ['man', 1.95, .16, 1], ['donkey', 2.75, .02, 1], ['man', 3.55, -.06, 2], ['mule', 4.5, .1, 2], ['man', 5.35, .16, 3]];
function caravan(g, x, y, u, d, walk, ph, T, rim, bow = 0, n = 7) {
  TRAIN.slice(0, n).sort((a, b) => a[2] - b[2]).forEach(([k, o, dy, i]) => { const X = x - d * o * u, Y = y + dy * u; if (k === 'man') { shade(g, X, Y, u * .24); man(g, X, Y, u, d, dress(i, rim, { walk, ph: ph + i * 1.7, bow: bow * (.6 + .4 * hash(i, 3)) })); } else { shade(g, X, Y, u * .5); equid(g, X, Y, u * (k === 'mule' ? .8 : .66), d, { kind: k, coat: COAT[i % 3], pack: rgb(PACK[i % 3]), walk, ph: ph + i * 2.1, t: T, low: .1 + .3 * (1 - walk) }); } });
}
const CUT = [.112, .22, .446, .58, .686, .916];
const SETS = [
  // A
  { paint: (m) => paintTownRoad(m, MORN, 5), draw(g, p, T, m) {
    const { u, gy, aw } = m, k = ease.out(seg(p, -.05, .05)), x = L(aw * 1.5, aw * (m.wide ? .42 : .44), k), go = 1 - smooth(seg(p, .035, .05)), rim = 'rgba(255,240,206,.45)', news = smooth(seg(p, .07, .088));
    for (const [e, i, dy] of [[-.95, 3, 0], [-1.42, 1, .14]]) { const X = aw * (m.wide ? .42 : .44) + e * u; shade(g, X, gy + dy * u, u * .24); man(g, X, gy + dy * u, u * .97, 1, dress(i, rim, { robe: ['rgb(128,120,104)', 'rgb(104,88,76)'][i % 2], bow: news * .1 })); }
    caravan(g, x, gy, u, -1, go, x / u * 5, T, rim, news * .24);
  } },
  // B
  { paint: paintRiver, draw(g, p, T, m) {
    const { W, H, hor, u, gy, aw, bank } = m, y0 = hor + H * .04, R = rng(8); // glints on the water
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (let i = 0; i < 150; i++) { const v = R(), x = R() * W, y = L(y0, bank - 4, v * v), a = Math.max(0, Math.sin(T * (.6 + R()) + R() * 7 + p * 60)) * .34; g.strokeStyle = `rgba(255,246,216,${a.toFixed(3)})`; g.lineWidth = .8 + v * 1.6; const l = 4 + v * 26; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.stroke(); } g.restore();
    const s = u * (m.wide ? .3 : .36), bx = L(aw * .72, aw * .4, seg(p, .11, .22)), by = hor + H * .075 + Math.sin(T * .8) * .8; // the boat: a hull, a mast, one sail, an awning; nobody on it
    g.save(); g.translate(bx, by); g.scale(s, s); g.globalAlpha = .35; g.fillStyle = '#28424a'; g.beginPath(); g.ellipse(0, .12, .8, .07, 0, 0, TAU); g.fill(); poly(g, [[-.06, .1], [.5, .16], [.05, .75]], 'rgba(240,232,206,.5)'); g.globalAlpha = 1; g.beginPath(); g.moveTo(-.85, -.16); g.quadraticCurveTo(-.6, .13, 0, .13); g.quadraticCurveTo(.62, .13, .92, -.24); g.quadraticCurveTo(.4, -.04, 0, -.05); g.quadraticCurveTo(-.5, -.05, -.85, -.16); g.closePath(); g.fillStyle = '#5a4236'; g.fill(); g.beginPath(); g.moveTo(-.62, -.04); g.lineTo(-.6, -.24); g.quadraticCurveTo(-.36, -.4, -.12, -.24); g.lineTo(-.1, -.02); g.closePath(); g.fillStyle = '#8e7a62'; g.fill(); g.strokeStyle = '#4a352c'; g.lineWidth = .04; g.beginPath(); g.moveTo(.05, 0); g.lineTo(.08, -1.2); g.stroke(); g.beginPath(); g.moveTo(-.12, -1.18); g.quadraticCurveTo(.62, -.8 + Math.sin(T) * .02, .74, -.18); g.quadraticCurveTo(.3, -.3, .06, -.2); g.closePath(); g.fillStyle = '#ece2c6'; g.fill(); g.restore();
    const rim = 'rgba(255,250,226,.45)', X = aw * (m.wide ? .16 : .17); shade(g, X - u * .1, gy + u * .02, u * .5); equid(g, X - u * .15, gy, u * .8, 1, { kind: 'mule', coat: COAT[0], pack: rgb(PACK[0]), t: T, low: .35 + .05 * Math.sin(T * .5) }); // the men on the near bank, waiting
    [[.72, .12, 0], [1.2, -.02, 1], [1.7, .16, 2], [2.25, .02, 3]].forEach(([e, dy, i]) => { shade(g, X + e * u, gy + dy * u, u * .24); man(g, X + e * u, gy + dy * u, u, i === 2 && p > .165 ? -1 : 1, dress(i, rim, { back: i !== 2 || p <= .165 })); });
  } },
  // C
  { room: 1, paint: paintMajlis, draw(g, p, T, m) {
    const inn = smooth(seg(p, .215, .238)), say = smooth(seg(p, .345, .355)) * (1 - smooth(seg(p, .375, .388))), ask = smooth(seg(p, .385, .4)) * (1 - smooth(seg(p, .436, .445)));
    seat(g, JX, -.01, 1, -.5 - say * .5, dress(2, null, { robe: 'rgb(112,92,76)' }));
    [[-1.02, .02, 0], [-.7, .2, 1], [-.36, .04, 3]].forEach(([x, y, i]) => { x -= (1 - inn) * .9; shade(g, x, y, .24); man(g, x, y, 1, 1, dress(i, null, { walk: inn > 0 && inn < 1 ? 1 : 0, ph: x * 9, bow: .16 * smooth(seg(p, .238, .246)) * (1 - smooth(seg(p, .256, .266))) + (i === 1 ? ask * .07 : 0) })); });
    g.globalAlpha = smooth(seg(p, .236, .244));
    [[-.08, .2], [.1, .27], [.28, .19], [.2, .36], [.4, .32]].forEach(([x, y], i) => { const a = .29 + i * .008; purse(g, x, y, .17, SACK[i], smooth(seg(p, a, a + .008)) * (1 - .55 * smooth(seg(p, .336, .35)))); });
  } },
  // D
  { paint: paintPalace, draw(g, p, T, m) {
    const { aw, gy, u } = m, h = u * .62, k = smooth(seg(p, .54, .59)), w = k > 0 && k < 1 ? 1 : 0, x = L(aw * .56, aw * 1.02, k), rim = 'rgba(255,214,150,.6)'; caravan(g, x, gy, h, 1, w, x / h * 5, T, rim, 0, 6);
    const a = smooth(seg(p, .53, .54)), X = x + h * 1.15; if (a > 0) { g.save(); g.globalAlpha = a; shade(g, X, gy + h * .05, h * .24); man(g, X, gy + h * .05, h * 1.02, 1, dress(1, rim, { robe: 'rgb(74,70,82)', tc: 'rgb(196,120,84)', walk: w, ph: x / h * 5 })); g.restore(); } // the escort
  } },
  // E
  { paint: (m) => paintTownRoad(m, LATE, 5), draw(g, p, T, m) {
    const { u, gy, aw } = m, rim = 'rgba(255,214,150,.6)', out = smooth(seg(p, .585, .61)), back = smooth(seg(p, .656, .69)), turned = p > .656;
    const x0 = aw * (m.wide ? .34 : .4), hx = L(L(-u, x0, out), x0 - aw * .7, back), w = (out > 0 && out < 1) || (back > 0 && back < 1) ? 1 : 0; // he comes from the town's side, and leads them back
    const xs = L(aw * .56, aw * .56 - aw * .7, back), y = (d) => gy + d * u; // the party, halted; nearest the servant first
    [['mule', 2.55, -.06, 0], ['man', .62, -.04, 1], ['donkey', 3.6, .06, 1], ['man', 0, .1, 0], ['man', 1.18, .14, 3], ['man', 1.75, .02, 2]].forEach(([k, o, dy, i]) => { const X = xs + o * u * .92 + (m.wide ? 0 : u * .1), d = (p > .605 + i * .003) ? -1 : 1, wk = back > 0 && back < 1 ? 1 : 0; if (k === 'man') { shade(g, X, y(dy), u * .24); man(g, X, y(dy), u, d, dress(i, rim, { walk: wk, ph: X / u * 5 + i })); } else { shade(g, X, y(dy), u * .5); equid(g, X, y(dy), u * (k === 'mule' ? .8 : .66), turned ? -1 : 1, { kind: k, coat: COAT[i], pack: rgb(PACK[i]), walk: wk, ph: X / u * 5, t: T, low: .3 * (1 - wk) + .1 }); } });
    shade(g, hx, y(.1), u * .22); man(g, hx, y(.1), u * .92, turned ? -1 : 1, { robe: 'rgb(196,176,146)', inner: 'rgb(236,224,198)', tc: 'rgb(150,112,84)', sash: '#6b4632', rim: [rim, -.012], walk: w, ph: hx / u * 5 });
  } },
  // F
  { room: 1, paint: paintHouse, draw(g, p, T, m, st) {
    // he: nothing here depends on p
    { const x = COUCH * m.fh, y = (CY - .36) * m.fh; g.save(); g.scale(1 / m.fh, 1 / m.fh); shade(g, x, y, m.fh * .22, .3); Holy.draw(g, { who: 'mahdi', child: true, pose: 'sit', x, y, h: .74 * m.fh, t: T, amb: 1, glow: 0 }); g.restore(); }
    [[-1.0, -.22, 0], [-.42, -.22, 2], [-.72, -.02, 1], [-.12, -.02, 3]].forEach(([x, y, i], n) => {
      const inn = smooth(seg(p, .684 + n * .004, .716 + n * .004)), turn = p > .864 + n * .0025, dn = seg(p, .878 + n * .0012, .8945 + n * .0012), X = x - (1 - inn) * 1.5, greet = smooth(seg(p, .728, .735)) * (1 - smooth(seg(p, .745, .752))) * .14, o = dress(i, null, { back: turn, walk: inn > 0 && inn < 1 ? 1 : 0, ph: X * 9, bow: greet }); shade(g, X, y, L(.24, .27, dn));
      if (dn < .24) { g.save(); g.translate(X, y); g.scale(1, 1 - dn); man(g, 0, 0, 1, 1, o); g.restore(); } else prostrate(g, X, y, 1, smooth(seg(dn, .3, 1)), o); // down to the knees, then forward to the floor
    });
    g.globalAlpha = smooth(seg(p, .716, .724)); // set down once they stand before him
    [-.03, -.46, -.89].forEach((x, i) => purse(g, x, .19, .165, SACK[i], smooth(seg(p, .8 + i * .006, .808 + i * .006)) * (1 - smooth(seg(p, .856, .864))))); g.globalAlpha = 1;
    st.words = [['حمل فلانٌ كذا', -.05, .803, .826, 1], ['وحمل فلانٌ كذا', -.83, .809, .829], ['ثيابنا', -.03, .834, .858], ['ورحالنا', -.46, .839, .858, 1], ['الدوابّ', -.89, .844, .858]]; // over the purses, in reading order
  } },
  // G
  { paint: paintBetween, draw(g, p, T, m) {
    const { H, hor, u, W, aw } = m, G = geoG(m), k = smooth(seg(p, .935, .985)), old = 1 - .82 * smooth(seg(p, .93, .965)); roadTo(g, G.toS, DAWN.road, .92 * old); const n = Math.max(1, Math.round(k * 36)); if (k > 0) roadTo(g, G.toB.slice(0, n + 1), DAWN.road, .95); roadTo(g, G.stem, DAWN.road, .95);
    const way = G.stem.concat(G.toB.slice(1)), f = L(.34, .86, smooth(seg(p, .92, .99))), at = (v) => { const i = Math.min(way.length - 2, Math.max(0, v * (way.length - 1))), a = i | 0; return way[a].map((q, j) => L(q, way[a + 1][j], i - a)); }; // the caravan takes the new road
    const items = [0, 1, 2, 3, 4].map((i) => [i, at(f - i * (m.wide ? .1 : .115))]).sort((a, b) => a[1][1] - b[1][1]), w = p < .99 ? 1 : 0; items.forEach(([i, [x, y]]) => { const D = H - hor, h = u * (m.wide ? .2 + .42 * (y - hor) / D : .28 + .4 * (y - hor) / D); shade(g, x, y, h * .3); if (i % 2) equid(g, x, y, h * .8, 1, { kind: i === 1 ? 'mule' : 'donkey', coat: COAT[i % 3], pack: rgb(PACK[i % 3]), walk: w, ph: p * 420 + i, t: T, low: .1 }); else man(g, x, y, h, 1, dress(i, 'rgba(255,240,206,.4)', { walk: w, ph: p * 420 + i })); });
    const fs = m.wide ? 30 : 21; label(g, 'سرّ من رأى', G.S[0], G.S[1] + fs * 1.5, fs, 1, W); label(g, 'بغداد', G.B[0], G.B[1] + fs * 1.5, fs, smooth(seg(p, .955, .975)), W);
  } },
];

S.wafd = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), oy = Hc - H, T = reduced && t === 0 ? 1.3 : t; // a still page: the picture keeps one screen at the stage's foot
    const key = [W, H, d].join(); if (st.key !== key) { st.key = key; st.bg = []; st.m = { W, H, d, q: Math.min(d, 1.5), wide, aw: W * (wide ? .64 : 1), hor: H * (wide ? .5 : .58), u: wide ? Math.min(H * .17, W * .1) : Math.min(W * .21, H * .105), gy: H * (wide ? .82 : .815), bank: H * (wide ? .72 : .74), fh: wide ? Math.min(H * .355, W * .206) : Math.min(W * .4, H * .19), cx: W * (wide ? .302 : .49), iy: H * (wide ? .81 : .815) }; }
    const m = st.m; let i = 0; while (i < CUT.length && p >= CUT[i]) i++; const s = SETS[i], bg = st.bg[i] ||= s.paint(m); if (st.bg[i + 1] === undefined && SETS[i + 1] && !reduced && seg(p, i ? CUT[i - 1] : -.05, CUT[i]) > .5) st.bg[i + 1] = SETS[i + 1].paint(m); // the next set is painted ahead of its cut
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round'; g.fillStyle = '#0a0d0a'; g.fillRect(0, 0, W, Hc);
    g.save(); g.beginPath(); g.rect(0, oy, W, H); g.clip(); g.translate(0, oy); g.save(); st.words = null;
    const a = i ? CUT[i - 1] : -.05, b = CUT[i] ?? 1, z = 1 + .035 * smooth(seg(p, a, b)); g.translate(m.aw * .5, H * .8); g.scale(z, z); g.translate(-m.aw * .5, -H * .8); g.drawImage(bg, 0, 0, W, H);
    if (s.room) { g.translate(m.cx, m.iy); g.scale(m.fh, m.fh); } s.draw(g, p, T, m, st); g.restore();
    if (st.words) for (const [w, x, i0, i1, up] of st.words) { const k = ease.out(seg(p, i0, i0 + .008)), al = smooth(seg(p, i0, i0 + .007)) * (1 - smooth(seg(p, i1, i1 + .005))); label(g, w, m.cx + (window.EN?.on ? -.92 - x : x) * m.fh, m.iy + L(.12, -.05, k) * m.fh - (up && window.EN?.on ? (wide ? 60 : 34) : 0), wide ? 32 : 18, al, m.aw); } // English is wider than the purses: every other slip stands one row higher
    let veil = 0; for (const c of CUT) veil = Math.max(veil, 1 - seg(Math.abs(p - c), .0015, .008)); if (veil > 0) { g.fillStyle = `rgba(9,13,10,${veil.toFixed(3)})`; g.fillRect(0, 0, W, H); }
    g.fillStyle = lin(g, H * .86, H, 'rgba(9,13,10,0)', 'rgba(9,13,10,.55)'); g.fillRect(0, H * .86, W, H * .14); g.restore();
  },
};
})();
