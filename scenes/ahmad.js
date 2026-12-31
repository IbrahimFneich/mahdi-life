(() => {
// بقيّة الله في أرضه (Kamal al-Din 2:384, Ahmad b. Ishaq's own report): one sitting room, one view, no cuts.
//   0–.075     Ahmad comes in and sits            .085–.165  he is spoken to first, before he asks
//   .175–.262  the window: cloud, rain, the fields come up («وبه ينزّل الغيث»); then the sun is back, before anyone rises
//   .268–.35   the question; the father rises, crosses and goes in; the curtain falls behind him; the room waits
//   .36–.408   the curtain is drawn and he comes out with the boy on his shoulder; they stay so to the end
//   .60–.80    gold light, dusk, night; the lamp is lit (.7–.73)      .785–.845  Ahmad leans to ask for a sign
//   .855–.925  the boy's word (still picture: .9)                     .937–1     Ahmad rises and goes out glad
// The father is drawn only by Holy.draw ('askari'), the boy only by Holy.draw ('mahdi', child: true). What the report says of
// the boy's face is read, never drawn: so no moon stands in this window, and no light brightens when he comes or fades at
// «ليغيبنّ غيبة». al-Khidr and Dhu al-Qarnayn are words only. Invented (art): the room and all in it, the window and its
// weather and hour, the clothes, the places, how the boy is carried and that he stays on the shoulder.
// ---------- the figure kit: copied from askari-life/scenes/wazir.js (S.wazir.F) ----------
const L = (a, b, k) => a + (b - a) * k;
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// a soft round light, made once per colour, drawn with 'lighter' by the caller
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => { if (r <= 0 || a <= 0) return; const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = a0; }; // keeps the caller's alpha
const turban = (g, y, tc) => {
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, y, .088, .047, -.05, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, y - .034, .062, .036, -.05, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(30,18,34,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.moveTo(-.05, y + .032); g.quadraticCurveTo(.03, y, .096, y + .012); g.stroke();
};
const HEAD = '#1a1220'; // the head under the turban: one flat dark shape for every man
// a man on foot. o: robe, inner, tc (turban), rim [css, dx] a light edge, walk 0..1 with ph, bow 0..1
function man(g, x, y, h, dir, o) {
  const w = o.walk || 0, s = Math.sin(o.ph || 0) * w, robe = o.robe;
  g.save(); g.translate(x, y - Math.abs(s) * h * .008); g.scale(h * dir, h);
  const skirt = () => { g.beginPath(); g.moveTo(-.118, -.52); g.bezierCurveTo(-.13, -.3, -.15 - w * .02, -.14, -.155 + s * .03 - w * .02, -.012); g.quadraticCurveTo(0, .014, .15 + s * .03 + w * .03, -.012); g.bezierCurveTo(.142, -.16, .13, -.32, .118, -.52); g.closePath(); };
  const top = () => { g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(.12, -.49); g.bezierCurveTo(.125, -.58, .165, -.68, .158, -.77); g.bezierCurveTo(.152, -.835, .11, -.86, .05, -.875); g.closePath(); };
  const lean = (f) => { g.save(); g.translate(0, -.5); g.rotate((o.bow || 0) * .85); g.translate(0, .5); f(); g.restore(); };
  g.fillStyle = '#120c16'; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * (.055 + s * .075) + .02, -.008, .05, .017, 0, 0, TAU); g.fill(); } // shoes
  if (o.rim) { g.save(); g.translate(o.rim[1], -.008); g.fillStyle = o.rim[0]; skirt(); g.fill(); lean(() => { top(); g.fill(); g.beginPath(); g.arc(.012, -.925, .062, 0, TAU); g.fill(); }); g.restore(); }
  g.fillStyle = robe; skirt(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.118, -.5); g.bezierCurveTo(-.13, -.3, -.15, -.14, -.155 + s * .03, -.012); g.lineTo(-.06 + s * .03, 0); g.quadraticCurveTo(-.03, -.3, -.05, -.5); g.closePath(); g.fill();
  g.fillStyle = o.inner; g.beginPath(); g.moveTo(.035, -.5); g.lineTo(.085, -.5); g.lineTo(.105 + s * .03, -.01); g.lineTo(.03 + s * .03, 0); g.closePath(); g.fill();
  lean(() => {
    g.fillStyle = robe; top(); g.fill();
    g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(-.05, -.49); g.quadraticCurveTo(-.02, -.7, -.06, -.86); g.closePath(); g.fill();
    g.fillStyle = o.inner; g.beginPath(); g.moveTo(0, -.875); g.lineTo(.05, -.872); g.lineTo(.088, -.49); g.lineTo(.035, -.49); g.closePath(); g.fill();
    g.fillStyle = o.sash || '#2b1a26'; g.fillRect(-.122, -.535, .244, .042);
    g.fillStyle = robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .008; // the sleeves, folded before him
    g.beginPath(); limb(g, [[-.115, -.78], [-.1, -.64], [.05, -.565]], [.05, .052, .036]); g.fill(); g.stroke();
    g.beginPath(); limb(g, [[.118, -.78], [.15, -.65], [.07, -.58]], [.045, .046, .036]); g.fill(); g.stroke();
    g.fillStyle = HEAD; g.fillRect(-.022, -.9, .06, .05); g.beginPath(); g.ellipse(.014, -.915, .05, .06, 0, 0, TAU); g.fill();
    turban(g, -.962, o.tc);
  });
  g.restore();
}
// a man seated cross-legged; turn -1..1 leans him toward one side; o.back: seen from behind, no opening in the robe
function seat(g, x, y, h, turn, o) {
  g.save(); g.translate(x, y); g.transform(h, 0, -turn * .13 * h, h, 0, 0);
  const body = () => { g.beginPath(); g.moveTo(-.045, -.49); g.bezierCurveTo(-.1, -.475, -.148, -.455, -.155, -.39); g.bezierCurveTo(-.17, -.28, -.185, -.19, -.25, -.125); g.bezierCurveTo(-.32, -.07, -.31, 0, -.24, .006); g.quadraticCurveTo(0, .03, .24, .006); g.bezierCurveTo(.31, 0, .32, -.07, .25, -.125); g.bezierCurveTo(.185, -.19, .17, -.28, .155, -.39); g.bezierCurveTo(.148, -.455, .1, -.475, .045, -.49); g.closePath(); };
  if (o.rim) { g.save(); g.translate(o.rim[1], -.01); g.fillStyle = o.rim[0]; body(); g.fill(); g.beginPath(); g.arc(.012, -.545, .064, 0, TAU); g.fill(); g.restore(); }
  g.fillStyle = o.robe; body(); g.fill();
  if (!o.back) {
    g.fillStyle = o.inner; g.beginPath(); g.moveTo(-.025, -.49); g.lineTo(.04, -.49); g.lineTo(.045, -.13); g.lineTo(-.03, -.13); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = .009; g.fillStyle = o.robe;
    for (const k of [-1, 1]) { g.beginPath(); limb(g, [[k * .115, -.4], [k * .17, -.25], [k * .07, -.15]], [.045, .046, .034]); g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-.24, -.04); g.quadraticCurveTo(-.08, -.1, .06, -.03); g.moveTo(.24, -.04); g.quadraticCurveTo(.1, -.09, -.02, -.055); g.stroke();
  } else { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.05, -.44); g.quadraticCurveTo(-.09, -.2, -.14, -.02); g.moveTo(.06, -.44); g.quadraticCurveTo(.08, -.2, .13, -.02); g.stroke(); }
  g.fillStyle = HEAD; g.fillRect(-.022, -.52, .06, .05); g.beginPath(); g.ellipse(.014, -.536, .05, .06, 0, 0, TAU); g.fill();
  turban(g, -.583, o.tc);
  g.restore();
}
// getting up: k 0 seated → 1 on foot, the change-over where both are the same height
function rise(g, x, y, h, dir, k, o) {
  if (k >= 1) return man(g, x, y, h, dir, o);
  if (k <= 0) return seat(g, x, y, h, dir * .8, o);
  g.save(); g.translate(x, y); g.scale(1, k < .5 ? 1 + k * .5 : L(.76, 1, k * 2 - 1));
  if (k < .5) seat(g, 0, 0, h, dir * .8, o); else man(g, 0, 0, h, dir, o);
  g.restore();
}
// a cusped pointed arch from the floor: base line, crown, width (adds to the current path)
function arch(g, x, w, base, top, n = 5) {
  const a = w / 2, sp = Math.min(base, top + w * .72), P = [];
  for (let i = 0; i <= n * 2; i++) { const u = i / n, l = u <= 1, t = (l ? u : 2 - u) * Math.PI / 2; P.push([x + (l ? -1 : 1) * a * Math.cos(t), sp - (sp - top) * (Math.sin(t) * .84 + .16 * t / (Math.PI / 2))]); }
  g.moveTo(x - a, base); g.lineTo(x - a, sp);
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - x, dy = my - sp, l = Math.hypot(dx, dy) || 1, b = w * .075; g.quadraticCurveTo(mx + dx / l * b, my + dy / l * b, x1, y1); }
  g.lineTo(x + a, base); g.closePath();
}
const F = { L, mixc, rgb, limb, glow, man, seat, rise, arch };

