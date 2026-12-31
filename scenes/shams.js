(() => {
// The cover: the letter's own image (Kamal al-Din 2:485) over one day and one night. The view looks south from a height:
// east is on the left (the sun rises there, the last dawn pales there), west on the right. He is NOT drawn and no light
// stands for him: no moon, no single bright star, no disc once the cloud has closed, no spot in the last dawn.
// Ground: X across, Z away (1 = the foot of the screen, FAR = the horizon); one unit is U px at Z = 1.
const L = (a, b, k) => a + (b - a) * k, FAR = 6.25;
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, n = 5) => { let s = 0, a = .5; for (; n--; a /= 2, x = x * 2.03 + 7, y = y * 2.03 + 3) s += a * vn(x, y); return s; };
const sheet = (w, h, q = 1) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(w * q); cv.height = Math.ceil(h * q); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const poly = (g, P, c) => { g.fillStyle = c; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
const glows = {};
function glow(g, x, y, r, c, a, ry = r) {
  if (a <= .003) return;
  if (!glows[c]) { const [cv, q] = sheet(128, 128), k = q.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 8; i++) k.addColorStop(i / 8, `rgba(${c},${((1 - i / 8) ** 2.2).toFixed(3)})`); q.fillStyle = k; q.fillRect(0, 0, 128, 128); glows[c] = cv; }
  const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, a); g.drawImage(glows[c], x - r, y - ry, r * 2, ry * 2); g.globalAlpha = a0;
}

// ---------- the hour: sky top, middle, foot; the shade over the land and how much of it ----------
const KEYS = [
  [0, '#040a16', '#0a1b2c', '#17353f', '#04101a', .81], [.08, '#091830', '#1a3650', '#4f6a72', '#0a1a2a', .66], [.15, '#2c4c7a', '#8596b0', '#eeb98c', '#2a2a40', .34],
  [.215, '#4a86bf', '#98c4dc', '#f0cd9c', '#3a4048', .05], [.34, '#7296b0', '#adc6d0', '#e9efe0', '#405058', 0], [.54, '#7296b0', '#adc6d0', '#e9ecd8', '#405058', 0],
  [.6, '#3a5280', '#8a86a2', '#dba488', '#2c2440', .38], [.66, '#0c1a36', '#24365c', '#5b5a76', '#0c1428', .68], [.73, '#030917', '#091730', '#152c44', '#040d18', .83],
  [.88, '#030917', '#091730', '#152c44', '#040d18', .83], [.94, '#081a32', '#173850', '#4a6d74', '#071522', .74], [1, '#10294a', '#3d6680', '#c9bb98', '#10202e', .54],
].map((k) => k.map((v) => (typeof v === 'string' ? hex(v) : v)));
function hourAt(p) {
  let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = smooth(seg(p, a[0], b[0]));
  return { top: mixc(a[1], b[1], k), mid: mixc(a[2], b[2], k), low: mixc(a[3], b[3], k), shade: mixc(a[4], b[4], k), dark: L(a[5], b[5], k) };
}

