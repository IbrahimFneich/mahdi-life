(() => {
// أين بقيّة الله (al-Mazar al-Kabir 1:578–581): a scene of words over one hour, the hour before sunrise on a feast day.
// The view looks along the qibla, about south: the east, where the sky pales, is on the left, away from the words.
// The twelfth Imam is NOT drawn and no light stands for him: the pallor is wide and low, it has no core and no disc; the
// sun does not rise; no place in the rows is left empty, no one leads, stands, comes in or is set apart.
//   -.05–.13  night: the rows on their mats, lamps on the ground     .14–.46  five lines   .475–.8  five lines
//   .815–1    «بنفسي أنت…» alone, the horizon bright; the gloss from .9
// Invented (art): the open ground, the rows and their number, dress, mats, lamps, town, palms, hills, clouds, birds, hour.
// Ground: X across, Z away, in metres; F = the px of one metre at Z = 1.
const L = (a, b, k) => a + (b - a) * k;
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, n = 5) => { let s = 0, a = .5; for (; n--; a /= 2, x = x * 2.03 + 7, y = y * 2.03 + 3) s += a * vn(x, y); return s; };
const sheet = (w, h, q = 1) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(w * q); cv.height = Math.ceil(h * q); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const glows = {};
function glow(g, x, y, r, c, a, ry = r) {
  if (a <= .003) return;
  if (!glows[c]) { const [cv, q] = sheet(128, 128), k = q.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 8; i++) k.addColorStop(i / 8, `rgba(${c},${((1 - i / 8) ** 2.2).toFixed(3)})`); q.fillStyle = k; q.fillRect(0, 0, 128, 128); glows[c] = cv; }
  const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, a); g.drawImage(glows[c], x - r, y - ry, r * 2, ry * 2); g.globalAlpha = a0;
}

// ---------- the hour: sky top, middle, foot; the far land; the ground far and near ----------
const KEYS = [
  [0, '#071126', '#10243f', '#294459', '#13252f', '#213342', '#14212c'],
  [.25, '#0c1c3c', '#1f3d5e', '#506c78', '#182e3b', '#2c404a', '#1a2830'],
  [.5, '#17305a', '#456686', '#b0967e', '#263f4c', '#4c5450', '#222c2c'],
  [.75, '#2b5081', '#7d9bab', '#eabb88', '#425c64', '#80745c', '#3f4238'],
  [1, '#44719f', '#a5bfc2', '#fbdfa8', '#62797a', '#b09a70', '#645c44'],
].map((k) => k.map((v) => (typeof v === 'string' ? hex(v) : v)));
function hourAt(p) {
  let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = seg(p, a[0], b[0]);
  return [1, 2, 3, 4, 5, 6].map((j) => mixc(a[j], b[j], k));
}