// ---------- the room, in units of a standing man; x 0 = the middle of the view, y 0 = the line they sit on ----------
const BY = -.42, WIN = { x: -.83, w: .74, base: -.9, top: -2 }, DOOR = { x: .1, w: .78, base: BY, top: -2.02 }, SEAT = .84, LAMP = [.655, -1.5];
const lin = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
const star8 = (g, x, y, r) => { for (const a of [0, Math.PI / 4]) for (let i = 0; i <= 4; i++) { const t = a + i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } };
const C = [
  { wall: ['#8f7a5a', '#cdb68d', '#b89d72'], lo: 'rgba(74,50,24,.3)', hi: 'rgba(255,244,214,.5)', gilt: 'rgba(126,84,30,.75)', dado: ['#d8c49c', '#b39a6e'], beam: ['#5c3f26', '#7d5936'], floor: ['#a98d66', '#7d6446', '#3c3022'], niche: ['#6d573a', '#947a55'], rug: ['#7c2f2c', '#23503f', '#d8bb7c'], pad: ['#2f6650', '#1f4a3a', '#d8bb7c'] },
  { wall: ['#1f211c', '#3f3a2e', '#352f25'], lo: 'rgba(6,7,5,.42)', hi: 'rgba(240,206,146,.17)', gilt: 'rgba(214,164,86,.5)', dado: ['#4b4334', '#322c22'], beam: ['#1c1610', '#2b2117'], floor: ['#3d3427', '#241f18', '#0d0e0b'], niche: ['#1b1a15', '#2e2a20'], rug: ['#4a201e', '#16342a', '#97804f'], pad: ['#1e4234', '#132e25', '#9c8450'] },
];
// everything that does not move, painted once by day and once by night; the window and the door are left clear in it
function paintRoom(m, night) {
  const cv = document.createElement('canvas'); cv.width = Math.ceil(m.W * m.d); cv.height = Math.ceil(m.H * m.d);
  const g = cv.getContext('2d'), c = C[night], R = rng(384), k = m.d * m.fh, X0 = -m.cx / m.fh - .1, X1 = (m.W - m.cx) / m.fh + .1, Y0 = -m.iy / m.fh - .1, Y1 = (m.H - m.iy) / m.fh + .1, w = X1 - X0;
  g.setTransform(k, 0, 0, k, m.cx * m.d, m.iy * m.d); g.lineCap = g.lineJoin = 'round'; const px = m.d / k;
  g.fillStyle = lin(g, -2.6, BY, ...c.wall); g.fillRect(X0, Y0, w, BY - Y0);
  for (let i = 0; i < 130; i++) { g.fillStyle = R() > .5 ? c.lo.replace(/[\d.]+\)$/, '.045)') : c.hi.replace(/[\d.]+\)$/, '.05)'); g.beginPath(); g.ellipse(X0 + R() * w, Y0 + R() * (BY - Y0), .08 + R() * .35, .03 + R() * .12, 0, 0, TAU); g.fill(); }
  // the ceiling: beams seen on end under boards
  const top = -2.4; g.fillStyle = lin(g, top - 1.3, top, night ? '#0a0a08' : '#1d130b', c.beam[0]); g.fillRect(X0, Y0, w, top - Y0);
  for (let x = Math.floor(X0 / .2) * .2; x < X1; x += .2) { const u = (x + .055) * 1.9; g.globalAlpha = .55; g.fillStyle = c.beam[1]; g.beginPath(); g.moveTo(x, top); g.lineTo(x + .11, top); g.lineTo(u + .1, top - 1.3); g.lineTo(u - .1, top - 1.3); g.closePath(); g.fill(); g.globalAlpha = 1; } // the beams run out over our heads: a tall phone sees them
  g.fillStyle = lin(g, top - 1.2, top - .1, 'rgba(9,8,5,.85)', 'rgba(9,8,5,0)'); g.fillRect(X0, Y0, w, top - Y0);
  for (let x = Math.floor(X0 / .2) * .2; x < X1; x += .2) { g.fillStyle = lin(g, top - .02, top + .11, c.beam[1], c.beam[0]); g.fillRect(x, top - .02, .11, .13); }
  g.fillStyle = c.lo; g.fillRect(X0, top + .11, w, .07);
  // a frieze of eight-pointed stars
  g.fillStyle = c.gilt; g.fillRect(X0, top + .18, w, .012); g.fillRect(X0, top + .335, w, .012);
  g.strokeStyle = c.gilt; g.lineWidth = .008; g.beginPath(); for (let x = Math.floor(X0 / .19) * .19; x < X1; x += .19) { star8(g, x, top + .264, .056); g.moveTo(x + .02, top + .264); g.arc(x, top + .264, .02, 0, TAU); } g.stroke();
  // the dado: carved stucco in the manner of Samarra, slant-cut palmettes; each cut has a dark and a lit edge
  const dy = -.86; g.fillStyle = lin(g, dy, BY, ...c.dado); g.fillRect(X0, dy, w, BY - dy); g.fillStyle = c.gilt; g.fillRect(X0, dy - .014, w, .014); g.fillStyle = c.lo; g.fillRect(X0, dy, w, .02);
  for (const [o, s] of [[.007, c.lo], [0, c.hi]]) {
    g.strokeStyle = s; g.lineWidth = .013; g.beginPath();
    for (let x = Math.floor(X0 / .3) * .3; x < X1; x += .3) for (const f of [-1, 1]) {
      const y = BY - .05 + o; g.moveTo(x, y); g.bezierCurveTo(x + f * .19, y - .04, x + f * .16, y - .24, x, y - .33); g.moveTo(x, y - .06); g.bezierCurveTo(x + f * .09, y - .08, x + f * .08, y - .2, x, y - .24);
      g.moveTo(x + f * .15, y - .33); g.bezierCurveTo(x + f * .06, y - .31, x + f * .07, y - .21, x + f * .15, y - .18);
    }
    g.stroke();
  }
  // blind arches along the rest of the wall, a niche over the seat with books and a jar
  const blind = (x) => { g.beginPath(); arch(g, x, .7, dy, -1.95); g.fillStyle = c.lo; g.globalAlpha = .45; g.fill(); g.globalAlpha = 1; g.strokeStyle = c.gilt; g.lineWidth = .012; g.stroke(); };
  for (let x = SEAT + 1.02; x < X1 + .5; x += .94) blind(x);
  for (let x = WIN.x - .92; x > X0 - .5; x -= .94) blind(x);
  g.save(); g.beginPath(); arch(g, 1.03, .46, -1.16, -1.86, 3); g.fillStyle = lin(g, -1.86, -1.16, ...c.niche); g.fill(); g.strokeStyle = c.gilt; g.lineWidth = .014; g.stroke(); g.clip();
  const dim = night ? .45 : 1, book = (x, y, bw, bh, q) => { g.fillStyle = rgb(q.map((v) => v * dim | 0)); g.fillRect(x, y - bh, bw, bh); g.fillStyle = `rgba(236,220,180,${.75 * dim})`; g.fillRect(x + bw - .012, y - bh + .008, .012, bh - .016); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y - .006, bw, .006); };
  book(.84, -1.16, .22, .05, [112, 48, 40]); book(.86, -1.21, .19, .045, [40, 84, 74]); book(.85, -1.255, .2, .04, [120, 86, 40]);
  g.fillStyle = rgb([70, 120, 120].map((v) => v * dim | 0)); g.beginPath(); g.moveTo(1.12, -1.16); g.bezierCurveTo(1.07, -1.25, 1.09, -1.34, 1.14, -1.36); g.lineTo(1.13, -1.42); g.lineTo(1.2, -1.42); g.lineTo(1.19, -1.36); g.bezierCurveTo(1.24, -1.34, 1.26, -1.25, 1.21, -1.16); g.closePath(); g.fill(); g.restore();
  // the floor: brick laid in perspective
  g.fillStyle = lin(g, BY, Y1, ...c.floor); g.fillRect(X0, BY, w, Y1 - BY); g.strokeStyle = c.lo; g.lineWidth = px * 1.3; g.globalAlpha = .6; g.beginPath();
  for (let i = -30; i <= 40; i++) { g.moveTo(i * .22, BY); g.lineTo(i * .22 * 2.1, Y1 + .4); }
  for (let y = BY + .04, s = .04; y < Y1; y += s *= 1.28) { g.moveTo(X0, y); g.lineTo(X1, y); }
  g.stroke(); g.globalAlpha = 1;
  g.fillStyle = lin(g, BY, BY + .1, 'rgba(10,6,2,.42)', 'rgba(10,6,2,0)'); g.fillRect(X0, BY, w, .1);
  // the carpet
  const Q = (u, v) => [L(-1.02, 1.3, u) + (u - .5) * (v - .5) * .5, L(-.3, .25, v)];
  const quad = (a, b) => { g.beginPath(); g.moveTo(...Q(a, b * 1.6)); g.lineTo(...Q(1 - a, b * 1.6)); g.lineTo(...Q(1 - a, 1 - b * 1.6)); g.lineTo(...Q(a, 1 - b * 1.6)); g.closePath(); };
  g.fillStyle = 'rgba(8,5,2,.3)'; g.save(); g.translate(0, .02); quad(-.004, 0); g.fill(); g.restore();
  quad(0, 0); g.fillStyle = c.rug[0]; g.fill(); quad(.018, .03); g.strokeStyle = c.rug[2]; g.lineWidth = .009; g.stroke(); quad(.03, .05); g.fillStyle = c.rug[1]; g.fill(); quad(.075, .115); g.fillStyle = c.rug[0]; g.fill(); g.stroke();
  g.lineWidth = .007; for (let i = 0; i < 25; i++) for (const v of [.13, .87]) { const [x, y] = Q(.05 + i / 24 * .9, v); g.save(); g.translate(x, y); g.scale(1, .42); g.beginPath(); star8(g, 0, 0, .03); g.stroke(); g.restore(); }
  for (let i = 0; i < 5; i++) { const [x, y] = Q(.14 + i * .18, .5); g.save(); g.translate(x, y); g.scale(1, .36); for (const [r, s] of [[.17, c.rug[1]], [.1, c.rug[0]]]) { g.beginPath(); star8(g, 0, 0, r); g.fillStyle = s; g.fill(); g.stroke(); } g.beginPath(); g.arc(0, 0, .035, 0, TAU); g.fillStyle = c.rug[2]; g.fill(); g.restore(); }
  g.strokeStyle = c.rug[2]; g.lineWidth = .006; g.globalAlpha = .7; g.beginPath(); for (const u of [0, 1]) for (let i = 0; i <= 26; i++) { const [x, y] = Q(u, i / 26); g.moveTo(x, y); g.lineTo(x + (u ? .035 : -.035), y + .004); } g.stroke(); g.globalAlpha = 1;
  // his seat: a low mattress, a bolster at its end, cushions on the wall; and a mat for the guest
  const pad = (x, y, bw, bh, r) => { g.beginPath(); g.roundRect(x - bw / 2, y - bh, bw, bh, r); g.fillStyle = lin(g, y - bh, y, c.pad[0], c.pad[1]); g.fill(); g.strokeStyle = c.pad[2]; g.lineWidth = .009; for (const s of [-.4, .4]) { g.beginPath(); g.moveTo(x + s * bw, y - bh + .008); g.lineTo(x + s * bw, y - .008); g.stroke(); } };
  pad(SEAT - .14, -.2, .32, .3, .06); pad(SEAT + .2, -.2, .32, .3, .06);
  g.fillStyle = 'rgba(8,5,2,.3)'; g.beginPath(); g.ellipse(SEAT + .02, .055, .52, .035, 0, 0, TAU); g.fill();
  pad(SEAT + .02, .05, .94, .13, .05); g.fillStyle = c.hi; g.globalAlpha = .4; g.beginPath(); g.roundRect(SEAT - .44, -.078, .92, .03, .015); g.fill(); g.globalAlpha = 1; pad(SEAT + .4, -.03, .17, .2, .07);
  g.fillStyle = c.pad[1]; g.strokeStyle = c.pad[2]; g.lineWidth = .009; g.beginPath(); g.moveTo(-.93, .025); g.lineTo(-.29, .025); g.lineTo(-.25, .155); g.lineTo(-.99, .155); g.closePath(); g.fill(); g.stroke();
  // frames round the two openings, then the openings themselves
  for (const o of [WIN, DOOR]) {
    for (const [e, s] of [[.13, c.dado[0]], [.095, c.gilt], [.075, c.dado[1]]]) { g.beginPath(); arch(g, o.x, o.w + e, o.base, o.top - e * .55); g.fillStyle = s; g.fill(); }
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); arch(g, o.x, o.w, o.base + .002, o.top); g.fill(); g.globalCompositeOperation = 'source-over';
  }
  g.fillStyle = c.dado[0]; g.fillRect(WIN.x - WIN.w / 2 - .09, WIN.base - .004, WIN.w + .18, .05); g.fillStyle = c.lo; g.fillRect(WIN.x - WIN.w / 2 - .09, WIN.base + .046, WIN.w + .18, .02);
  return cv;
}