// ---------- the land ----------
const RIV = [[.95, .47], [1.4, .24], [1.8, .06], [2.3, .1], [2.8, .46], [3.5, 1.05], [4.6, 1.5], [6.3, 2.1]];
const river = (Z) => { let i = 0; while (i < RIV.length - 2 && Z > RIV[i + 1][0]) i++; return L(RIV[i][1], RIV[i + 1][1], smooth(seg(Z, RIV[i][0], RIV[i + 1][0]))); };
const ROAD = 2.3, roadX = (X) => ROAD + .05 * Math.sin(X * 1.7), hump = (X) => .055 * smooth(c01(1 - Math.abs(X - river(ROAD)) / .34)); // the bridge's rise
const at = (m, X, Z, up = 0) => [m.cx + X * m.U / Z, m.hor + (m.H - m.hor) * (1 / Z - 1 / FAR) / (1 - 1 / FAR) - up * m.U / Z];
const strip = (m, z0, z1, lo, hi, n = 40) => { const A = [], B = []; for (let i = 0; i <= n; i++) { const Z = 1 / L(1 / z0, 1 / z1, i / n); A.push(at(m, lo(Z), Z)); B.push(at(m, hi(Z), Z)); } return A.concat(B.reverse()); };
const bank = (m, w) => strip(m, .95, 6.2, (Z) => river(Z) - w, (Z) => river(Z) + w, 60);
const ridge = (m, k) => (x) => m.hor - m.H * (m.wide ? 1 : .62) * [.135, .085, .04][k] * (.25 + 1.15 * fbm(x / m.H * [2.1, 2.9, 4.2][k] + k * 31, k * 9 + 2, 5));
function paintLand(m) {
  const [cv, g] = sheet(m.W, m.H, m.q), { W, H, hor } = m, R = rng(77);
  [[126, 152, 166], [112, 146, 142], [104, 142, 112]].forEach((c, k) => {
    const y = ridge(m, k), q = g.createLinearGradient(0, hor - H * .12, 0, hor + 4); q.addColorStop(0, rgb(c)); q.addColorStop(1, rgb(mixc(c, [190, 206, 184], .82)));
    g.fillStyle = q; g.beginPath(); g.moveTo(0, hor + 6); for (let x = 0; x <= W + 3; x += 3) g.lineTo(x, y(x)); g.lineTo(W, hor + 6); g.fill();
    g.strokeStyle = 'rgba(40,66,72,.1)'; g.lineWidth = 1.2; for (let x = -20; x < W; x += 9) { const y0 = y(Math.max(0, x)), n = 8 + R() * 22; g.beginPath(); g.moveTo(x, y0 + 3); g.quadraticCurveTo(x + n * .3, y0 + n * .5, x + n * (R() - .2), Math.min(hor, y0 + n)); g.stroke(); } // folds
  });
  const base = g.createLinearGradient(0, hor, 0, H); base.addColorStop(0, '#bccdb6'); base.addColorStop(.3, '#86a45e'); base.addColorStop(1, '#55793a'); g.fillStyle = base; g.fillRect(0, hor, W, H - hor);
  const tones = ['#7fa453', '#94b05c', '#6a9448', '#b9b568', '#c9b56c', '#a8925c', '#5f8a48', '#8aa850'].map(hex);
  const zs = [6.2, 5.3, 4.55, 3.9, 3.35, 2.9, 2.5, 2.1, 1.55, .95];
  for (let r = 0; r < zs.length - 1; r++) {
    const z1 = zs[r], z0 = zs[r + 1], sk = .22; // rows far to near, leaning a little
    for (let X = -m.cx / m.U * z1 - 3 - R(); X < (W - m.cx) / m.U * z1 + 1;) {
      const w = .55 + R() * 1.1, c = mixc(tones[R() * tones.length | 0], [186, 204, 178], c01((z0 - 2.2) / 5)), P = (x, z) => at(m, x + (z - 3) * sk, z), Q = [P(X, z1), P(X + w, z1), P(X + w, z0), P(X, z0)];
      poly(g, Q, rgb(c)); g.save(); g.beginPath(); Q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip();
      const n = 9 + (R() * 9 | 0), across = R() < .4; g.lineWidth = Math.max(.6, 2.6 / z0);
      for (let i = 1; i < n; i++) { g.strokeStyle = i % 2 ? 'rgba(48,66,24,.2)' : 'rgba(244,238,170,.17)'; const k = i / n, a = across ? P(X, L(z0, z1, k)) : P(X + w * k, z0), b = across ? P(X + w, L(z0, z1, k)) : P(X + w * k, z1); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
      g.restore(); g.strokeStyle = 'rgba(52,78,36,.5)'; g.lineWidth = Math.max(.7, 3.2 / z0); g.beginPath(); g.moveTo(...Q[0]); g.lineTo(...Q[3]); g.lineTo(...Q[2]); g.stroke();
      for (let i = R() < .6 ? 4 + R() * 7 : 0; i > 0; i--) { const z = L(z0, z1, R()), [x, y] = P(X, z), s = m.U * (.035 + R() * .035) / z; bush(g, x, y, s, R, c01((z - 2) / 5)); }
      X += w;
    }
  }
  poly(g, bank(m, .2), '#5c8440'); poly(g, bank(m, .145), '#a39a68'); poly(g, bank(m, .115), '#7da3ae');
  // the road to the bridge, and the lane to the town
  const road = []; for (let X = -4; X <= 9; X += .12) road.push(X);
  poly(g, road.map((X) => at(m, X, roadX(X) + .1)).concat(road.map((X) => at(m, X, roadX(X) - .07)).reverse()), '#cdb888');
  poly(g, strip(m, 2.35, 3.2, (Z) => -.75 - .2 * (Z - 2.3) - .045, (Z) => -.75 - .2 * (Z - 2.3) + .06), '#c6b182');
  g.strokeStyle = 'rgba(110,86,50,.3)'; g.lineWidth = 1.2; [.03, -.02].forEach((o) => { g.beginPath(); road.forEach((X, i) => { const [x, y] = at(m, X, roadX(X) + o); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); });
  const hz = g.createLinearGradient(0, hor - H * .06, 0, hor + (H - hor) * .3); hz.addColorStop(0, 'rgba(196,210,192,0)'); hz.addColorStop(.28, 'rgba(196,210,192,.88)'); hz.addColorStop(.5, 'rgba(200,214,194,.42)'); hz.addColorStop(1, 'rgba(204,216,196,0)'); g.fillStyle = hz; g.fillRect(0, hor - H * .06, W, H * .4);
  return cv;
}
function bush(g, x, y, s, R, haze = 0) {
  g.fillStyle = 'rgba(30,48,24,.25)'; g.beginPath(); g.ellipse(x + s * .3, y, s * 1.1, s * .28, 0, 0, TAU); g.fill();
  [['#3f6430', 0], ['#5f8a3e', -.22], ['#86ac54', -.42]].forEach(([c, o], j) => { g.fillStyle = rgb(mixc(hex(c), [186, 204, 178], haze * .7)); for (let i = 0; i < 4 - j; i++) { g.beginPath(); g.arc(x + (R() - .5) * s * (1.2 - j * .3) + o * s * .3, y - s * (.45 + R() * .5) + o * s * .3, s * (.5 - j * .12), 0, TAU); g.fill(); } });
}
function palm(g, x, y, h, R) {
  const lean = (R() - .5) * .16, tx = x + lean * h, ty = y - h;
  g.fillStyle = 'rgba(30,48,24,.25)'; g.beginPath(); g.ellipse(x + h * .1, y, h * .2, h * .035, 0, 0, TAU); g.fill();
  g.strokeStyle = '#7b6242'; g.lineWidth = h * .05; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * h * .2, y - h * .6, tx, ty); g.stroke();
  for (let i = 0; i < 11; i++) { const a = -Math.PI * (.02 + .96 * i / 10) + (R() - .5) * .16, l = h * (.34 + R() * .1), ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * .62 + l * .34; g.strokeStyle = i % 2 ? '#4b7436' : '#6d9a45'; g.lineWidth = h * .035; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(L(tx, ex, .5), ty + Math.sin(a) * l * .7 - h * .03, ex, ey); g.stroke(); }
}
// the town, the bridge and the trees; returns the sheet and the windows
function paintTown(m) {
  const [cv, g] = sheet(m.W, m.H, m.q), R = rng(41), win = [], smoke = [], items = [];
  for (let i = 0; i < 30; i++) { const Z = 3.95 - 1.0 * (i / 30) ** 1.1; items.push({ k: 0, Z, X: -.35 - 1.65 * ((i * .618 + .13) % 1) - .08 * (Z - 3) }); }
  for (let i = 0; i < 13; i++) items.push({ k: 1, Z: 2.85 + R() * 1.25, X: -.15 - R() * 2.1 });
  [[1.72, .34], [1.98, -.2], [2.75, .2], [2.62, .72], [3.2, .55], [3.4, 1.42], [2.9, 1.0], [4.1, 1.0], [1.9, .42], [2.6, 1.5], [2.7, 2.2], [3.3, 2.6]].forEach(([Z, X]) => items.push({ k: 1, Z, X }));
  items.push({ k: 2, Z: ROAD, X: river(ROAD) });
  items.sort((a, b) => b.Z - a.Z).forEach(({ k, X, Z }) => {
    const [x, y] = at(m, X, Z), s = m.U / Z;
    if (k === 1) return palm(g, x, y, s * (.3 + R() * .14), R);
    if (k === 2) { // the bridge: a low stone arch
      const top = [], b = []; for (let i = -10; i <= 10; i++) { const u = X + i * .034; top.push(at(m, u, roadX(u), hump(u) + .012)); b.push(at(m, u, roadX(u) - .1, hump(u))); }
      poly(g, top.concat([...b].reverse()), '#d6c497'); const lo = [at(m, X + .34, ROAD - .1, -.03), at(m, X - .34, ROAD - .1, -.03)]; poly(g, b.concat(lo), '#a48f66');
      const [ax, ay] = at(m, X, ROAD - .1, -.035); g.fillStyle = '#2f4a50'; g.beginPath(); g.ellipse(ax, ay, s * .125, s * .066, 0, Math.PI, TAU); g.fill();
      g.strokeStyle = '#e6d7ae'; g.lineWidth = Math.max(1.2, s * .012); g.beginPath(); b.forEach(([u, v], i) => (i ? g.lineTo(u, v - s * .012) : g.moveTo(u, v - s * .012))); g.stroke(); return;
    }
    const w = s * (.17 + R() * .13), h = s * (.15 + R() * .11), dp = s * .075, sd = s * .05, c = mixc([214, 190, 146], [186, 156, 114], R()), hz = c01((Z - 2.6) / 6), col = (k2) => rgb(mixc(mixc(c, k2 < 0 ? [70, 52, 48] : [255, 244, 214], Math.abs(k2)), [190, 204, 190], hz)), x0 = x - w / 2, yt = y - h;
    g.fillStyle = 'rgba(40,44,30,.28)'; g.beginPath(); g.ellipse(x + sd, y, w * .66, s * .03, 0, 0, TAU); g.fill();
    poly(g, [[x0 + w, y], [x0 + w + sd, y - dp * .8], [x0 + w + sd, yt - dp * .8], [x0 + w, yt]], col(-.34)); // the west wall
    const q = g.createLinearGradient(0, yt, 0, y); q.addColorStop(0, col(.12)); q.addColorStop(1, col(-.1)); g.fillStyle = q; g.fillRect(x0, yt, w, h);
    poly(g, [[x0, yt], [x0 + sd, yt - dp * .8], [x0 + w + sd, yt - dp * .8], [x0 + w, yt]], col(.42)); poly(g, [[x0 + w * .06, yt - dp * .1], [x0 + sd + w * .04, yt - dp * .68], [x0 + w * .96 + sd, yt - dp * .68], [x0 + w * .94, yt - dp * .1]], col(.16)); // the flat roof inside its low wall
    const n = w > s * .23 ? 3 : 2, ww = s * .024, dr = R() * n | 0;
    for (let i = 0; i < n; i++) { const wx = x0 + w * (i + .5) / n; g.fillStyle = '#5a4636'; if (i === dr) { g.beginPath(); g.moveTo(wx - ww, y); g.lineTo(wx - ww, y - s * .07); g.quadraticCurveTo(wx, y - s * .105, wx + ww, y - s * .07); g.lineTo(wx + ww, y); g.fill(); } else { const wy = yt + h * .3; g.fillRect(wx - ww * .75, wy, ww * 1.5, s * .045); win.push([wx, wy, ww * 1.5, s * .045, R()]); } }
    if (R() < .22) smoke.push([x + w * .2, yt - dp, s]);
  });
  return { cv, win: win.filter((w) => w[0] > 4 && w[0] < m.W), smoke };
}

// ---------- the cloud bank (one noise sheet, by day and at dusk), the sky river, the blades ----------
const BW = 1100, BH = 380;
function paintCloud() {
  const D = new Float32Array(BW * BH), S = [sheet(BW, BH), sheet(BW, BH)], im = S.map(([, g]) => g.createImageData(BW, BH));
  for (let y = 0, n = 0; y < BH; y++) for (let x = 0; x < BW; x++, n++) {
    const u = x / BW, v = y / BH, wx = fbm(x / 70 + 40, y / 60, 3) * .8, f = fbm(x / 105 + wx, y / 74 + wx, 6), side = Math.min(smooth(seg(u, .01, .2)), smooth(seg(1 - u, .01, .2)));
    D[n] = f + .66 * side * smooth(seg(1 - v, .02, .26)) - .6 - .5 * (1 - seg(u, 0, .06) * seg(1 - u, 0, .06));
  }
  for (let y = 0, n = 0; y < BH; y++) for (let x = 0; x < BW; x++, n++) {
    const d = D[n], a = smooth(c01(d / .24)), up = D[Math.max(0, y - 9) * BW + Math.max(0, x - 4)], lit = Math.min(.86, c01(.62 + (d - up) * 3 - (d - .3) * .75)), v = y / BH;
    [mixc([150, 168, 184], [255, 254, 246], lit), mixc([44, 48, 82], mixc([150, 130, 156], [214, 146, 130], smooth(seg(v, .2, .85))), lit * lit * .85)].forEach((c, k) => { const o = n * 4, q = im[k].data; q[o] = c[0]; q[o + 1] = c[1]; q[o + 2] = c[2]; q[o + 3] = a * 255; });
  }
  return S.map(([cv, g], k) => { g.putImageData(im[k], 0, 0); return cv; });
}
function paintGalaxy() {
  const [cv, g] = sheet(480, 160), im = g.createImageData(480, 160);
  for (let y = 0, n = 0; y < 160; y++) for (let x = 0; x < 480; x++, n += 4) { const b = Math.exp(-(((y - 80) / 34) ** 2)) * smooth(seg(x, 0, 90)) * smooth(seg(480 - x, 0, 90)), f = fbm(x / 34, y / 22, 5); im.data[n] = 176; im.data[n + 1] = 200; im.data[n + 2] = 226; im.data[n + 3] = 255 * b * c01((f - .3) * 1.5) * .55; }
  g.putImageData(im, 0, 0); return cv;
}
const BLW = 640, BLH = 90;
function paintBlades(cols, ears) {
  const [cv, g] = sheet(BLW, BLH), R = rng(ears ? 5 : 9);
  for (let i = 0; i < 520; i++) {
    const x = R() * BLW, h = BLH * (.62 + R() * .34), b = (R() - .5) * 16; g.lineWidth = 1.6 + R() * 1.4; g.strokeStyle = cols[R() * cols.length | 0];
    for (const o of [-BLW, 0, BLW]) { if (x + o < -20 || x + o > BLW + 20) continue; g.beginPath(); g.moveTo(x + o, BLH); g.quadraticCurveTo(x + o, BLH - h * .6, x + o + b, BLH - h); g.stroke(); if (ears && i % 2) { g.lineWidth = 4.6; g.strokeStyle = cols[i % 3 ? 2 : 3]; g.beginPath(); g.moveTo(x + o + b * .7, BLH - h * .82); g.lineTo(x + o + b, BLH - h); g.stroke(); } }
  }
  g.globalCompositeOperation = 'source-atop'; const q = g.createLinearGradient(0, 0, 0, BLH); q.addColorStop(.3, 'rgba(26,44,16,0)'); q.addColorStop(1, 'rgba(26,44,16,.55)'); g.fillStyle = q; g.fillRect(0, 0, BLW, BLH);
  return cv;
}
// one row of blades from x0 to x1 standing on y, h tall
function blades(g, img, x0, x1, y, h, tw, off) {
  if (h < 1) return;
  for (let x = x0 - (((x0 - off) % tw) + tw) % tw; x < x1; x += tw) { const a = Math.max(x, x0), b = Math.min(x + tw, x1), k = BLW / tw; if (b - a > .5) g.drawImage(img, (a - x) * k, 0, (b - a) * k, BLH, a, y - h, b - a, h); }
}

// ---------- the living: faceless, seen from far ----------
const limb = (g, w, ...P) => { g.lineWidth = w; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
// a man, 1 = his height, facing +x; bow 0..1 bends him; tool: a hoe in his hands, its swing sw 0..1
function man(g, x, y, h, dir, { robe, tc = '#e9e2cf', bow = 0, walk = 0, ph = 0, tool, sw = 0 }) {
  const s = Math.sin(ph) * walk;
  g.fillStyle = 'rgba(24,38,20,.3)'; g.beginPath(); g.ellipse(x, y, h * .24, h * .045, 0, 0, TAU); g.fill();
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.strokeStyle = '#2a2018'; limb(g, .06, [-.05, -.2], [-.05 + s * .13, -.01]); limb(g, .06, [.05, -.2], [.05 - s * .13, -.01]);
  g.fillStyle = robe; g.beginPath(); g.moveTo(-.11, -.54); g.quadraticCurveTo(-.15, -.3, -.15 + s * .03, -.09); g.lineTo(.14 + s * .03, -.09); g.quadraticCurveTo(.14, -.3, .11, -.54); g.fill();
  g.translate(0, -.5); g.rotate(bow * 1.05);
  g.beginPath(); g.moveTo(-.115, .03); g.quadraticCurveTo(-.17, -.2, -.15, -.31); g.quadraticCurveTo(-.08, -.37, 0, -.37); g.quadraticCurveTo(.1, -.37, .15, -.3); g.quadraticCurveTo(.15, -.15, .115, .03); g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.115, .03); g.quadraticCurveTo(-.17, -.2, -.15, -.31); g.lineTo(-.06, -.34); g.quadraticCurveTo(-.05, -.1, -.03, .03); g.fill();
  g.strokeStyle = robe; const hx = .27, hy = tool ? -.1 - sw * .2 : -.02;
  if (tool) { g.strokeStyle = '#6b4c2c'; limb(g, .026, [hx - .16, hy - .16], [hx + .26, hy + .34 - sw * .28]); g.strokeStyle = '#3d4246'; limb(g, .045, [hx + .26, hy + .34 - sw * .28], [hx + .17, hy + .4 - sw * .28]); g.strokeStyle = robe; limb(g, .085, [.08, -.28], [.17, -.17], [hx, hy]); }
  else limb(g, .085, [.1, -.28], [.12 - s * .06, -.14], [.1 - s * .14, -.01]);
  g.fillStyle = '#241a16'; g.beginPath(); g.ellipse(.015, -.42, .055, .065, 0, 0, TAU); g.fill();
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, -.468, .094, .05, -.06, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, -.503, .062, .036, -.06, 0, TAU); g.fill();
  g.restore();
}
// a laden camel, 1 = its height at the head, facing +x
function camel(g, x, y, h, ph, coat, load) {
  g.fillStyle = 'rgba(24,38,20,.28)'; g.beginPath(); g.ellipse(x, y, h * .42, h * .04, 0, 0, TAU); g.fill();
  g.save(); g.translate(x, y - Math.abs(Math.sin(ph)) * h * .012); g.scale(h, h);
  [[-.24, 0, 1], [.2, Math.PI, 1], [-.17, Math.PI, 0], [.26, 0, 0]].forEach(([lx, o, back]) => { const s = Math.sin(ph + o); g.strokeStyle = back ? '#6d5030' : coat; limb(g, .055, [lx, -.42], [lx + s * .045 + .012, -.22]); limb(g, .036, [lx + s * .045 + .012, -.22], [lx + s * .11, -.015 - Math.max(0, Math.cos(ph + o)) * .03]); });
  g.fillStyle = g.strokeStyle = coat; g.beginPath(); g.ellipse(0, -.52, .33, .145, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-.02, -.68, .13, .13, 0, 0, TAU); g.fill();
  g.lineWidth = .085; g.beginPath(); g.moveTo(.26, -.52); g.quadraticCurveTo(.43, -.4, .44, -.68); g.quadraticCurveTo(.44, -.84, .47, -.9); g.stroke();
  g.beginPath(); g.ellipse(.525, -.905, .085, .042, .14, 0, TAU); g.fill(); limb(g, .03, [-.32, -.55], [-.37, -.34]);
  g.fillStyle = load; g.beginPath(); g.ellipse(.0, -.56, .17, .15, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(-.02, -.5, .16, .09, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(240,222,170,.75)'; limb(g, .016, [-.09, -.69], [-.1, -.43]); limb(g, .016, [.08, -.69], [.09, -.43]); g.restore();
}
const COATS = ['#b98e58', '#a67c4a', '#c79c66', '#96703f', '#b58a55'], LOADS = ['#8c3b30', '#3f6a5c', '#a8763a', '#55507e', '#7c4632'];
// where each works: X, Z, when he comes, the robe
const WORK = [[-.6, 1.5, .2, '#7a4a38'], [-.26, 1.53, .215, '#3f5f7a'], [.62, 1.56, .21, '#6d6440'], [-.86, 1.48, .225, '#59704a'], [-.42, 2.13, .23, '#80583a']];

S.shams = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#050b14'; g.fillRect(0, 0, W, Hc);
    g.translate(0, Hc - H); // a still page lets the stage grow with its captions: the picture keeps one screen at its foot
    st.cloud ||= paintCloud(); st.gal ||= paintGalaxy();
    st.green ||= paintBlades(['#4f8a34', '#6da544', '#8cc058', '#3e752c'], 0); st.gold ||= paintBlades(['#93a044', '#b9a848', '#dcc062', '#efd98a'], 1);
    if (st.key !== key) {
      const m = st.m = { W, H, wide, q: Math.min(d, 1.5), hor: H * (wide ? .45 : .63), cx: W * (wide ? .31 : .5), U: wide ? Math.min(W * .46, H * .82) : W };
      st.land = paintLand(m); st.town = paintTown(m); st.live = sheet(W, H, m.q);
      const R = rng(1255); st.stars = Array.from({ length: wide ? 420 : 240 }, () => [R() * W, m.hor * R() ** .85, .55 + R() ** 5 * 1.25, R(), R() * TAU, R()]);
      st.sky = new Path2D(); st.sky.moveTo(0, H + 2); for (let x = 0; x <= W + 3; x += 3) st.sky.lineTo(x, Math.min(...[0, 1, 2].map((k) => ridge(m, k)(x)))); st.sky.lineTo(W + 3, H + 2); st.sky.closePath();
      st.riv = new Path2D(); bank(m, .115).forEach(([x, y], i) => (i ? st.riv.lineTo(x, y) : st.riv.moveTo(x, y)));
      st.key = key;
    }
    const m = st.m, { hor, cx, U } = m, h = hourAt(p);

    // ----- the sky (foot: where the hills begin) -----
    const foot = hor * (wide ? .74 : .95), sk = g.createLinearGradient(0, 0, 0, foot); sk.addColorStop(0, rgb(h.top)); sk.addColorStop(.62, rgb(h.mid)); sk.addColorStop(1, rgb(h.low)); g.fillStyle = sk; g.fillRect(0, 0, W, hor + 4);
    const n1 = 1 - seg(p, .06, .125), n2 = seg(p, .63, .74), pale = smooth(seg(p, .9, 1)), night = Math.max(n1, n2 * (1 - pale * .75));
    if (night > 0) { g.save(); g.globalAlpha = night * .6; g.translate(W * (wide ? .36 : .5), hor * .42); g.rotate(-.42 + p * .1); const gw = Math.max(W, hor) * 1.25; g.drawImage(st.gal, -gw / 2, -gw / 6, gw, gw / 3); g.restore(); }
    if (n1 > 0 || p > .6) for (const [x, y, r, o, f, c] of st.stars) { // in the evening they come out one by one; the low and eastern ones pale first
      const low = y / hor, a = (p < .4 ? n1 * (1 - .5 * low * seg(p, .02, .09)) : seg(p, .615 + .17 * o, .627 + .17 * o) * (1 - pale * c01(.25 + low * .9 + (1 - x / W) * .35))) * (.72 + .28 * Math.sin(T * (1 + c * 2) + f)) * (1 - .45 * low * low);
      if (a <= .02) continue;
      g.fillStyle = rgb(c < .2 ? [255, 226, 190] : c < .5 ? [198, 218, 255] : [240, 244, 250], a); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      if (r > 1.15) glow(g, x, y, r * 5, '190,214,255', a * .35);
    }
    // the sun: it rises in the east and is lost behind the bank; from then on there is no disc
    const up = ease.out(seg(p, .115, .27)), sx = W * L(wide ? .15 : .2, wide ? .3 : .44, seg(p, .115, .34)), sy = L(hor + H * .03, wide ? hor * .5 : hor * .79, up), sr = wide ? H * .038 : 19;
    const cw = Math.max(W * 1.75, hor * 2.6), cIn = ease.io(seg(p, .19, .37)), cOut = seg(p, .56, .7), cx0 = L(W * 1.02, -cw * .22, cIn) - cw * .5 * smooth(cOut) + Math.sin(T * .05) * 6, cover = c01((sx + sr - (cx0 + cw * .1)) / (cw * .07)), sun = seg(p, .11, .13) * (1 - cover);
    g.globalCompositeOperation = 'lighter';
    glow(g, W * .12, hor, W * .75, '255,170,110', .55 * seg(p, .07, .15) * (1 - seg(p, .18, .27)), hor * .5);
    glow(g, W * .85, hor, W * .7, '236,128,92', .4 * seg(p, .54, .6) * (1 - seg(p, .61, .67)), hor * .34);
    glow(g, W * .1, foot, W * .95, '176,178,150', .55 * pale, hor * .3);
    if (sun > 0) { glow(g, sx, sy, sr * 9, '255,196,120', .3 * sun); glow(g, sx, sy, sr * 3, '255,214,140', .34 * sun); }
    g.globalCompositeOperation = 'source-over';
    if (sun > 0) { g.fillStyle = rgb(mixc([255, 232, 184], [255, 253, 238], up), sun); g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fill(); }
    if (p > .18 && p < .74) {
      const a = 1 - seg(p, .605, .675), du = smooth(seg(p, .54, .61)), da = 1 - smooth(seg(p, .15, .24)); g.globalAlpha = a;
      const y = -hor * .1, ch = hor * (wide ? 1.1 : 1.24); g.drawImage(st.cloud[0], cx0, y, cw, ch); if (du + da > 0) { g.globalAlpha = a * Math.max(du, da); g.drawImage(st.cloud[1], cx0, y, cw, ch); } g.globalAlpha = 1;
    }
    const day = seg(p, .17, .25) * (1 - seg(p, .54, .62));
    if (day > 0) { g.strokeStyle = `rgba(44,58,66,${.7 * day})`; g.lineWidth = wide ? 1.7 : 1.3; for (let i = 0; i < 9; i++) { const x = W * ((wide ? -.1 : -.2) + (p - .17) * 2.6) - Math.abs(i - 4) * 17 + i * 3, y = hor * (wide ? .62 : .87) + (i - 4) * 7 - (p - .17) * hor * .25, f = Math.sin(T * 6 + i * 1.3) * 3, q = wide ? 7 : 5; g.beginPath(); g.moveTo(x - q, y - f); g.quadraticCurveTo(x - q * .4, y - 2, x, y); g.quadraticCurveTo(x + q * .4, y - 2, x + q, y - f); g.stroke(); } }

    // ----- the land, and the hour over it -----
    g.drawImage(st.land, 0, 0, W, H); g.fillStyle = rgb(h.shade, h.dark); g.fill(st.sky);
    const deep = (c) => rgb(mixc(c, [5, 16, 24], h.dark * .5)); const wt = g.createLinearGradient(0, hor, 0, H); wt.addColorStop(.03, rgb(h.low, 0)); wt.addColorStop(.2, rgb(mixc(h.low, [255, 255, 255], .12 * day))); wt.addColorStop(.45, deep(h.mid)); wt.addColorStop(1, deep(mixc(h.mid, h.top, .7))); g.fillStyle = wt; g.fill(st.riv);
    g.save(); g.clip(st.riv); const R = rng(8), gl = mixc(h.low, [255, 255, 250], .3 + .5 * day);
    for (let i = 0; i < 130; i++) { const Z = 1 / L(1 / 6.1, 1, R() ** 1.3), [x, y] = at(m, river(Z) + (R() - .5) * .22, Z), l = U * (.02 + R() * .05) / Z, a = (.5 + .5 * Math.sin(T * (1.2 + R() * 1.6) + R() * TAU)) * (.16 + .6 * day); g.strokeStyle = rgb(gl, a); g.lineWidth = Math.max(.7, U * .0045 / Z); g.beginPath(); g.moveTo(x - l + Math.sin(T * .6 + i) * 2, y); g.lineTo(x + l, y); g.stroke(); }
    g.restore();
    // mist lies low at the two dawns
    const mist = Math.max(seg(p, .04, .12) * (1 - seg(p, .17, .25)), pale * .7); if (mist > 0) for (let i = 0; i < 7; i++) glow(g, W * ((i * .29 + p * .5 + T * .002) % 1.2 - .1), hor + (H - hor) * (.05 + (i % 3) * .07), W * .34, `${h.low.map((v) => (v * .82 + 30) | 0).join()}`, .38 * mist, (H - hor) * .085);

    // ----- the town, the crops, the people: on their own sheet, under the same hour -----
    const [lc, q] = st.live; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.drawImage(st.town.cv, 0, 0, W, H);
    // the caravan on the road, over the bridge
    const lead = L(-1.9, 4.6, seg(p, .26, .64)); if (p > .25 && p < .65) for (let i = 5; i >= 0; i--) { const X = lead - (i ? .12 + i * .29 : 0), Z = roadX(X), [x, y] = at(m, X, Z, hump(X)); if (x < -60 || x > W + 60) continue; i ? camel(q, x, y, U * .205 / Z, X * 15 + i * 1.9, COATS[i - 1], LOADS[i - 1]) : man(q, x, y, U * .137 / Z, 1, { robe: '#6a3f2e', walk: 1, ph: X * 26 }); }
    const grow = .02 + .075 * smooth(seg(p, .14, .56)), rows = [];
    for (let Z = 2.04; Z > 1.62; Z *= .988) rows.push([Z, st.gold, 1.06]); for (let Z = 1.44; Z > .97; Z *= .986) rows.push([Z, st.green, 1]);
    const men = p > .19 && p < .68 ? WORK.map(([X, Z, a, robe], i) => { const come = seg(p, a, a + .06), go = seg(p, .6 + i * .006, .66 + i * .004), far = X > .3 ? 2.2 : -2.1 - (Z - 1.5), k = come < 1 ? smooth(come) : 1 - smooth(go), x = L(far, X + Math.sin(p * 9 + i) * .03, k), mv = come < 1 || go > 0 ? 1 : 0; return [Z, x, i, mv, robe, (X > .3 ? -1 : 1) * (go > 0 ? -1 : 1)]; }) : [];
    const drawMan = ([Z, X, i, mv, robe, dir]) => { const [x, y] = at(m, X, Z), sw = .5 + .5 * Math.sin(p * 150 + T * .9 + i * 2); man(q, x, y, U * .14 / Z, dir, { robe, walk: mv, ph: X * 24, bow: mv ? 0 : i === 2 ? .3 : .62 + .2 * sw, tool: !mv, sw, tc: i % 2 ? '#e9e2cf' : '#d8c39a' }); };
    let left = men.sort((a, b) => b[0] - a[0]);
    rows.forEach(([Z, img, k], i) => {
      while (left.length && left[0][0] >= Z) drawMan(left.shift());
      const y = at(m, 0, Z)[1], s = U / Z, rx = river(Z), hh = grow * k * s * (.92 + .16 * hash(i, 3)), e1 = .02 + .06 * hash(i, 11), e2 = .02 + .06 * hash(i, 13), off = hash(i, 7) * 600 + Math.sin(T * .9 + i * .5) * s * .006;
      const xl = cx + (rx - .17 - e1) * s, xr = cx + (rx + .17 + e2) * s, e = .03 * s; // the rows come down to the bank
      blades(q, img, -4, xl - e * 3, y, hh, s * .95, off); blades(q, img, xr + e * 3, W + 4, y, hh, s * .95, off + 200);
      [.4, .65, .85].forEach((f, j) => { blades(q, img, xl - e * (j + 1), xl - e * j, y, hh * f, s * .95, off); blades(q, img, xr + e * j, xr + e * (j + 1), y, hh * f, s * .95, off + 200); });
    });
    left.forEach(drawMan);
    q.globalCompositeOperation = 'source-atop'; q.fillStyle = rgb(h.shade, h.dark); q.fillRect(0, 0, W, H); g.drawImage(lc, 0, 0, W, H);

    // ----- hearth smoke by day, lamps in the windows at evening and before dawn -----
    const sm = Math.max(day, seg(p, .1, .16) * (1 - seg(p, .54, .62))); if (sm > 0) st.town.smoke.forEach(([x, y, s], j) => { for (let i = 0; i < 9; i++) { const k = (i / 9 + T * .03 + j * .3) % 1; glow(g, x + k * k * s * .3 + Math.sin(k * 7 + j) * s * .015, y - k * s * .42, s * (.02 + k * .08), '226,230,226', .34 * sm * (1 - k) * Math.min(1, k * 8)); } });
    g.globalCompositeOperation = 'lighter';
    st.town.win.forEach(([x, y, w, hh, o], i) => {
      const o2 = (o * 7.3) % 1, a = Math.max(o < .16 ? 1 - seg(p, .07 + o * .1, .1 + o * .1) : 0, o < .6 ? seg(p, .585 + o * .08, .6 + o * .08) * (1 - seg(p, .7 + o2 * .1, .715 + o2 * .1)) : 0, o2 < .3 ? seg(p, .835 + o2 * .3, .85 + o2 * .3) : 0) * (.88 + .12 * Math.sin(T * 5 + i * 2.1));
      if (a <= .01) return; g.fillStyle = `rgba(255,196,112,${.95 * a})`; g.fillRect(x - w / 2, y, w, hh); glow(g, x, y + hh / 2, hh * 3.4, '255,160,80', .5 * a);
    });
    g.globalCompositeOperation = 'source-over';
    st.pat ||= g.createPattern(grainTile(), 'repeat'); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};
})();