// ---------- the worshippers, seated, seen from behind; 1 = the seated height; no face, no hand ----------
const CLOAK = new Path2D('M-.36 0Q-.4 -.1 -.31 -.2Q-.24 -.32 -.265 -.5Q-.265 -.6 -.17 -.645Q-.08 -.68 0 -.68Q.08 -.68 .17 -.645Q.265 -.6 .265 -.5Q.24 -.32 .31 -.2Q.4 -.1 .36 0Q0 .045 -.36 0Z');
const SHADE = new Path2D('M.36 0Q.4 -.1 .31 -.2Q.24 -.32 .265 -.5Q.265 -.6 .17 -.645L.06 -.675Q.15 -.45 .1 -.25Q.08 -.1 .16 .02Z');
const FOLDS = new Path2D('M0 -.62Q-.015 -.35 .01 -.13M-.15 -.6Q-.17 -.38 -.13 -.2M.15 -.6Q.17 -.38 .13 -.2M-.27 -.14Q-.12 -.05 .02 -.1Q.15 -.05 .28 -.13M-.32 -.06Q-.1 .01 .3 -.05');
const RIM = new Path2D('M-.35 -.02Q-.39 -.1 -.3 -.2Q-.23 -.32 -.253 -.5Q-.253 -.59 -.16 -.632');
const VEIL = new Path2D('M-.39 0Q-.41 -.13 -.32 -.27Q-.26 -.42 -.24 -.55Q-.2 -.66 -.135 -.75Q-.11 -.92 0 -.925Q.11 -.92 .135 -.75Q.2 -.66 .24 -.55Q.26 -.42 .32 -.27Q.41 -.13 .39 0Q0 .045 -.39 0Z');
const VSHADE = new Path2D('M.39 0Q.41 -.13 .32 -.27Q.26 -.42 .24 -.55Q.2 -.66 .135 -.75Q.11 -.92 .02 -.92Q.09 -.7 .1 -.5Q.1 -.2 .18 .02Z');
const VFOLDS = new Path2D('M-.03 -.7Q-.09 -.4 -.2 -.03M.05 -.66Q.03 -.35 .02 .01M.12 -.6Q.17 -.35 .23 -.04M-.12 -.62Q-.2 -.4 -.31 -.12');
const VRIM = new Path2D('M-.38 -.02Q-.4 -.13 -.31 -.27Q-.25 -.42 -.23 -.55Q-.19 -.66 -.125 -.75Q-.1 -.905 -.01 -.913');
const ROBE = ['#6d5a48', '#4e6470', '#7c6a4c', '#59684f', '#6b5546', '#8b7f6a', '#4a5262', '#a3977d'].map(hex), TURB = ['#efe8d6', '#e2d7bd', '#d8ccb4', '#f3eee0', '#cfc3a2'].map(hex), VEILS = ['#3a3f52', '#4d4356', '#3d5252', '#5a4a48', '#74707a', '#454b46'].map(hex);
const NIGHT = [9, 17, 30];
// k = how much of the hour's light is on them, haze = [colour, amount]; detail falls away with distance
function person(g, x, y, s, woman, n, bow, k, haze) {
  const tone = (c, v = 1) => rgb(mixc(mixc(NIGHT, c.map((q) => q * v), k), haze[0], haze[1])), near = s > 26, a = hash(n, 5);
  g.save(); g.translate(x, y); g.fillStyle = `rgba(4,9,14,${.4 * (1 - haze[1])})`; g.beginPath(); g.ellipse(s * .08, 0, s * .45, s * .07, 0, 0, TAU); g.fill();
  g.scale(s * (a > .5 ? 1.04 : .97), s * (.95 + a * .1)); g.rotate((hash(n, 9) - .5) * .04);
  if (woman) {
    const c = VEILS[hash(n, 2) * 6 | 0]; g.fillStyle = tone(c); g.fill(VEIL);
    if (near) { g.fillStyle = tone(c, .7); g.fill(VSHADE); g.strokeStyle = tone(c, .62); g.lineWidth = .012; g.stroke(VFOLDS); }
    if (s > 12) { g.strokeStyle = rgb([255, 222, 172], .55 * k * k * (1 - haze[1])); g.lineWidth = .017; g.stroke(VRIM); }
  } else {
    const c = ROBE[hash(n, 2) * 8 | 0], t = TURB[hash(n, 3) * 5 | 0], by = bow * .05;
    g.fillStyle = tone(c); g.fill(CLOAK);
    if (near) { g.fillStyle = tone(c, .74); g.fill(SHADE); g.strokeStyle = tone(c, .64); g.lineWidth = .013; g.stroke(FOLDS); }
    g.fillStyle = tone(c, .56); g.beginPath(); g.ellipse(0, -.685 + by, .085, .07, 0, 0, TAU); g.fill(); // the collar, the nape covered
    g.fillStyle = tone(t, .84); g.beginPath(); g.ellipse(0, -.79 + by, .13, .088, 0, 0, TAU); g.fill();
    g.fillStyle = tone(t); g.beginPath(); g.ellipse(-.012, -.82 + by, .122, .07, -.08, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-.004, -.872 + by, .08, .045, 0, 0, TAU); g.fill();
    if (near) {
      g.strokeStyle = tone(t, .66); g.lineWidth = .012; for (const o of [0, .036, .07]) { g.beginPath(); g.moveTo(-.12, -.8 + o * .5 + by); g.quadraticCurveTo(0, -.83 + o + by, .122, -.835 + o * .6 + by); g.stroke(); }
      if (a > .45) { g.strokeStyle = tone(t, .88); g.lineWidth = .04; g.beginPath(); g.moveTo(.04, -.74 + by); g.quadraticCurveTo(.055, -.6, .035, -.5); g.stroke(); } // the turban's tail
    }
    if (s > 12) { g.strokeStyle = rgb([255, 222, 172], .5 * k * k * (1 - haze[1])); g.lineWidth = .017; g.stroke(RIM); }
  }
  g.restore();
}
// the rows, far to near: men in front, then a clear way, then the women's rows (nearest to us)
const ROWS = []; for (let Z = 7.1; Z < 62; Z += 1.32) ROWS.push({ Z, w: 0 }); ROWS.push({ Z: 4.75, w: 1 }, { Z: 3.5, w: 1 }); ROWS.sort((a, b) => b.Z - a.Z); ROWS.forEach((r, i) => { r.i = i; });
const LIVE = 11.5, GAP = .8, SIT = .92; // rows nearer than LIVE are drawn figure by figure; one place each GAP; seated height
const LAMPS = [[-2.9, 6], [-.9, 5.95], [1.3, 6.05], [3.4, 5.95], [-6, 12], [-2.4, 13.4], [2.8, 12], [6.5, 14.7], [-9, 20], [-4, 21.3], [1, 20], [8, 21.3], [-14, 30], [-6, 32], [4, 30], [13, 31]].map(([X, Z], i) => ({ X, Z, off: .3 + hash(i, 77) * .34 }));