// ---------- the window: weather and hour, from p ----------
const SKY = [ // p, top, horizon, light on the land 0..1
  [-1, [142, 166, 182], [214, 214, 200], .8], [.1, [142, 166, 182], [214, 214, 200], .8], [.18, [112, 130, 146], [176, 184, 178], .55], [.235, [96, 114, 130], [156, 168, 166], .5], [.262, [92, 148, 190], [226, 228, 208], 1],
  [.55, [82, 142, 194], [234, 230, 206], 1], [.64, [108, 124, 164], [246, 202, 138], .82], [.72, [54, 54, 100], [204, 122, 92], .45], [.79, [14, 19, 44], [50, 54, 92], .13], [1.1, [10, 14, 36], [36, 42, 78], .11]];
const at = (p) => { let i = 0; while (i < SKY.length - 2 && p >= SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], k = smooth(seg(p, a[0], b[0])); return [mixc(a[1], b[1], k), mixc(a[2], b[2], k), L(a[3], b[3], k)]; };
const R0 = rng(27045), STARS = Array.from({ length: 60 }, () => [R0() - .5, R0(), .002 + R0() * .0035, R0() * TAU]), DROPS = Array.from({ length: 110 }, () => [R0() - .5, R0(), .6 + R0() * .6]);
const CLOUDS = [[-.3, -1.78, .26], [.08, -1.86, .34], [.36, -1.7, .24], [-.12, -1.62, .3], [.22, -1.55, .28]];
const PUFFS = [[0, 0, .5], [-.45, .06, .33], [.45, .05, .36], [-.2, -.14, .32], [.2, -.12, .34]];
const FARPALMS = [[-.3, .13], [-.24, .1], [.12, .11], [.27, .15], [.33, .11]];
function outside(g, p, T) {
  const [a, b, l] = at(p), x = WIN.x, hz = -1.3, x0 = x - .42, W = .84, wet = smooth(seg(p, .175, .2)) * (1 - smooth(seg(p, .24, .262))), rain = smooth(seg(p, .19, .205)) * (1 - smooth(seg(p, .235, .252)));
  const up = smooth(seg(p, .205, .262)), ripe = smooth(seg(p, .5, .6)), night = smooth(seg(p, .72, .8)), dusk = (c) => rgb(mixc([12, 16, 28], c, l));
  g.save(); g.beginPath(); arch(g, x, WIN.w + .01, WIN.base + .01, WIN.top - .005); g.clip();
  g.fillStyle = lin(g, WIN.top, hz, rgb(a), rgb(b)); g.fillRect(x0, WIN.top - .1, W, 1.3);
  if (night > 0) for (const [u, v, r, ph] of STARS) { g.fillStyle = `rgba(238,234,214,${(night * (.6 + .3 * Math.sin(T * 1.3 + ph))).toFixed(3)})`; g.beginPath(); g.arc(x + u * W, L(WIN.top, hz - .04, v), r, 0, TAU); g.fill(); }
  CLOUDS.forEach(([u, y, s], i) => { // thin by day, thick and low for the rain
    const c = mixc(mixc(b, [255, 252, 240], .5 * l), [74, 88, 104], wet), X = x + u + (p - .2) * (.5 + i * .12) + Math.sin(T * .05 + i) * .01, z = s * L(.75, 1.25, wet);
    g.fillStyle = rgb(c, L(.3 * (1 - night * .8), .92, wet).toFixed(3)); g.beginPath(); for (const [e, f, r] of PUFFS) { g.moveTo(X + e * z + r * z, y + f * z); g.ellipse(X + e * z, y + f * z, r * z, r * z * .42, 0, 0, TAU); } g.fill();
  });
  // far hills, a line of palms, the canal, the fields
  g.fillStyle = dusk(mixc([150, 158, 160], b, .35)); g.beginPath(); g.moveTo(x0, hz + .02); for (let i = 0; i <= 20; i++) g.lineTo(x0 + i / 20 * W, hz - .035 - .022 * Math.sin(i * .7 + 1) - .012 * Math.sin(i * 1.9)); g.lineTo(x0 + W, hz + .02); g.fill();
  g.fillStyle = lin(g, hz, WIN.base, dusk(mixc([158, 134, 96], [112, 144, 74], up)), dusk(mixc([128, 98, 64], [70, 116, 52], up))); g.fillRect(x0, hz, W, .5);
  g.strokeStyle = dusk([58, 84, 56]); g.lineCap = 'round';
  for (const [u, h] of FARPALMS) {
    const X = x + u, Y = hz + .012; g.lineWidth = .009; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + .006, Y - h);
    g.stroke(); g.lineWidth = .0055; g.beginPath(); for (let i = 0; i < 7; i++) { const t = Math.PI * (1 + i / 6) + Math.sin(T * .7 + i + u * 9) * .04 * (1 + wet), c = Math.cos(t), s = Math.sin(t); g.moveTo(X + .006, Y - h); g.quadraticCurveTo(X + .006 + c * .03, Y - h + s * .036 - .012, X + .006 + c * .046, Y - h + s * .03 + .026); } g.stroke();
  }
  g.fillStyle = rgb(mixc(a, b, .6), .95); g.beginPath(); g.moveTo(x0, hz + .05); g.bezierCurveTo(x - .1, hz + .03, x + .1, hz + .09, x0 + W, hz + .07); g.lineTo(x0 + W, hz + .088); g.bezierCurveTo(x + .1, hz + .115, x - .1, hz + .05, x0, hz + .075); g.fill();
  for (let j = 0; j < 7; j++) { // rows of corn: bare earth, then green after the rain, then gold
    const v = j / 6, y = hz + .13 + v * v * .28, h = (.012 + v * .075) * up, n = 34 - j * 2; g.strokeStyle = dusk(mixc([104, 80, 52], [90, 66, 42], v)); g.lineWidth = .006 + v * .008; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + W, y); g.stroke();
    if (h <= .001) continue;
    g.strokeStyle = dusk(mixc(mixc([134, 172, 82], [78, 134, 58], v), mixc([222, 188, 100], [196, 152, 66], v), ripe)); g.lineWidth = .004 + v * .007; g.beginPath();
    for (let i = 0; i <= n; i++) { const X = x0 + (i + (j % 2) * .5) / n * W, s = Math.sin(T * 1.3 + i * .6 + j) * .006 * (1 + v + wet * 2); g.moveTo(X, y); g.quadraticCurveTo(X, y - h * .6, X + s, y - h); if (j > 2) { g.moveTo(X, y - h * .2); g.lineTo(X + .012 * v + s * .5, y - h * .75); } }
    g.stroke();
  }
  if (rain > 0) { g.strokeStyle = `rgba(226,236,240,${(.5 * rain).toFixed(3)})`; g.lineWidth = .0035; g.beginPath(); for (const [u, v, s] of DROPS) { const q = (((v + T * s * .9 + p * 14 * s) % 1) + 1) % 1, X = x + u * W * 1.2 - q * .06, Y = L(WIN.top, WIN.base, q); g.moveTo(X, Y); g.lineTo(X - .006, Y + .075 * s); } g.stroke(); }
  g.fillStyle = 'rgba(20,14,6,.28)'; g.fillRect(x0, WIN.top - .1, .075, 1.3); // the thickness of the wall
  g.restore();
}
// a turned rail across the foot of the window
function rail(g, d) {
  const x0 = WIN.x - WIN.w / 2, y = WIN.base; g.fillStyle = rgb(mixc([34, 24, 15], [108, 72, 40], d)); g.fillRect(x0, y - .17, WIN.w, .022); g.fillRect(x0, y - .02, WIN.w, .02);
  for (let i = 1; i < 12; i++) { const x = x0 + i / 12 * WIN.w; g.fillRect(x - .005, y - .16, .01, .15); g.beginPath(); g.ellipse(x, y - .085, .013, .03, 0, 0, TAU); g.fill(); }
}
// inside the door: a passage and a second arch on the inner house; one steady light, the same before and after
function passage(g, d) {
  const x = DOOR.x; g.save(); g.beginPath(); arch(g, x, DOOR.w + .01, BY + .01, DOOR.top - .005); g.clip(); g.fillStyle = lin(g, DOOR.top, BY, rgb(mixc([12, 12, 9], [44, 34, 22], d)), rgb(mixc([30, 25, 17], [78, 60, 38], d))); g.fillRect(x - .5, DOOR.top - .1, 1, 1.8);
  g.beginPath(); arch(g, x + .02, .42, BY - .1, -1.62, 4); g.fillStyle = lin(g, -1.62, BY - .1, rgb(mixc([20, 19, 15], [70, 56, 36], d)), rgb(mixc([44, 36, 23], [112, 90, 58], d))); g.fill(); g.strokeStyle = 'rgba(214,170,96,.3)'; g.lineWidth = .012; g.stroke(); g.restore();
}
// the curtain hangs from the crown of the door: k 0 closed, 1 drawn to the right side
function curtain(g, k, d, T, stir) {
  const x0 = DOOR.x - DOOR.w / 2, w = DOOR.w, l = L(x0 - .01, x0 + w * .8, k), r = x0 + w + .01, top = DOOR.top - .02, n = 11, c = mixc([20, 40, 30], [54, 104, 78], d), cord = rgb(mixc([92, 72, 34], [206, 164, 88], d), .85), mid = -1.12, pull = k * .06;
  const sw = (v) => Math.sin(T * .9 + v * 4) * .006 + stir * Math.sin(v * 5 + stir * 9) * .05;
  const edge = () => { g.moveTo(l - k * .1, top); g.bezierCurveTo(l - k * .06, -1.5, l + pull + sw(.3), mid - .1, l + pull + sw(.5), mid); g.bezierCurveTo(l + pull * .4 + sw(.7), mid + .2, l + sw(.9) - k * .03, -.7, l + sw(1), BY + .008); };
  g.save(); g.beginPath(); arch(g, DOOR.x, DOOR.w + .01, BY + .012, DOOR.top - .005); g.clip();
  g.beginPath(); edge(); g.lineTo(r, BY + .008); g.lineTo(r, top); g.closePath(); const q = g.createLinearGradient(l, 0, r, 0); for (let i = 0; i <= n * 2; i++) q.addColorStop(i / (n * 2), rgb(mixc(c, i % 2 ? [8, 16, 12] : [150, 190, 150], i % 2 ? .42 : .12))); g.fillStyle = q; g.fill();
  g.save(); g.clip(); g.fillStyle = cord; g.fillRect(l - .1, BY - .085, w + .3, .016); g.fillRect(l - .1, BY - .05, w + .3, .03); g.restore();
  g.strokeStyle = cord; g.lineWidth = .01; g.beginPath(); edge(); g.stroke();
  if (k > .6) { g.lineWidth = .022; g.beginPath(); g.moveTo(l + pull - .005, mid); g.quadraticCurveTo(l + .08, mid + .03, r, mid - .03); g.stroke(); } // held by a cord
  g.restore();
}

