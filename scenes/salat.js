(() => {
// تأخّر يا عمّ (Kamal al-Din 2:475–476, «وحدّث أبو الأديان قال», no connected chain): Abu al-Adyan's own report.
//   0–.32    the room at night: he sits on his bedding in his illness; the letters pass to Abu al-Adyan (.07–.12); the three
//            signs, one line each (.18–.31)
//   .325–.42 the road to al-Mada'in and back, fifteen marks for the fifteen days; no caption
//   .42–.62  the morning, the door: he comes with his bag (.425–.46); «الواعية»; Ja'far and the people round him; he
//            condoles (.51–.53); 'Aqid comes out and calls (.572–.61); they go in (.605–.635)
//   .635–1   the yard: the bier; Ja'far steps forward (.655–.685); the boy comes out (.71–.745), takes his cloak (.745–.765),
//            speaks (.76–.815); Ja'far steps back (.835–.86); the boy steps forward (.86–.885) and prays, held to the end
// The Imam is drawn alive only, and only by Holy.draw ('askari'); his son only by Holy.draw ('mahdi', child). The bier is a
// flat draped shape. The washing, the burial and what the report says of the boy's looks are left to the captions.
// Invented (art): both rooms and the door, the road and its landmarks, the hours and the light, how many people, their clothes.
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
// faceless men seen from the front, seated or on foot; units: 1 = standing height, y up is negative. No face, no skin colour.
const path = (P) => { const q = new Path2D(); blob(q, P); return q; };
const SIT = path([[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
const STAND = path([[-.12, .006], [-.2, 0], [-.185, -.2], [-.15, -.42], [-.165, -.6], [-.185, -.74], [-.15, -.82], [-.05, -.855], [.05, -.855], [.15, -.82], [.185, -.74], [.165, -.6], [.15, -.42], [.185, -.2], [.2, 0], [.12, .006]]);
const headAt = (y) => { const H = new Path2D(), T = new Path2D(); H.arc(0, y, .062, 0, TAU); T.ellipse(0, y - .042, .088, .046, 0, 0, TAU); T.moveTo(.058, y - .076); T.ellipse(0, y - .076, .058, .032, 0, 0, TAU); return [H, T]; };
const [H1, T1] = headAt(-.895), [H0, T0] = headAt(-.54);
const FOLD1 = new Path2D('M-.15 -.72 Q-.19 -.55 -.03 -.5 M.15 -.72 Q.19 -.55 .03 -.5 M-.06 -.47 Q-.05 -.25 -.1 -.02 M.05 -.46 Q.08 -.25 .07 -.02');
const FOLD0 = new Path2D('M-.22 -.07 Q0 -.15 .2 -.05 M-.06 -.46 Q-.02 -.3 -.08 -.14');
const DARK = [18, 14, 28], LIT = [222, 208, 226];
// m: x, y (feet), h, c (robe), tc (turban), sit, step (walking phase or 0), lean, bag, night 0..1, a
function man(g, m) {
  const c = mixc(m.c, DARK, m.night || 0), s = m.step ? Math.sin(m.step) : 0;
  g.save(); g.globalAlpha *= m.a ?? 1;
  g.fillStyle = `rgba(16,12,26,${.3 * (1 - (m.night || 0) * .5)})`; g.beginPath(); g.ellipse(m.x + m.h * .06, m.y + 1, m.h * (m.sit ? .33 : .25), m.h * .035, 0, 0, TAU); g.fill();
  g.translate(m.x, m.y - Math.abs(s) * m.h * .012); g.rotate((m.lean || 0) + s * .018); g.scale(m.h * (m.flip ? -1 : 1), m.h);
  const body = m.sit ? SIT : STAND;
  g.fillStyle = rgb(mixc(c, LIT, .38)); g.translate(0, -.01); g.fill(body); g.translate(0, .01);
  g.fillStyle = rgb(c); g.fill(body); g.strokeStyle = 'rgba(10,8,18,.4)'; g.lineWidth = .013; g.stroke(m.sit ? FOLD0 : FOLD1);
  g.fillStyle = '#1e182a'; g.fill(m.sit ? H0 : H1); // one dark for every head, so no tint reads as skin
  g.fillStyle = rgb(mixc(m.tc, DARK, (m.night || 0) * .6)); g.fill(m.sit ? T0 : T1);
  if (m.bag) { // the letter bag on its strap: how Abu al-Adyan is known in every picture
    const y = m.sit ? .3 : 0; g.strokeStyle = '#3b2716'; g.lineWidth = .022; g.beginPath(); g.moveTo(-.12, -.8 + y); g.lineTo(.15, -.42 + y); g.stroke();
    g.fillStyle = '#6b4726'; g.beginPath(); g.moveTo(.06, -.44 + y); g.lineTo(.23, -.44 + y); g.lineTo(.24, -.27 + y); g.lineTo(.05, -.27 + y); g.closePath(); g.fill();
    g.fillStyle = '#4c3119'; g.beginPath(); g.moveTo(.06, -.44 + y); g.lineTo(.23, -.44 + y); g.lineTo(.145, -.34 + y); g.closePath(); g.fill();
  }
  g.restore();
}
// a woman of the house: a veiled silhouette, no face, no disc
function veiled(g, x, y, h, c) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x - h * .17, y); g.bezierCurveTo(x - h * .16, y - h * .5, x - h * .13, y - h * .72, x - h * .1, y - h * .82);
  g.bezierCurveTo(x - h * .1, y - h * 1.04, x + h * .1, y - h * 1.04, x + h * .1, y - h * .82); g.bezierCurveTo(x + h * .13, y - h * .72, x + h * .16, y - h * .5, x + h * .17, y); g.closePath(); g.fill();
}
// words cut from the captions, over a soft dark pool, kept inside the frame
function label(g, txt, x, y, size, a, W, col = '243,217,143') {
  if (a <= .01) return;
  g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), hw = g.measureText(s).width / 2, tx = enFit(g, s, Math.max(hw + 12, Math.min(W - hw - 12, x)));
  g.save(); g.translate(tx, y - size * .3); g.scale(hw + size * 1.6, size * 1.5);
  const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(14,10,22,${.66 * a})`); q.addColorStop(.6, `rgba(14,10,22,${.42 * a})`); q.addColorStop(1, 'rgba(14,10,22,0)');
  g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  g.fillStyle = `rgba(0,0,0,${.6 * a})`; g.fillText(s, tx + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${a})`; g.fillText(s, tx, y);
}
function glow(g, x, y, r, c, a) {
  if (r <= 0 || a <= 0) return;
  const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .35})`); q.addColorStop(1, `rgba(${c},0)`);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
}
const lin = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), rgb(c))); return q; };
const arch = (g, x, by, aw, top) => { g.moveTo(x - aw, by); g.lineTo(x - aw, top + aw); g.quadraticCurveTo(x - aw * .9, top + aw * .2, x, top - aw * .15); g.quadraticCurveTo(x + aw * .9, top + aw * .2, x + aw, top + aw); g.lineTo(x + aw, by); g.closePath(); };
function palm(g, x, y, h, c, T) {
  g.strokeStyle = g.fillStyle = c; g.lineWidth = h * .05; g.beginPath(); g.moveTo(x + h * .04, y); g.quadraticCurveTo(x + h * .05, y - h * .5, x, y - h); g.stroke();
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * .12) + Math.sin(T * .6 + i) * .012, r = h * .5, X = Math.cos(a) * r, Y = Math.sin(a) * r; g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + X * .6, y - h + Y * .8 - h * .05, x + X, y - h + Y * .5 + h * .16); g.quadraticCurveTo(x + X * .5, y - h + Y * .45, x, y - h); g.fill(); }
}
const F = { mixc, rgb, blob, man, veiled, label, glow };

const ROBES = [[62, 56, 72], [84, 72, 74], [58, 68, 82], [96, 86, 90], [74, 58, 70], [70, 74, 78]], TURB = [[216, 208, 206], [190, 180, 184], [150, 138, 146], [226, 220, 220]];
const ADYAN = { c: [142, 104, 56], tc: [226, 214, 190], bag: true }, JAFAR = { c: [72, 96, 128], tc: [232, 226, 222] }, AQID = { c: [112, 104, 98], tc: [150, 138, 128] };
const R0 = rng(475), STARS = Array.from({ length: 70 }, () => [R0(), R0(), .5 + R0() * 1.1, R0() * TAU]);
// plaster wall with a coping and its courses; the ground before it
function wall(g, m, wy, by, c0, c1) {
  const { W, fh } = m; g.fillStyle = lin(g, wy, by, c0, c1); g.fillRect(-W, wy, W * 3, by - wy);
  g.strokeStyle = 'rgba(20,14,32,.09)'; g.lineWidth = 1; g.beginPath();
  for (let i = 0, y = wy + fh * .16; y < by; y += fh * .11, i++) { g.moveTo(-W, y); g.lineTo(W * 2, y); for (let x = -W + (i % 2) * fh * .13; x < W * 2; x += fh * .26) { g.moveTo(x, y); g.lineTo(x, y + fh * .11); } } g.stroke();
  g.fillStyle = 'rgba(236,222,240,.34)'; g.fillRect(-W, wy, W * 3, Math.max(2, fh * .035)); g.fillStyle = 'rgba(24,16,38,.32)'; g.fillRect(-W, wy + fh * .035, W * 3, fh * .045);
}
function ground(g, m, by, c0, c1) {
  const { W, H, fh } = m; g.fillStyle = lin(g, by, H, c0, c1); g.fillRect(-W, by, W * 3, H - by + 2);
  g.fillStyle = 'rgba(24,18,40,.3)'; g.beginPath(); g.moveTo(-W, by); g.lineTo(W * 2, by); g.lineTo(W * 2, by + fh * .12); g.lineTo(-W, by + fh * .3); g.closePath(); g.fill();
}

// ---------- الحجرة: the night of the errand ----------
function room(g, p, T, m) {
  const { W, H, fh, cx, iy, fs } = m, by = iy - fh * .3, lx = cx - fh * .02, ly = by - fh * .98, fl = .9 + .1 * Math.sin(T * 7) * Math.sin(T * 4.3);
  g.fillStyle = lin(g, 0, by, [16, 11, 26], [48, 34, 62]); g.fillRect(0, 0, W, by);
  glow(g, lx, ly, fh * 2.3, '231,166,90', .5 * fl);
  g.fillStyle = 'rgba(12,8,20,.5)'; g.beginPath(); arch(g, lx, ly + fh * .12, fh * .16, ly - fh * .22); g.fill();
  const wx = cx - fh * 1.25; g.fillStyle = '#151631'; g.beginPath(); arch(g, wx, by - fh * .5, fh * .26, by - fh * 1.3); g.fill(); // a window on the night
  g.save(); g.clip(); g.fillStyle = 'rgba(232,226,250,.8)'; for (const [u, v, r] of STARS.slice(0, 24)) { g.beginPath(); g.arc(wx + (u - .5) * fh * .52, by - fh * (.5 + v * .8), r * .8, 0, TAU); g.fill(); } g.restore();
  g.strokeStyle = '#2a1d33'; g.lineWidth = fh * .016; g.beginPath(); for (const u of [-.13, 0, .13]) { g.moveTo(wx + u * fh, by - fh * 1.34); g.lineTo(wx + u * fh, by - fh * .5); } for (const v of [.7, .9, 1.1]) { g.moveTo(wx - fh * .26, by - fh * v); g.lineTo(wx + fh * .26, by - fh * v); } g.stroke();
  g.fillStyle = lin(g, by, H, [62, 44, 58], [18, 12, 26]); g.fillRect(0, by, W, H - by + 2);
  glow(g, lx, iy + fh * .05, fh * 1.7, '231,166,90', .2 * fl);
  // the reed mat, the bedding and its bolster
  g.fillStyle = 'rgba(122,92,66,.55)'; g.beginPath(); g.moveTo(cx - fh * 1.2, iy - fh * .16); g.lineTo(cx + fh * 1.3, iy - fh * .16); g.lineTo(cx + fh * 1.45, iy + fh * .16); g.lineTo(cx - fh * 1.35, iy + fh * .16); g.closePath(); g.fill();
  const ax = cx + fh * .62;
  g.fillStyle = '#7d6c80'; g.beginPath(); g.roundRect(ax - fh * .56, iy - fh * .1, fh * 1.16, fh * .17, fh * .06); g.fill(); g.fillStyle = '#a091a2'; g.beginPath(); g.roundRect(ax - fh * .56, iy - fh * .12, fh * 1.16, fh * .1, fh * .05); g.fill();
  g.fillStyle = '#5b3f63'; g.beginPath(); g.roundRect(ax + fh * .28, iy - fh * .34, fh * .3, fh * .25, fh * .09); g.fill();
  Holy.draw(g, { who: 'askari', pose: 'sit', x: ax, y: iy - fh * .04, h: fh, t: T, amb: .72, glow: .35, arms: p < .13 ? [[mix(-.12, -.34, smooth(seg(p, .05, .075)) * (1 - seg(p, .11, .13))), -.24]] : undefined });
  const go = smooth(seg(p, .315, .345)), dx = cx - fh * (.62 + go * 1.5), took = p > .115;
  man(g, { ...ADYAN, bag: took, x: dx, y: iy + fh * .05, h: fh, sit: go <= 0, step: go > 0 ? go * 14 : 0, night: .22 });
  // the letters: written, tied, handed over
  if (!took) { const k = smooth(seg(p, .07, .115)); for (let i = 0; i < 5; i++) { const x = mix(ax - fh * .4, dx + fh * .16, k) + (i - 2) * fh * .032, y = iy - fh * .2 - Math.sin(k * Math.PI) * fh * .08 + (i % 2) * fh * .025; g.save(); g.translate(x, y); g.rotate(-.5); g.fillStyle = i % 2 ? '#efe2c2' : '#dccba2'; g.beginPath(); g.roundRect(-fh * .02, -fh * .075, fh * .04, fh * .15, fh * .02); g.fill(); g.fillStyle = '#8a3b34'; g.fillRect(-fh * .021, -fh * .012, fh * .042, fh * .018); g.restore(); } }
  g.fillStyle = '#c08a4a'; g.beginPath(); g.ellipse(lx, ly + fh * .1, fh * .07, fh * .026, 0, 0, TAU); g.fill();
  g.fillStyle = '#ffe2a6'; g.beginPath(); g.ellipse(lx, ly + fh * .03, fh * .017, fh * .05 * fl, 0, 0, TAU); g.fill(); glow(g, lx, ly + fh * .03, fh * .3, '255,206,130', .7 * fl);
  // «زدني»: one sign, then another, then the third
  const out = 1 - seg(p, .305, .32), L = ['من طالبك بجوابات كتبي', 'من يصلّي عليّ', 'من أخبر بما في الهميان'], lh = fs * 1.9, y0 = iy - fh * 1.62 - lh * (window.EN?.on && !m.wide ? .3 : 2); // English on a phone: the caption is longer, so the signs stand lower
  L.forEach((s, i) => label(g, s, cx, y0 + i * lh, fs * 1.15, (reduced ? 0 : seg(p, .185 + i * .035, .205 + i * .035)) * out, W));
}

// ---------- الطريق: Samarra to al-Mada'in and back, fifteen marks for the fifteen days ----------
function road(g, p, T, m) {
  const { W, H, fh, fs, wide } = m, k = seg(p, .335, .42), hz = H * (wide ? .66 : .74), u = Math.min(W * .08, H * .09), dawn = smooth(seg(k, .55, 1));
  g.fillStyle = lin(g, 0, hz, mixc([14, 10, 28], [84, 78, 106], dawn), mixc([74, 50, 92], [196, 172, 184], dawn)); g.fillRect(0, 0, W, hz + 1);
  for (const [a, b, r, ph] of STARS) { g.fillStyle = `rgba(236,230,250,${((.5 + .3 * Math.sin(T * 1.4 + ph)) * (1 - dawn)).toFixed(3)})`; g.beginPath(); g.arc(a * W, b * hz * .85, r, 0, TAU); g.fill(); }
  const far = rgb(mixc([34, 24, 50], [104, 92, 118], dawn)), xs = W * .86, xm = W * .14;
  g.fillStyle = far; g.beginPath(); g.moveTo(0, hz + 2); for (let x = 0; x <= W + 12; x += 12) g.lineTo(x, hz - u * (.18 + .1 * Math.sin(x / W * 9) + .05 * Math.sin(x / W * 23))); g.lineTo(W, hz + 2); g.closePath(); g.fill();
  // Samarra by its spiral minaret, al-Mada'in by its great arch
  const S0 = [[.5, 0], [.5, .3], [.4, .33], [.4, .75], [.31, .8], [.31, 1.15], [.22, 1.2], [.22, 1.5], [.13, 1.55], [.13, 1.8]];
  g.beginPath(); S0.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](xs + a * u, hz - b * u)); [...S0].reverse().forEach(([a, b]) => g.lineTo(xs - a * u, hz - (b + .09) * u)); g.closePath(); g.fill();
  g.fillRect(xs - u * 1.6, hz - u * .42, u * 3, u * .5);
  g.beginPath(); g.rect(xm - u * 1.15, hz - u * 1.25, u * 2.3, u * 1.3); g.moveTo(xm + u * .42, hz + 2); g.lineTo(xm + u * .42, hz - u * .55); g.bezierCurveTo(xm + u * .38, hz - u * 1.3, xm - u * .38, hz - u * 1.3, xm - u * .42, hz - u * .55); g.lineTo(xm - u * .42, hz + 2); g.closePath(); g.fill('evenodd');
  // the land, the river, the road
  g.fillStyle = lin(g, hz, H, mixc([44, 32, 52], [134, 118, 124], dawn), mixc([14, 10, 22], [54, 44, 56], dawn)); g.fillRect(0, hz, W, H - hz + 2);
  g.fillStyle = rgb(mixc([92, 78, 128], [190, 182, 202], dawn), .7); g.beginPath(); g.moveTo(0, hz + u * .22); g.bezierCurveTo(W * .3, hz + u * .1, W * .6, hz + u * .42, W, hz + u * .2); g.lineTo(W, hz + u * .42); g.bezierCurveTo(W * .6, hz + u * .68, W * .3, hz + u * .32, 0, hz + u * .5); g.closePath(); g.fill();
  const dark = rgb(mixc([18, 13, 28], [62, 52, 70], dawn)); for (const [q, s] of [[.3, 1.3], [.36, 1], [.55, .9], [.66, 1.35], [.71, 1.05]]) palm(g, q * W, hz + u * .5, u * s, dark, T);
  const ry = hz + u * 1.5; g.fillStyle = 'rgba(206,184,190,.16)'; g.fillRect(0, ry - u * .1, W, u * .26);
  // the rider and his mule: down by the seventh mark or so, and back
  const back = k > .5, q = back ? smooth(seg(k, .52, .97)) : smooth(seg(k, .02, .48)), x = back ? mix(xm, xs, q) : mix(xs, xm, q), dir = back ? 1 : -1, s = u * 1.05, w = Math.sin(q * 60), c = rgb(mixc([10, 7, 16], [40, 32, 46], dawn));
  g.save(); g.translate(x, ry); g.scale(s * dir, s); g.fillStyle = g.strokeStyle = c; g.lineCap = 'round';
  for (const [l, f] of [[-.32, 1], [-.22, -1], [.2, -1], [.3, 1]]) { g.lineWidth = .06; g.beginPath(); g.moveTo(l, -.55); g.lineTo(l + w * f * .06, 0); g.stroke(); }
  g.beginPath(); g.ellipse(0, -.66, .46, .18, 0, 0, TAU); g.fill(); g.lineWidth = .18; g.beginPath(); g.moveTo(.34, -.7); g.quadraticCurveTo(.46, -.86, .56, -1.02); g.stroke();
  g.beginPath(); g.ellipse(.66, -.98, .17, .075, .5, 0, TAU); g.fill(); g.lineWidth = .035; g.beginPath(); g.moveTo(.54, -1.08); g.lineTo(.5, -1.26); g.moveTo(.6, -1.06); g.lineTo(.58, -1.24); g.moveTo(-.44, -.7); g.quadraticCurveTo(-.56, -.55, -.52, -.36); g.stroke();
  g.fillStyle = rgb(mixc([46, 32, 24], [120, 88, 52], dawn)); g.fillRect(-.3, -.76, .2, .26); // the bag of letters
  g.save(); g.translate(0, -.66); g.scale(1.15, 1.15); g.fillStyle = rgb(mixc([66, 46, 36], ADYAN.c, dawn)); g.beginPath(); blob(g, [[-.17, .12], [-.18, -.2], [-.15, -.44], [.0, -.5], [.13, -.44], [.15, -.2], [.2, .12]]); g.fill(); g.fillStyle = c; g.fill(new Path2D('M.07 -.54 A.07 .07 0 1 1 -.07 -.54 A.07 .07 0 1 1 .07 -.54')); g.fillStyle = rgb(mixc([150, 138, 150], ADYAN.tc, dawn)); g.beginPath(); g.ellipse(0, -.6, .095, .05, 0, 0, TAU); g.ellipse(0, -.64, .06, .035, 0, 0, TAU); g.fill(); g.restore();
  g.restore();
  const n = Math.ceil(k * 15 - 1e-6), rr = Math.max(3, u * .06);
  for (let i = 0; i < 15; i++) { const f = i / 14, X = mix(xs, xm, f), Y = H * (wide ? .3 : .42) - Math.sin(f * Math.PI) * H * .1; g.beginPath(); g.arc(X, Y, rr, 0, TAU); if (i < n) { g.fillStyle = '#e8c878'; g.fill(); glow(g, X, Y, rr * 4, '231,200,120', .35); } else { g.strokeStyle = 'rgba(207,168,238,.6)'; g.lineWidth = 1.2; g.stroke(); } }
  const a = seg(k, .02, .12) * (1 - seg(k, .92, 1)), light = '238,232,244'; label(g, 'سرّ من رأى', xs, hz - u * 2.2, fs, a, W, light); label(g, 'المدائن', xm, hz - u * 1.6, fs, a, W, light);
  label(g, 'خمسة عشر يوماً', W / 2, H * (wide ? .3 : .42), fs * 1.35, a, W);
}

// ---------- باب الدار: the morning he comes back ----------
function crowd(m) { // [x, y] in fh from (cx, iy); the people round Ja'far, and behind them more
  const R = rng(1515), out = [];
  for (const [y, s, x0, x1] of [[-.2, .93, 1, 3.4], [.02, .97, 1.2, 3.6], [.3, 1.03, 1.02, 3.9]]) for (let x = x0; x < x1; x += .43 + R() * .16) {
    out.push({ x: x + (R() - .5) * .08, y: y + R() * .06, h: s * (.95 + R() * .08), c: ROBES[R() * 6 | 0], tc: TURB[R() * 4 | 0], flip: R() > .5 });
  }
  return out;
}
function door(g, p, T, m) {
  const { W, H, fh, cx, iy, fs } = m, by = iy - fh * .42, wy = by - fh * 1.5, X = cx - fh * .25, inn = smooth(seg(p, .605, .637));
  g.save(); if (inn > 0) { const z = 1 + inn * 1.4, py = by - fh * .5; g.translate(X, py); g.scale(z, z); g.translate(-X, -py); }
  g.fillStyle = lin(g, wy - H, wy, [70, 64, 94], [172, 156, 176]); g.fillRect(-W, wy - H, W * 3, H + 1);
  palm(g, cx - fh * 1.25, wy + 4, fh * .75, '#4c4460', T);
  wall(g, m, wy, by, [138, 124, 136], [108, 95, 110]);
  // the door, and in its dark the women of the house
  g.fillStyle = 'rgba(232,218,236,.22)'; g.beginPath(); arch(g, X, by, fh * .47, by - fh * 1.3); g.fill(); g.fillStyle = '#120c1b'; g.beginPath(); arch(g, X, by, fh * .39, by - fh * 1.2); g.fill();
  g.save(); g.beginPath(); arch(g, X, by, fh * .39, by - fh * 1.2); g.clip(); glow(g, X, by - fh * .5, fh * .7, '176,130,150', .3); const w = Math.sin(T * 1.1) * fh * .008;
  g.globalAlpha *= 1 - seg(p, .56, .58); // they withdraw before the men come in
  veiled(g, X - fh * .2 + w, by, fh * .72, '#2f2440'); veiled(g, X + fh * .2 - w, by, fh * .7, '#2a203a'); veiled(g, X, by + fh * .02, fh * .76, '#372a49'); g.restore();
  ground(g, m, by, [150, 136, 146], [78, 66, 84]);
  const come = smooth(seg(p, .425, .46)), near = smooth(seg(p, .505, .525)), aq = smooth(seg(p, .572, .588)), enter = smooth(seg(p, .6, .63)), jx = cx + fh * .66;
  const L = crowd(m).map((q) => ({ ...q, x: cx + q.x * fh, y: iy + q.y * fh, h: q.h * fh }));
  L.push({ ...ADYAN, x: mix(-fh * .4, cx - fh * .98, come) + near * fh * .3, y: iy + fh * .1, h: fh, step: (come > 0 && come < 1) ? come * 16 : near > 0 && near < 1 ? near * 6 : 0, lean: near * .05 * (1 - aq) });
  L.push({ ...JAFAR, x: mix(jx, X + fh * .05, enter), y: mix(iy, by + fh * .05, enter), h: fh * mix(1, .84, enter), step: enter > 0 && enter < 1 ? enter * 8 : 0 });
  if (aq > 0) L.push({ ...AQID, x: X + fh * .14 * aq, y: mix(by, iy - fh * .16, aq), h: fh * mix(.8, .93, aq), step: aq < 1 ? aq * 8 : 0, a: seg(aq, 0, .3) * (1 - seg(p, .6, .61)), lean: .04 * aq });
  L.sort((a, b) => a.y - b.y).forEach((q) => man(g, q));
  g.restore();
  const ly = iy - fh * 1.24, light = '238,232,244', on = (a, b, c, e) => (reduced ? 0 : seg(p, a, b) * (1 - seg(p, c, e)));
  label(g, 'الواعية في داره', X, ly, fs * 1.1, on(.445, .46, .485, .495), W, light);
  label(g, 'جعفر بن عليّ', jx, ly, fs * 1.1, on(.495, .51, .55, .562), W, light);
  label(g, 'قد كُفّن أخوك فقم وصلّ عليه', cx, ly, fs * 1.15, on(.58, .59, .604, .614), W);
}

// ---------- صحن الدار: the bier, Ja'far, the boy ----------
// the bier: a flat draped litter, the same at both ends; nothing of a body shows in it
function bier(g, x, y, fh) {
  const w = fh * .74, t = y - fh * .34, d = fh * .1, f = y - fh * .09;
  g.fillStyle = 'rgba(16,12,26,.38)'; g.beginPath(); g.ellipse(x, y, w * 1.12, fh * .065, 0, 0, TAU); g.fill();
  g.strokeStyle = '#3c2a22'; g.lineCap = 'round'; g.lineWidth = fh * .035; g.beginPath(); g.moveTo(x - w * 1.24, f - fh * .1); g.lineTo(x + w * 1.24, f - fh * .1); for (const s of [-.88, .88]) { g.moveTo(x + s * w, f - fh * .05); g.lineTo(x + s * w, y); } g.stroke();
  g.fillStyle = '#efe8e4'; g.beginPath(); g.moveTo(x - w * .94, t - d); g.lineTo(x + w * .94, t - d); g.lineTo(x + w, t); g.lineTo(x - w, t); g.closePath(); g.fill();
  g.fillStyle = lin(g, t, f, [212, 202, 206], [158, 146, 162]); g.beginPath(); g.moveTo(x - w, t); g.lineTo(x + w, t); g.lineTo(x + w, f); const n = 12; for (let i = 0; i < n; i++) { const a = x + w - (i / n) * 2 * w; g.quadraticCurveTo(a - w / n, f + fh * .035, a - 2 * w / n, f); } g.closePath(); g.fill();
  g.strokeStyle = 'rgba(70,56,84,.28)'; g.lineWidth = Math.max(1, fh * .007); g.beginPath(); for (let i = 1; i < n; i++) { const a = x - w + (i / n) * 2 * w; g.moveTo(a, t + fh * .03); g.quadraticCurveTo(a + fh * .012, (t + f) / 2, a, f); } g.stroke();
}
function rows() { // the people standing behind, clear of the boy's way from his door and of the place before the bier
  const R = rng(476), out = [];
  for (const [y, s, bend] of [[-.56, .8, 0], [-.36, .87, .2], [-.13, .95, .1]]) for (let x = -2.6 + bend; x < 5.2; x += .44 + R() * .09) {
    const j = R(), c = ROBES[R() * 6 | 0], tc = TURB[R() * 4 | 0], z = .95 + R() * .08, flip = R() > .5;
    if ((x > -1.02 && x < -.3) || (y > -.5 && x > -1.02 && x < .42) || (y > -.2 && x > -1.02 && x < 1.36)) continue;
    out.push({ x: x + (j - .5) * .07, y, h: s * z, c, tc, flip });
  }
  return out;
}
function yard(g, p, T, m) {
  const { W, H, fh, cx, iy, fs } = m, by = iy - fh * .78, wy = by - fh * 1.25, dx = cx - fh * .66;
  g.fillStyle = lin(g, 0, wy, [88, 80, 112], [196, 176, 190]); g.fillRect(0, 0, W, wy + 2);
  palm(g, cx + fh * .95, wy + 4, fh * .7, '#5a506c', T);
  wall(g, m, wy, by, [156, 140, 150], [122, 108, 120]);
  g.fillStyle = 'rgba(48,36,62,.3)'; g.beginPath(); for (let i = -4; i < 9; i++) if (i) arch(g, dx + i * fh * .98, by, fh * .29, by - fh * .98); g.fill();
  g.fillStyle = 'rgba(236,222,240,.25)'; g.beginPath(); arch(g, dx, by, fh * .33, by - fh * 1.02); g.fill(); g.fillStyle = '#1a1226'; g.beginPath(); arch(g, dx, by, fh * .26, by - fh * .93); g.fill();
  ground(g, m, by, [172, 156, 160], [92, 78, 94]);
  const fwd = smooth(seg(p, .655, .685)), out = smooth(seg(p, .708, .742)), take = smooth(seg(p, .742, .762)) * (1 - smooth(seg(p, .826, .84))), bk = smooth(seg(p, .835, .862)), lead = smooth(seg(p, .862, .887)), hands = smooth(seg(p, .888, .897)) * (1 - smooth(seg(p, .905, .918)));
  const L = rows().map((q) => ({ ...q, x: cx + q.x * fh, y: iy + q.y * fh, h: q.h * fh }));
  // Ja'far: from the row to the bier, and back to the row
  const jx = cx + fh * (mix(.62, .1, fwd) + .56 * bk), jy = iy + fh * (mix(-.12, 0, fwd) - .12 * bk), jh = fh * mix(.95, 1, fwd * (1 - bk)), walk = (k, n) => (k > 0 && k < 1 ? k * n : 0);
  L.push({ ...JAFAR, x: jx, y: jy, h: jh, step: walk(fwd, 7) || walk(bk, 7), lean: -.035 * take });
  L.push({ ...ADYAN, x: cx + fh * 1.16, y: iy - fh * .08, h: fh * .97 });
  L.sort((a, b) => a.y - b.y).forEach((q) => man(g, q));
  if (out > 0) { // his son: Holy.draw only, a boy's height
    const y = mix(by + fh * .02, iy + fh * .03, out), k = mix(.82, 1, out), h = fh * .62 * k, x = mix(dx, cx - fh * .4, out) + fh * .4 * lead, hx = jx - jh * .27, hy = jy - jh * .4;
    const o = { who: 'mahdi', child: true, x, y, h, t: T, amb: .95, glow: .15, alpha: seg(out, 0, .12), pose: (out < 1 || (lead > 0 && lead < 1)) ? 'walk' : 'stand', phase: ((out < 1 ? out * 4 : lead * 2) % 1) };
    if (take > 0) { // the edge of the cloak in his hand
      const ex = mix(jx - jh * .15, hx, take), ey = hy; g.fillStyle = rgb(JAFAR.c); g.beginPath(); g.moveTo(jx - jh * .1, jy - jh * .74); g.quadraticCurveTo(jx - jh * .17, jy - jh * .52, ex, ey - jh * .02); g.lineTo(ex, ey + jh * .035); g.quadraticCurveTo(jx - jh * .17, jy - jh * .3, jx - jh * .1, jy - jh * .16); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(10,8,18,.4)'; g.lineWidth = Math.max(1, jh * .009); g.beginPath(); g.moveTo(ex, ey + jh * .035); g.quadraticCurveTo(jx - jh * .17, jy - jh * .3, jx - jh * .13, jy - jh * .2); g.moveTo(ex + jh * .02, ey); g.quadraticCurveTo(jx - jh * .15, jy - jh * .5, jx - jh * .11, jy - jh * .62); g.stroke();
    }
    if (take > 0) {
      o.arms = [[mix(.12, (hx - x) / h, take), mix(-.45, (hy - y) / h, take)]];
    }
    if (hands > 0) o.arms = [[mix(-.13, -.31, hands), mix(-.4, -.76, hands)], [mix(.13, .31, hands), mix(-.4, -.76, hands)]];
    g.fillStyle = 'rgba(16,12,26,.3)'; g.beginPath(); g.ellipse(x + h * .06, y + 1, h * .26, h * .04, 0, 0, TAU); g.fill();
    Holy.draw(g, o);
  }
  bier(g, cx, iy + fh * .46, fh);
  const ly = iy - fh * 1.42, on = reduced ? 0 : 1 - seg(p, .812, .826);
  label(g, 'تأخّر يا عمّ', cx - fh * .1, ly, fs * 1.55, seg(p, .758, .772) * on, W);
  label(g, 'فأنا أحقّ بالصلاة على أبي', cx - fh * .1, ly + fs * 1.9, fs * 1.2, seg(p, .775, .79) * on, W);
}

const CUTS = [.335, .4225, .638]; // the pictures change under a short dark
S.salat = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0b0812'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    g.save(); g.beginPath(); g.rect(0, oy, W, H); g.clip(); g.translate(0, oy);
    const fh = wide ? Math.min(H * .28, W * .17) : Math.min(W * .36, H * .17), m = { W, H, wide, fh, cx: wide ? W * .32 : W * .47, iy: H * (wide ? .76 : .77), fs: Math.max(15, Math.min(22, fh * .1)) };
    const T = reduced && t === 0 ? 1.3 : t, i = CUTS.filter((c) => p >= c).length;
    [room, road, door, yard][i](g, p, T, m);
    const q = g.createLinearGradient(0, H * .82, 0, H); q.addColorStop(0, 'rgba(11,8,18,0)'); q.addColorStop(1, 'rgba(11,8,18,.62)'); g.fillStyle = q; g.fillRect(0, H * .82, W, H * .18);
    const dip = Math.max(...CUTS.map((c) => 1 - Math.abs(p - c) / .012)); if (dip > 0) { g.fillStyle = `rgba(11,8,18,${smooth(dip).toFixed(3)})`; g.fillRect(0, 0, W, H); }
    g.restore();
  },
};
})();