// ---------- the far land: hills, low roofs and palms as cached paths ----------
function paintFar(m) {
  const { W, H, hor } = m, u = m.wide ? H : H * .62, R = rng(578);
  const hills = [0, 1, 2].map((k) => { const q = new Path2D(); q.moveTo(0, hor + 3); for (let x = 0; x <= W + 4; x += 4) q.lineTo(x, hor - u * [.1, .062, .03][k] * (.22 + 1.15 * fbm(x / u * [1.9, 2.8, 4.4][k] + k * 17 + 3, k * 5 + 1))); q.lineTo(W + 4, hor + 3); q.closePath(); return q; });
  const town = new Path2D(), palms = new Path2D(), win = [], b = u * .021;
  for (let x = -b; x < W + b;) { const s = fbm(x / u * 3 + 40, 2, 3), w = b * (1 + R() * 1.7), h = b * (.6 + R() * .8 + (R() < .16 ? .6 : 0)); if (s > .42) { town.rect(x, hor - h, w, h + 3); if (R() < .5) win.push([x + w * (.25 + R() * .4), hor - h * .62, b * .16, R()]); } x += w * .97; }
  for (let i = 0; i < (m.wide ? 46 : 20); i++) {
    const x = R() * W, h = b * (1.7 + R() * 1.9), tx = x + (R() - .5) * h * .2, ty = hor - h, t = h * .022;
    palms.moveTo(x - t, hor + 2); palms.lineTo(tx - t * .7, ty); palms.lineTo(tx + t * .7, ty); palms.lineTo(x + t, hor + 2); palms.closePath();
    for (let j = 0; j < 9; j++) { const a = -Math.PI * j / 8, l = h * (.27 + R() * .09), ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * .55 + l * .36, mx = L(tx, ex, .5), my = ty + Math.sin(a) * l * .72; palms.moveTo(tx, ty); palms.quadraticCurveTo(mx, my - h * .035, ex, ey); palms.quadraticCurveTo(mx, my + h * .03, tx, ty); }
  }
  return { hills, town, palms, win };
}
// long high clouds: one noise sheet, in the night's grey and in the dawn's colour
const CW = 900, CH = 300;
function paintCloud() {
  const S2 = [sheet(CW, CH), sheet(CW, CH)], im = S2.map(([, g]) => g.createImageData(CW, CH));
  for (let y = 0, n = 0; y < CH; y++) for (let x = 0; x < CW; x++, n += 4) {
    const v = y / CH, wv = fbm(x / 120 + 9, y / 50, 3) * 1.3, f = fbm((x + y * .9) / 130 + wv, (y - x * .05) / 15 + wv, 6), f2 = fbm((x + 5 + y * .9) / 130 + wv, (y + 5 - x * .05) / 15 + wv, 3), edge = smooth(seg(x, 0, 120)) * smooth(seg(CW - x, 0, 120)) * smooth(seg(v, 0, .2)) * smooth(seg(1 - v, 0, .1));
    const a = smooth(c01((f - .47 + .08 * v) * 4.2)) * edge, lit = c01(.35 + v * .4 + (f2 - f) * 2.5);
    [[92, 110, 138], mixc(mixc([148, 124, 144], [232, 158, 128], c01(lit * 1.5)), [255, 222, 170], c01(lit * 1.7 - .8))].forEach((c, k) => { const q = im[k].data; q[n] = c[0]; q[n + 1] = c[1]; q[n + 2] = c[2]; q[n + 3] = 255 * a * (k ? .92 : .5); });
  }
  return S2.map(([cv, g], k) => { g.putImageData(im[k], 0, 0); return cv; });
}
// one far row on its own strip, by night or in the light; its feet stand near the strip's foot
function paintRow(m, r, k, land) {
  const s = m.F / r.Z, w = m.W * 1.3, h = s * 1.15, [cv, g] = sheet(w, h, m.q), n = Math.ceil(w / (s * GAP)) + 1, hz = [land, c01((r.Z - 8) / 60)];
  for (let i = 0; i < n; i++) person(g, (i + .15 * (hash(i, r.i) - .5) + (r.i % 2) * .5) * s * GAP, h - s * .08, s * SIT, 0, r.i * 97 + i, hash(i, r.i + 50), k, hz);
  return cv;
}