// ---------- the father with the boy on his shoulder: two calls of Holy.draw, then his sleeve again over the boy's robe ----------
const BOY = { x: -.185, y: -.6, h: .52 }, HOLD = [-.25, -.64];
function carry(g, x, y, h, o) {
  const f = { ...o, who: 'askari', x, y, h, glow: 0, arms: [HOLD] }, bob = o.pose === 'walk' ? Math.abs(Math.sin(o.phase * TAU)) * h * .012 : 0, r = h * .072;
  Holy.draw(g, f);
  Holy.draw(g, { who: 'mahdi', child: true, pose: 'stand', x: x + BOY.x * h, y: y + BOY.y * h - bob, h: BOY.h * h, t: o.t, amb: o.amb, glow: 0 });
  // the shape of that sleeve in holy.js (stand: from the shoulder to the hand point), so only the sleeve is drawn twice
  const ex = x + HOLD[0] * h, ey = y + HOLD[1] * h, x0 = x - h * .1311, y0 = y - bob - h + r * 3.65, sx = L(x0, ex, .16), sy = L(y0, ey, .16), a = Math.atan2(ey - y0, ex - x0), nx = -Math.sin(a), ny = Math.cos(a), w = r * .56, e = r * .44;
  g.save(); g.beginPath(); g.moveTo(sx + nx * w, sy + ny * w); g.lineTo(ex + nx * e, ey + ny * e); g.arc(ex, ey, e, a + Math.PI / 2, a - Math.PI / 2, true); g.lineTo(sx - nx * w, sy - ny * w); g.closePath(); g.clip(); Holy.draw(g, f); g.restore();
}
const shade = (g, x, y, r, a) => { g.fillStyle = `rgba(10,6,2,${a.toFixed(3)})`; g.beginPath(); g.ellipse(x, y + .004, r, r * .15, 0, 0, TAU); g.fill(); };