S.nudba = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#060d18'; g.fillRect(0, 0, W, Hc);
    g.translate(0, Hc - H); // a still page lets the stage grow with its captions: the picture keeps one screen at its foot
    st.cloud ||= paintCloud();
    if (st.key !== key) {
      const m = st.m = { W, H, wide, q: Math.min(d, 1.5), hor: H * (wide ? .47 : .6), cx: W * (wide ? .4 : .5), F: H * (wide ? .8 : .52), up: 2.75 };
      st.far = paintFar(m);
      st.rows = ROWS.filter((r) => r.Z > LIVE).map((r) => ({ a: paintRow(m, r, .2, KEYS[0][4]), b: paintRow(m, r, .92, KEYS[4][4]) }));
      const R = rng(573); st.stars = Array.from({ length: wide ? 380 : 220 }, () => [R() * W, m.hor * R() ** .85, .5 + R() * .7, R(), R() * TAU]);
      st.key = key;
    }
    const m = st.m, { hor, cx, F, up } = m, P = c01(p), [top, mid, low, land, gFar, gNear] = hourAt(P), day = smooth(P), ex = W * .1;

    // ----- the sky: it pales from the east (left), wide and low, with no core -----
    let q = g.createLinearGradient(0, 0, 0, hor); q.addColorStop(0, rgb(top)); q.addColorStop(.58, rgb(mid)); q.addColorStop(1, rgb(low)); g.fillStyle = q; g.fillRect(0, 0, W, hor + 4);
    q = g.createLinearGradient(0, 0, W * 1.1, 0); q.addColorStop(0, rgb(top, 0)); q.addColorStop(1, rgb(mixc(top, mid, .35), .6)); g.fillStyle = q; g.fillRect(0, 0, W, hor + 4); // the west stays darker
    for (const [x, y, r, o, f] of st.stars) { // the low and eastern ones pale first
      const s0 = .1 + .3 * (1 - y / hor) * (.4 + .6 * x / W) + .12 * o, a = (1 - seg(P, s0, s0 + .2)) * (.7 + .3 * Math.sin(T * (1 + o * 2) + f)) * (1 - .6 * (y / hor) ** 3);
      if (a > .02) { g.fillStyle = `rgba(226,234,248,${a * .9})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    }
    const cw = Math.max(W * 1.35, hor * 2.7), ch = hor * .82, cxx = L(-.02, -.2, P) * W + Math.sin(T * .04) * 5;
    g.globalAlpha = .75 * (1 - seg(P, .3, .75)); g.drawImage(st.cloud[0], cxx, hor * .1, cw, ch); g.globalAlpha = smooth(seg(P, .28, .85)); g.drawImage(st.cloud[1], cxx, hor * .1, cw, ch); g.globalAlpha = 1;
    g.globalCompositeOperation = 'lighter';
    glow(g, ex, hor, W * (wide ? 1 : 1.5), '120,132,130', .55 * seg(P, .05, .4) * (1 - .4 * day), hor * .42);
    glow(g, ex, hor, W * (wide ? .95 : 1.5), '236,150,92', .5 * smooth(seg(P, .3, .85)), hor * .3);
    g.globalCompositeOperation = 'source-over';
    // birds, a loose flock, in the last part
    if (P > .56) { g.strokeStyle = 'rgba(38,48,60,.7)'; g.lineWidth = wide ? 1.6 : 1.2; for (let i = 0; i < 13; i++) { const x = W * (-.12 + (P - .56) * 1.35) + Math.cos(i * 2.4) * (18 + i * 5), y = hor * ((wide ? .66 : .94) - (P - .56) * .35) + Math.sin(i * 2.4) * (8 + i * 2), f = Math.sin(T * 6 + i * 1.7) * 2.6, z = (wide ? 6 : 4.4) * (.8 + hash(i, 4) * .4); g.beginPath(); g.moveTo(x - z, y - f); g.quadraticCurveTo(x - z * .4, y - 2, x, y); g.quadraticCurveTo(x + z * .4, y - 2, x + z, y - f); g.stroke(); } }

    // ----- the hills -----
    [.5, .3, .14].forEach((k, i) => { g.fillStyle = rgb(mixc(land, low, k * L(.45, 1, P))); g.fill(st.far.hills[i]); });
    g.globalCompositeOperation = 'lighter'; for (const [x, y, w, o] of st.far.win) { const a = 1 - seg(P, .25 + o * .4, .28 + o * .4); if (a > 0) { g.fillStyle = `rgba(255,190,110,${.8 * a})`; g.fillRect(x, y, w, w * 1.3); glow(g, x + w / 2, y + w / 2, w * 6, '255,160,80', .35 * a); } } g.globalCompositeOperation = 'source-over';

    // ----- the ground, the town at its far edge, and the rows: the view draws in a little through the scene -----
    q = g.createLinearGradient(0, hor, 0, H); q.addColorStop(0, rgb(mixc(land, low, .14 * L(.45, 1, P)))); q.addColorStop(.055, rgb(mixc(gFar, land, .3))); q.addColorStop(.18, rgb(gFar)); q.addColorStop(1, rgb(gNear)); g.fillStyle = q; g.fillRect(0, hor, W, H - hor);
    glow(g, W * .3, hor, W, '214,200,176', .16 + .3 * day, (H - hor) * .05); g.save(); g.translate(0, up * F / 84);
    g.fillStyle = rgb(mixc(land, [24, 28, 34], .34)); g.fill(st.far.town); g.fillStyle = rgb(mixc(land, [14, 26, 26], .5)); g.fill(st.far.palms);
    g.restore();
    const dz = .75 * smooth(P), yAt = (z) => hor + up * F / z, light = L(.2, .92, smooth(seg(P, .05, 1)));
    const matC = mixc(NIGHT, [186, 160, 108], .1 + .72 * light);
    const lampsAt = (z0, z1) => { for (const l of LAMPS) if (l.Z <= z0 && l.Z > z1) { // small clay lamps on the ground, put out one by one
      const z = l.Z - dz, x = cx + l.X * F / z, y = yAt(z), s = F / z * .13, a = (1 - seg(P, l.off, l.off + .03)) * (.9 + .1 * Math.sin(T * 7 + l.X * 5)); if (x < -80 || x > W + 80) continue;
      g.fillStyle = rgb(mixc(NIGHT, [118, 98, 70], .3 + .6 * light)); g.beginPath(); g.ellipse(x, y - s * .3, s * .6, s * .34, 0, 0, TAU); g.fill();
      if (a > 0) { g.globalCompositeOperation = 'lighter'; glow(g, x, y, s * 9, '255,150,70', .3 * a, s * 2.6); glow(g, x, y - s, s * 3.2, '255,176,96', .5 * a); g.fillStyle = `rgba(255,226,160,${a})`; g.beginPath(); g.ellipse(x + s * .3, y - s * .95, s * .13, s * .34, 0, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over'; }
    } };
    let last = 99;
    ROWS.forEach((r) => {
      const z = r.Z - dz, s = F / z, y = yAt(z); lampsAt(last, r.Z); last = r.Z;
      const y0 = yAt(z + .62), y1 = yAt(z - .3), hz = c01((r.Z - 8) / 60); // the mat under the row
      g.fillStyle = rgb(mixc(matC, gFar, .25 + hz)); g.fillRect(0, y0, W, y1 - y0);
      if (r.Z < LIVE) {
        g.fillStyle = rgb(mixc(matC, [96, 44, 34], .42)); g.fillRect(0, y0 + (y1 - y0) * .1, W, Math.max(1, (y1 - y0) * .05)); g.fillRect(0, y1 - (y1 - y0) * .14, W, Math.max(1, (y1 - y0) * .06));
        g.strokeStyle = rgb(mixc(matC, NIGHT, .5), .3); g.lineWidth = 1; g.beginPath(); for (let X = Math.floor(-cx / s / .22) * .22; X < (W - cx) / s + 1; X += .22) { g.moveTo(cx + X * F / (z + .62), y0); g.lineTo(cx + X * F / (z - .3), y1); } g.stroke();
        const n0 = Math.floor(-cx / (s * GAP)) - 1, n1 = Math.ceil((W - cx) / (s * GAP)) + 1;
        for (let i = n0; i <= n1; i++) { const n = r.i * 97 + i + 400, sway = Math.sin(T * (.5 + hash(n, 7) * .4) + hash(n, 8) * TAU) * .012 * s; person(g, cx + (i + .16 * (hash(n, 1) - .5) + (r.i % 2) * .5) * s * GAP + sway, y, s * SIT, r.w, n, hash(n, 6) + .8 * smooth(seg(P, .78, .86)), light, [land, 0]); }
      } else {
        const o = st.rows[r.i], w = W * 1.3 * r.Z / z, h = F / z * 1.15, x = cx - (cx + W * .15) * r.Z / z, y2 = y - h + s * .08; // widened from the vanishing line
        g.drawImage(o.a, x, y2, w, h); g.globalAlpha = c01((light - .2) / .72); g.drawImage(o.b, x, y2, w, h); g.globalAlpha = 1;
      }
    });
    // low mist over the far rows, and the hour's warmth along the ground from the left
    for (let i = 0; i < 6; i++) glow(g, W * ((i * .23 + P * .16 + T * .0015) % 1.25 - .1), hor + (H - hor) * (.03 + (i % 3) * .025), W * .4, '214,200,176', .3 * seg(P, .3, .9), (H - hor) * .06);
    g.globalCompositeOperation = 'soft-light'; q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, `rgba(255,214,150,${.5 * day})`); q.addColorStop(.7, 'rgba(255,214,150,0)'); g.fillStyle = q; g.fillRect(0, hor, W, H - hor);
    st.pat ||= g.createPattern(grainTile(), 'repeat'); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};
})();