S.ahmad = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const fh = wide ? Math.min(H * .355, W * .206) : Math.min(W * .4, H * .19), cx = W * (wide ? .302 : .49), iy = H * (wide ? .81 : .815), T = reduced && t === 0 ? 1.3 : t;
    const key = [W, H, d].join(); if (st.key !== key) { st.key = key; const m = { W, H, d, fh, cx, iy }; st.day = paintRoom(m, 0); st.night = paintRoom(m, 1); }
    const day = 1 - smooth(seg(p, .62, .8)), lit = smooth(seg(p, .7, .73)), fl = .93 + .07 * Math.sin(T * 7) * Math.sin(T * 4.3), amb = L(.72, 1, day);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0a0d0a'; g.fillRect(0, 0, W, Hc);
    g.save(); g.beginPath(); g.rect(0, oy, W, H); g.clip(); g.translate(0, oy);
    const z = 1 + .05 * smooth(seg(p, .08, .5)) + .1 * smooth(seg(p, .78, .9)); g.translate(cx, iy - fh * .5); g.scale(z, z); g.translate(-cx, -iy + fh * .5); // the view draws in a little
    const layer = (c, a) => { if (a > 0) { g.globalAlpha = a; g.drawImage(c, 0, 0, W, H); g.globalAlpha = 1; } };
    const units = (f) => { g.save(); g.translate(cx, iy); g.scale(fh, fh); g.lineCap = g.lineJoin = 'round'; f(); g.restore(); };

    // where he is: on his seat; through the door and gone; back out with the boy
    const sat = 1 - smooth(seg(p, .287, .302)), go = smooth(seg(p, .302, .338)), back = smooth(seg(p, .369, .408)), carrying = p > .355;
    const hx = carrying ? L(DOOR.x + .06, .06, back) : L(SEAT, DOOR.x + .02, go), hy = carrying ? L(BY - .1, -.03, back) : L(-.05, BY - .1, go), hh = L(1, .86, seg(-hy, .05, .1 - BY)), moving = carrying ? back > 0 && back < 1 : go > 0 && go < 1;
    const hidden = p > .35 && p < .36, behind = hy < BY + .02;
    const him = () => {
      if (hidden) return;
      const o = { t: T, amb, glow: .12 * (1 - day), pose: moving ? 'walk' : 'stand', phase: carrying ? back * 2 : go * 3 };
      if (sat < 1 && !behind) shade(g, hx, hy, .2 * hh, .3 * (1 - sat));
      if (sat > .5) shade(g, hx, hy, .33, .22 * sat);
      g.save(); g.scale(1 / fh, 1 / fh); const h = hh * fh, x = hx * fh, y = hy * fh; // Holy.draw thins its detail under 40 px, so it is given real pixels
      if (carrying) carry(g, x, y, h, o);
      else { // rising: he comes up out of the seated height, and one pose takes over from the other
        if (sat < 1) { g.save(); g.beginPath(); g.rect(-W * 2, -H * 2, W * 4, H * 2 + y + h * (sat > 0 ? .005 : .03)); g.clip(); Holy.draw(g, { ...o, who: 'askari', x, y: y + h * .4 * sat, h }); g.restore(); }
        if (sat > .8) { const say = smooth(seg(p, .085, .1)) * (1 - smooth(seg(p, .25, .265))); Holy.draw(g, { ...o, who: 'askari', pose: 'sit', x, y, h, alpha: seg(sat, .8, 1), arms: say > .02 ? [[L(-.12, -.27, say), L(-.2, -.3, say) + Math.sin(p * 90) * .008 * say]] : undefined }); }
      }
      g.restore();
    };
    const drawn = Math.max(smooth(seg(p, .316, .328)) * (1 - smooth(seg(p, .339, .35))), smooth(seg(p, .36, .374))), stir = (1 - seg(p, .35, .366)) * seg(p, .345, .35);
    units(() => {
      outside(g, p, T); passage(g, day);
      if (behind) { g.save(); g.beginPath(); arch(g, DOOR.x, DOOR.w + .01, BY + .012, DOOR.top - .005); g.clip(); him(); g.restore(); }
      curtain(g, drawn, day, T, stir);
    });
    layer(st.night, day < 1 ? 1 : 0); layer(st.day, day);
    units(() => {
      rail(g, day);
      // the sun through the window: a patch that crosses the floor as the day goes (no shaft in the air: it would point at the boy)
      const sun = smooth(seg(p, .245, .265)) * (1 - smooth(seg(p, .6, .7))), low = smooth(seg(p, .45, .68)), sx = L(-.42, .3, smooth(seg(p, .245, .68))), warm = mixc([255, 232, 178], [255, 178, 96], low);
      if (sun > 0) {
        g.save(); g.globalCompositeOperation = 'lighter'; g.save(); g.translate(sx, -.36); g.transform(1, 0, -.62, 1, 0, 0);
        g.fillStyle = rgb(warm, (.2 * sun).toFixed(3)); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) g.fillRect(-.3 + i * .17, .02 + j * .16, .15, .14); g.restore(); g.restore();
      }
      if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, LAMP[0], LAMP[1] + .1, 2.1, '231,166,90', .42 * lit * fl); g.translate(LAMP[0] - .2, 0); g.scale(1, .3); glow(g, 0, 0, 1.5, '231,166,90', .3 * lit * fl); g.restore(); }
      if (!behind) him();
      // Ahmad: in from the left, seated on the guest's mat, out again at the end
      const inn = smooth(seg(p, -.02, .042)), down = smooth(seg(p, .046, .064)), up = smooth(seg(p, .94, .956)), out = seg(p, .956, 1), ax = L(-2.1, -.62, inn) - 1.5 * out, k = Math.min(1 - down + up, 1);
      const ask = Math.max(smooth(seg(p, .268, .28)) * (1 - smooth(seg(p, .29, .3))), smooth(seg(p, .79, .81)) * (1 - smooth(seg(p, .85, .865)))), dim = (c) => rgb(mixc(mixc(c, [16, 15, 12], .6), c, L(.45, 1, day)));
      const A = { robe: dim([58, 82, 112]), inner: dim([214, 198, 164]), tc: dim([232, 222, 198]), sash: dim([44, 36, 50]), rim: day > .5 ? ['rgba(255,240,204,.4)', -.012] : [`rgba(240,184,108,${(.5 * lit).toFixed(3)})`, .012], walk: (inn > 0 && inn < 1) || (out > 0 && out < 1) ? 1 : 0, ph: ax * 9, bow: .22 * smooth(seg(p, .03, .042)) * (1 - down) };
      shade(g, ax, .1, k > .5 ? .2 : .32, .3);
      if (k <= 0) { g.save(); g.translate(ax, .1); g.rotate(ask * .06); seat(g, 0, 0, 1, .5 + ask * .5, A); g.restore(); } else rise(g, ax, .1, 1, p > .956 ? -1 : 1, k, A);
      // the lamp on its chain
      const m = L(.5, 1, day), br = (c) => rgb(c.map((v) => v * m | 0)), [lx, ly] = LAMP; g.strokeStyle = br([96, 74, 40]); g.lineWidth = .008; g.beginPath(); g.moveTo(lx, -2.6); g.lineTo(lx, ly - .16); for (const s of [-.075, 0, .075]) { g.moveTo(lx, ly - .16); g.lineTo(lx + s, ly); } g.stroke();
      if (lit > 0) { g.fillStyle = `rgba(255,226,166,${lit})`; g.beginPath(); g.ellipse(lx, ly - .03, .014, .042 * fl, 0, 0, TAU); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, lx, ly - .03, .34, '255,206,130', .75 * lit * fl); g.restore(); }
      g.fillStyle = br([176, 132, 66]); g.beginPath(); g.moveTo(lx - .085, ly); g.bezierCurveTo(lx - .08, ly + .07, lx + .08, ly + .07, lx + .085, ly); g.closePath(); g.fill(); g.fillStyle = br([214, 172, 96]); g.fillRect(lx - .09, ly - .008, .18, .014); g.beginPath(); g.arc(lx, ly + .06, .014, 0, TAU); g.fill();
    });
    g.restore();
    const q = g.createLinearGradient(0, oy + H * .84, 0, oy + H); q.addColorStop(0, 'rgba(9,13,10,0)'); q.addColorStop(1, 'rgba(9,13,10,.6)'); g.fillStyle = q; g.fillRect(0, oy + H * .84, W, H * .16);
  },
};
})();
