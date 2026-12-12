/* The sets: NYC streets by neighbourhood, subway stairs, platform and car, and clay landmarks for the stops. */
import { THREE, clay, box, sph, cap, cyl, cone, tor, add, grp, sign, signTex, soft, windowGrid, rng, hash } from './clay.js';

const SW = 5, BX = 9.5; // road half-width, building line
export const WALK_X = [6.4, 7.25, 8.1];

/* ---------- small props ---------- */
export function taxi(p, night) {
  const g = grp(p);
  add(g, box(1.9, .62, 4.3, .22), '#f6c21a', 0, .62, 0);
  add(g, box(1.7, .55, 2.3, .2), clay('#f6c21a'), 0, 1.12, -.15);
  add(g, box(1.74, .38, 2.1, .14), clay('#25324a', { r: .2 }), 0, 1.15, -.15, { cast: false });
  add(g, box(.7, .2, .3, .06), clay('#fff', { e: night ? 1 : .2 }), 0, 1.5, -.15);
  add(g, box(1.92, .08, 4.32, .03), '#222', 0, .52, 0, { cast: false });
  [[-.85, 1.35], [.85, 1.35], [-.85, -1.35], [.85, -1.35]].forEach(([x, z]) => add(g, cyl(.34, .34, .26), '#1a1a1a', x, .34, z, { rz: Math.PI / 2 }));
  [-.6, .6].forEach(x => { add(g, sph(.12), clay('#fff7d6', { e: night ? 3 : .3 }), x, .7, 2.15, { cast: false }); add(g, sph(.1), clay('#ff2a1a', { e: night ? 2.5 : .4 }), x, .7, -2.15, { cast: false }) });
  return g;
}
export function bus(p, night) {
  const g = grp(p);
  add(g, box(2.5, 2.6, 12, .35), '#eef1f4', 0, 1.75, 0);
  add(g, box(2.54, .5, 12.02, .1), '#1f5fb5', 0, 1.1, 0);
  add(g, box(2.56, .9, 11, .1), clay(night ? '#ffe2a8' : '#2b3a52', { e: night ? .8 : 0 }), 0, 2.25, 0, { cast: false });
  [[-1.1, 4], [1.1, 4], [-1.1, -4], [1.1, -4]].forEach(([x, z]) => add(g, cyl(.5, .5, .4), '#1a1a1a', x, .5, z, { rz: Math.PI / 2 }));
  return g;
}
export function lamp(p, x, z, side, night, holiday) {
  const g = grp(p, x, 0, z);
  add(g, cyl(.09, .12, 7), '#2b2f33', 0, 3.5, 0);
  add(g, cyl(.06, .06, 2.2), '#2b2f33', side * -1, 7, 0, { rz: Math.PI / 2 });
  add(g, box(.7, .2, .35, .08), clay('#fff2c8', { e: night ? 4 : 0 }), side * -2.1, 6.9, 0, { cast: false });
  if (holiday) add(g, tor(.35, .1), clay('#1f6b3a'), 0, 4.6, side * .02, { ry: Math.PI / 2 }), add(g, sph(.1), clay('#e0282e', { e: night ? 1 : 0 }), 0, 4.25, .02);
  if (night) { const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft(), color: '#ffcf80', transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending })); gl.position.set(side * -2.1, 6.8, 0); gl.scale.setScalar(3.2); g.add(gl) }
  return g;
}
export function parkLamp(p, x, z, night) {
  const g = grp(p, x, 0, z);
  add(g, cyl(.07, .12, 3.6), '#1f2326', 0, 1.8, 0);
  add(g, sph(.28), clay('#fff3d1', { e: night ? 3 : .1 }), 0, 3.85, 0, { cast: false });
  add(g, cone(.18, .25), '#1f2326', 0, 4.18, 0);
  return g;
}
export function tree(p, x, z, r, holiday, night, snow) {
  const g = grp(p, x, 0, z), bark = clay('#4a3a2c');
  add(g, cyl(.13, .2, 4.2, 8), bark, 0, 2.1, 0);
  const bl = [];
  for (let i = 0; i < 6; i++) {
    const a = r() * 6.28, h = 2.6 + r() * 1.8, l = 1.2 + r() * 1.3;
    const b = add(g, cyl(.04, .08, l, 6), bark, Math.cos(a) * l * .35, h + l * .35, Math.sin(a) * l * .35, { rz: Math.cos(a) * .7, rx: -Math.sin(a) * .7 });
    bl.push([Math.cos(a) * l * .7, h + l * .7, Math.sin(a) * l * .7]);
  }
  if (snow) add(g, sph(.5, 10, 8), '#f4f7fb', 0, 4.1, 0, { s: [1.4, .35, 1.4] });
  if (holiday) {
    const n = 26, geo = sph(.06, 6, 5), m = clay(night ? '#ffe28a' : '#f1e3b0', { e: night ? 4 : .4, flat: 1 });
    const im = new THREE.InstancedMesh(geo, m, n), m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const b = bl[i % bl.length], k = r(); m4.makeTranslation(b[0] * k + (r() - .5) * .6, 2 + (b[1] - 2) * k + r() * .4, b[2] * k + (r() - .5) * .6); im.setMatrixAt(i, m4) }
    g.add(im);
  }
  add(g, box(1.3, .1, 1.3, .03), '#3b2f24', 0, .2, 0, { cast: false });
  return g;
}
function hydrant(p, x, z) { const g = grp(p, x, .18, z); add(g, cyl(.14, .16, .6), '#c9302c', 0, .3, 0); add(g, sph(.15), '#c9302c', 0, .62, 0); add(g, cyl(.06, .06, .42), '#c9302c', 0, .38, 0, { rz: Math.PI / 2 }); return g }
function bin(p, x, z) { const g = grp(p, x, .18, z); add(g, cyl(.3, .26, .9, 12), '#2e5a3a', 0, .45, 0); add(g, cyl(.31, .31, .08, 12), '#1d3a26', 0, .92, 0); return g }
function cart(p, x, z, night, label) {
  const g = grp(p, x, .18, z);
  add(g, box(2, 1.1, 1, .08), '#d9dde2', 0, .9, 0);
  sign(g, label || 'HOT DOGS · PRETZELS', 1.9, .4, { bg: '#c22', fg: '#fff' }, 0, 1.2, .51);
  add(g, cyl(.03, .03, 1.6), '#888', 0, 2.1, 0);
  add(g, cone(1.5, .6, 12), clay('#f6c21a'), 0, 3.05, 0);
  add(g, cyl(.25, .25, .1), '#222', -.7, .25, .5, { rx: Math.PI / 2 }); add(g, cyl(.25, .25, .1), '#222', .7, .25, .5, { rx: Math.PI / 2 });
  return g;
}
export function bullet(p, line, col, tc, x, y, z, r = .32, ry = 0) {
  const m = sign(p, line, r * 2, r * 2, { bg: 'rgba(0,0,0,0)', fg: tc || '#fff', w: 256, h: 256, font: 'Helvetica,Arial,sans-serif' }, x, y, z + .01, ry);
  const t = signTex('●' + line, { w: 256, h: 256, bg: 'rgba(0,0,0,0)' }); // keep cache warm
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = col || '#888'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.fillStyle = tc || '#fff'; g.font = '800 170px Helvetica,Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(line || 'M', 128, 138);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  m.material = new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: .5, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .25 });
  return m;
}
/* sidewalk stairs down to the subway: green globes, railings, the station name and the line bullets */
export function entrance(p, x, z, station, lines, night) {
  const g = grp(p, x, .18, z), rail = clay('#2c5b3d', { m: .3, r: .4 });
  add(g, box(2.2, .3, 4.2, .05), '#1b1b1b', 0, -.1, 0, { cast: false });
  for (let i = 0; i < 6; i++) add(g, box(2.1, .25, .5, .03), '#8b8f94', 0, -.25 - i * .32, 1.6 - i * .55);
  [-1.15, 1.15].forEach(s => { add(g, box(.08, .9, 4.2, .03), rail, s, .45, 0); add(g, box(.12, .08, 4.3, .03), rail, s, .92, 0) });
  add(g, box(2.4, .9, .08, .03), rail, 0, .45, -2.1);
  [-1.15, 1.15].forEach(s => { add(g, cyl(.05, .07, 2.3), rail, s, 1.15, 2.2); add(g, sph(.22), clay('#3cd17a', { e: night ? 3 : .6, r: .3 }), s, 2.45, 2.2, { cast: false }) });
  sign(g, (station || 'Subway').toUpperCase(), 2.8, .45, { bg: '#111', fg: '#fff', font: 'Helvetica,Arial,sans-serif' }, 0, 1.55, -2.16, Math.PI);
  const b = grp(g, 0, 2.05, -2.16); (lines || []).slice(0, 4).forEach((l, i, A) => bullet(b, l.line, l.col, l.tc, (i - (A.length - 1) / 2) * .62, 0, 0, .26, Math.PI));
  return g;
}

/* ---------- buildings ---------- */
const STY = {
  midtown: { h: [28, 95], w: [8, 15], cols: ['#c9b8a0', '#a7b2bf', '#8b97a6', '#d8cdbb', '#6f7d8f', '#b3a48d'], shop: .8, wt: 0, fe: 0 },
  times: { h: [30, 80], w: [9, 14], cols: ['#3a3f4a', '#4a4f5c', '#2e3440'], shop: 1, wt: 0, fe: 0, boards: 1 },
  downtown: { h: [22, 70], w: [8, 13], cols: ['#bda98d', '#8d8577', '#cfc2ad', '#9aa4ae', '#7b6a5a'], shop: .6, wt: .2, fe: .1 },
  tenement: { h: [13, 22], w: [6, 9], cols: ['#9c4a35', '#b25a3c', '#7d3f2f', '#c98d6a', '#8a8f8a', '#d1b38e', '#a35a4a'], shop: .9, wt: .4, fe: .8 },
  brownstone: { h: [11, 15], w: [6, 7.5], cols: ['#6b4434', '#7a4b38', '#5d3a2d', '#8c5a44', '#a0705a', '#c2a080'], shop: .15, wt: .25, fe: .1, stoop: 1 },
  harlem: { h: [12, 22], w: [6, 10], cols: ['#6b4434', '#8c5a44', '#9c4a35', '#c2a080', '#7d3f2f'], shop: .6, wt: .35, fe: .5, stoop: .4 },
  brooklyn: { h: [12, 26], w: [10, 18], cols: ['#8e3b2b', '#a04a35', '#7a3426', '#b86a4a'], shop: .5, wt: .5, fe: .2, cobble: 1 },
  queens: { h: [6, 11], w: [6, 9], cols: ['#d1b38e', '#b9b2a6', '#c98d6a', '#e1d5c0', '#9c4a35'], shop: 1, wt: .1, fe: .3, el: 1 },
  bronx: { h: [10, 20], w: [6, 9], cols: ['#9c4a35', '#b25a3c', '#c98d6a', '#d1b38e', '#8c5a44'], shop: 1, wt: .3, fe: .7, bunting: 1 },
};
const SHOPS = {
  any: ['PIZZA', 'DELI & GROCERY', 'BAGELS', 'COFFEE', 'LAUNDROMAT', 'PHARMACY', 'NAIL SPA', 'HARDWARE', 'FLOWERS', 'DINER', 'CHEESE', 'BOOKS', 'BODEGA', '99¢ STORE', 'DUMPLINGS', 'FALAFEL'],
  queens: ['MOMO', 'DOSA HUT', 'BAKERY', 'DUMPLING HOUSE', 'SWEETS', 'TEA', 'NOODLES', 'SARIS', 'JEWELERS', 'TRAVEL', 'MOBILE'],
  bronx: ['SALUMERIA', 'PASTICCERIA', 'PIZZERIA', 'BAKERY', 'CAFFÈ', 'CIGARS', 'MEAT MARKET', 'PASTA'],
  times: ['THEATRE', 'SOUVENIRS', 'M&Ms', 'DISNEY', 'TKTS'],
};
const SHOPBG = ['#b71c1c', '#1b5e20', '#0d47a1', '#e65100', '#4a148c', '#263238', '#f9a825', '#006064', '#3e2723'];

function building(p, side, z0, w, h, s, r, night, holiday, depth = 12) {
  const g = grp(p, side * (BX + depth / 2), 0, z0 - w / 2), col = r.pick(s.cols);
  const face = -side; // the street face points toward -side in local x
  const fx = face * depth / 2;
  const setback = h > 45 && r() < .6;
  const h1 = setback ? h * .55 : h;
  add(g, box(depth, h1, w - .15, .25), clay(col), 0, h1 / 2, 0);
  if (setback) { add(g, box(depth * .8, h - h1, w * .7, .25), clay(col), side * depth * .1, h1 + (h - h1) / 2, 0); if (r() < .5) add(g, box(depth * .5, h * .12, w * .4, .2), clay(col), side * depth * .2, h + h * .06, 0) }
  // cornice
  if (h < 30) add(g, box(depth + .5, .5, w + .1, .12), clay(s.cols === STY.brownstone.cols ? '#3b2a20' : '#d8d2c4'), face * .25, h1 + .1, 0);
  // windows on the street face
  const wins = [], fl = h1 > 40 ? 3.4 : 3.1, ww = h1 > 40 ? 1.1 : .95, cols = Math.max(2, Math.floor((w - 1.4) / (h1 > 40 ? 1.7 : 2.1)));
  for (let y = 5; y < h1 - 1.2; y += fl) for (let c = 0; c < cols; c++) wins.push({ x: fx + face * .02, y, z: (c - (cols - 1) / 2) * (w - 1.6) / Math.max(1, cols - 1), ry: Math.PI / 2, w: ww, h: 1.7 });
  windowGrid(g, wins, night, r);
  // shop at street level
  const shop = r() < s.shop;
  if (s.stoop && r() < s.stoop) {
    for (let i = 0; i < 6; i++) add(g, box(1.8 - 0, .3, 1.4, .04), clay(col), fx + face * (.4 + i * .33), .15 + (5 - i) * .3, w * .2, { s: [1, 1, 1] });
    add(g, box(.12, 1.9, 1.3, .04), clay('#2a1b12'), fx + face * .06, 2.9, w * .2);
    add(g, box(.2, 2.6, 1.6, .05), clay('#3b2a20'), fx + face * .03, 3, w * .2);
    if (holiday) add(g, tor(.38, .1), clay('#1f6b3a'), fx + face * .2, 3.2, w * .2, { ry: Math.PI / 2 });
  } else if (shop) {
    const lab = r.pick(s.name === 'queens' ? SHOPS.queens : s.name === 'bronx' ? SHOPS.bronx : s.name === 'times' ? SHOPS.times : SHOPS.any), bg = r.pick(SHOPBG);
    add(g, box(.12, 2.6, w - 1.2, .04), clay(night ? '#ffd89a' : '#2a3442', { e: night ? .9 : 0, r: .2 }), fx + face * .05, 1.6, 0, { cast: false });
    sign(g, lab, Math.min(w - 1.2, 6), .85, { bg, fg: '#fff', lit: night ? .9 : .15 }, fx + face * .12, 3.45, 0, face > 0 ? Math.PI / 2 : -Math.PI / 2);
    const aw = add(g, box(1.4, .12, w - 1, .05), clay(bg), fx + face * .75, 3.0, 0, { rz: face * -.35 });
    if (holiday && r() < .5) for (let i = 0; i < 8; i++) add(g, sph(.06, 6, 5), clay(['#ff4040', '#40ff70', '#ffd040', '#40a0ff'][i % 4], { e: night ? 3 : .3, flat: 1 }), fx + face * 1.35, 2.75, (i - 3.5) * (w - 1.5) / 8, { cast: false });
  }
  // fire escape
  if (r() < s.fe && h1 < 30) {
    const fe = clay('#1e1e1e', { m: .4, r: .5 });
    for (let y = 5.6; y < h1 - 2; y += 3.1) { add(g, box(1.1, .08, 3.2, .02), fe, fx + face * .55, y, -w * .15); add(g, box(.05, .9, 3.2, .02), fe, fx + face * 1.08, y + .45, -w * .15); add(g, box(.05, 3.2, .3, .02), fe, fx + face * .6, y + 1.55, -w * .15 + .8, { rx: .55 }) }
  }
  // water tower
  if (r() < s.wt && h < 30) {
    const t = grp(g, side * 1.5, h1, (r() - .5) * w * .4), wood = clay('#6b4f36');
    [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]].forEach(([x, z]) => add(t, cyl(.06, .06, 2.4, 6), '#222', x, 1.2, z));
    add(t, cyl(1.15, 1.15, 2.4, 14), wood, 0, 3.4, 0); add(t, cone(1.3, 1.1, 14), wood, 0, 5.15, 0);
  }
  // Italian bunting (Arthur Avenue)
  if (s.bunting && r() < .5) for (let i = 0; i < 9; i++) add(g, cone(.18, .32, 3), clay(['#1b8f3a', '#f2f2f2', '#d42a2a'][i % 3]), fx + face * 2, 5.2, (i - 4) * .8, { rx: Math.PI });
  // billboards for Times Square
  if (s.boards) {
    const n = 1 + (r() * 3 | 0);
    for (let i = 0; i < n; i++) {
      const bw = Math.min(w - 1, 6 + r() * 5), bh = 3 + r() * 5, y = 6 + i * 8 + r() * 3;
      const c = document.createElement('canvas'); c.width = 256; c.height = 160; const x = c.getContext('2d');
      const gr = x.createLinearGradient(0, 0, 256, 160); const hu = r() * 360; gr.addColorStop(0, `hsl(${hu},90%,55%)`); gr.addColorStop(1, `hsl(${(hu + 60) % 360},90%,45%)`);
      x.fillStyle = gr; x.fillRect(0, 0, 256, 160); x.fillStyle = '#fff'; x.font = '900 44px Helvetica,Arial'; x.textAlign = 'center';
      x.fillText(r.pick(['BROADWAY', 'NEW YORK', 'SALE', 'HELLO NYC', 'TONIGHT', 'LIVE', 'CLAY', 'SNEAKERS', 'NEWS', 'POP!']), 128, 92);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(bw, bh), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
      m.position.set(fx + face * .2, y, (r() - .5) * (w - bw)); m.rotation.y = face > 0 ? Math.PI / 2 : -Math.PI / 2; g.add(m);
    }
  }
  return g;
}

/* far skyline: a band of tall blocks, with the Empire State Building and friends when they'd be in view */
export function skyline(p, cx, cz, span, r, night, icons = []) {
  const g = grp(p, cx, 0, cz);
  const wins = [];
  for (let i = 0; i < 26; i++) {
    const x = (r() - .5) * span, h = 25 + r() * r() * 160, w = 8 + r() * 14, d = 8 + r() * 10, z = (r() - .5) * 40;
    add(g, box(w, h, d, .4), clay(night ? '#26304a' : r.pick(['#9aa6b8', '#b8b0a2', '#8792a3', '#c9c3b8'])), x, h / 2, z, { cast: false });
    for (let y = 4; y < h; y += 5) for (let c = -1; c <= 1; c++) if (r() < (night ? .4 : .7)) wins.push({ x: x + c * w * .28, y, z: z + d / 2 + .05, w: 1.4, h: 1.6 });
  }
  windowGrid(g, wins, night ? 1 : 0, r);
  icons.forEach(([k, x, z, s]) => { const f = ICON[k]; if (f) { const q = f(g, night); q.position.set(x, 0, z); q.scale.setScalar(s || 1) } });
  return g;
}

/* ---------- landmark models ---------- */
export const ICON = {
  esb(p, night, holiday = true) {
    const g = grp(p), st = clay('#cfc6b4'), lit = clay(holiday ? '#e8303a' : '#f3d27a', { e: night ? 2.2 : 0 }), lit2 = clay(holiday ? '#2bbf5a' : '#f3d27a', { e: night ? 2.2 : 0 });
    add(g, box(40, 30, 28, .6), st, 0, 15, 0); add(g, box(30, 120, 20, .6), st, 0, 75, 0);
    add(g, box(22, 30, 15, .5), st, 0, 150, 0); add(g, box(15, 18, 11, .4), st, 0, 174, 0);
    add(g, box(10, 12, 8, .3), lit, 0, 189, 0, { cast: false }); add(g, box(7.5, 10, 6, .3), lit2, 0, 200, 0, { cast: false });
    add(g, box(5, 8, 4, .2), lit, 0, 209, 0, { cast: false }); add(g, cyl(1.4, 2, 16, 10), clay('#e8e8e8', { e: night ? 1.5 : 0 }), 0, 221, 0); add(g, cyl(.3, .6, 20, 6), '#bbb', 0, 238, 0);
    const wins = []; for (let y = 34; y < 134; y += 3.2) for (let c = -5; c <= 5; c++) { wins.push({ x: c * 2.6, y, z: 10.1, ry: 0, w: .9, h: 1.8 }); wins.push({ x: 15.1, y, z: c * 1.7, ry: Math.PI / 2, w: .9, h: 1.8 }) }
    windowGrid(g, wins, night, rng(5));
    return g;
  },
  tree(p, night) { // Rockefeller Center tree
    const g = grp(p), green = clay('#1d5a33');
    add(g, cyl(.8, 1.2, 4), '#4a3a2c', 0, 2, 0);
    for (let i = 0; i < 6; i++) add(g, cone(9 - i * 1.35, 7, 18), green, 0, 6 + i * 4.3, 0);
    const n = 420, im = new THREE.InstancedMesh(sph(.2, 6, 5), clay('#ffd27a', { e: night ? 2.2 : .9, flat: 1 }), n), m4 = new THREE.Matrix4(), cl = new THREE.Color(), r = rng(3);
    for (let i = 0; i < n; i++) { const y = 4 + r() * 28, rad = (1 - (y - 3) / 34) * 9.2 + .2, a = r() * 6.28; m4.makeTranslation(Math.cos(a) * rad, y, Math.sin(a) * rad); im.setMatrixAt(i, m4); im.setColorAt(i, cl.set(r.pick(['#ffd27a', '#ff5a5a', '#6ad1ff', '#7aff9a', '#ffb0f0']))) }
    g.add(im);
    // the star
    const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? 1.1 : 2.6; i ? star.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : star.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) }
    const sm = new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: .5, bevelEnabled: true, bevelSize: .15, bevelThickness: .15 }), clay('#ffe6a0', { e: 3, m: .4 })); sm.position.set(0, 36, 0); g.add(sm);
    return g;
  },
  rink(p, night, r = rng(9), skaters = []) {
    const g = grp(p);
    add(g, box(26, .3, 16, .4), clay('#dbe9f3', { r: .15 }), 0, .1, 0, { cast: false });
    add(g, box(26.6, .6, .3, .1), '#e8e8e8', 0, .4, 8.1); add(g, box(26.6, .6, .3, .1), '#e8e8e8', 0, .4, -8.1);
    add(g, box(.3, .6, 16.4, .1), '#e8e8e8', 13.1, .4, 0); add(g, box(.3, .6, 16.4, .1), '#e8e8e8', -13.1, .4, 0);
    return g;
  },
  bridgeTower(p) { // Brooklyn Bridge: stone tower with two gothic arches and the cables
    const g = grp(p), st = clay('#b59f82');
    add(g, box(12, 40, 6, .4), st, 0, 20, 0);
    [-3, 3].forEach(x => { add(g, box(3.2, 14, 6.4, 1), clay('#2c3442'), x, 24, 0, { cast: false }); add(g, cyl(1.6, 1.6, 6.4, 16, 1), clay('#2c3442'), x, 31, 0, { rx: Math.PI / 2 }) });
    add(g, box(13, 1.2, 7, .2), clay('#a08c70'), 0, 40.5, 0);
    const cab = clay('#d6d0c4');
    [-4, -1.3, 1.3, 4].forEach(x => { const c = add(g, cyl(.12, .12, 60, 5), cab, x, 18, 28, { rx: -1.05 }); });
    for (let i = 1; i < 12; i++) [-4, 4].forEach(x => add(g, cyl(.04, .04, 40 - i * 3.2, 4), cab, x, 20 - i * 1.6, 6 + i * 2.4));
    add(g, box(6, .4, 60, .1), clay('#8a6a4a'), 0, 8, 30); // wooden promenade
    return g;
  },
  liberty(p) {
    const g = grp(p), cu = clay('#6fb3a0'), st = clay('#b8a48a');
    add(g, box(10, 12, 10, .3), st, 0, 6, 0); add(g, box(7, 8, 7, .3), st, 0, 16, 0);
    add(g, cone(2.4, 14, 10), cu, 0, 27, 0); add(g, sph(1.4), cu, 0, 35, 0);
    for (let i = 0; i < 7; i++) add(g, cone(.25, 1.4, 4), cu, Math.cos(i / 7 * 3.14) * 1.4, 36.3, Math.sin(i / 7 * 3.14) * .3, { rz: (i / 6 - .5) * 1.5 });
    add(g, cyl(.35, .35, 7), cu, 1.8, 36, 0, { rz: -.25 }); add(g, cone(.7, 1.2, 8), clay('#ffc04a', { e: 2 }), 2.7, 40.3, 0, { rx: Math.PI });
    add(g, sph(.6), clay('#ffd27a', { e: 3 }), 2.7, 41.2, 0);
    add(g, box(1.6, 2, .6, .2), cu, -1.4, 27, .8);
    return g;
  },
  flatiron(p, night) {
    const g = grp(p), sh = new THREE.Shape(); sh.moveTo(0, 14); sh.lineTo(9, -14); sh.lineTo(-9, -14); sh.lineTo(-1.2, 13.5); sh.quadraticCurveTo(0, 15, 1.2, 13.5); sh.lineTo(0, 14);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 87, bevelEnabled: true, bevelSize: .4, bevelThickness: .4 }), clay('#d9cdb4')); m.rotation.x = -Math.PI / 2; m.castShadow = true; g.add(m);
    const wins = []; for (let y = 4; y < 84; y += 3.3) for (let k = 0; k < 7; k++) { const t = k / 7; wins.push({ x: -9 * (1 - t) + .4 - .6, y, z: 14 - 28 * (1 - t) * 0 - 28 * (1 - t) + 14 * 0, ry: -1.26, w: .8, h: 1.7 }) }
    windowGrid(g, wins, night, rng(2));
    return g;
  },
  unisphere(p) {
    const g = grp(p), st = clay('#b9c0c8', { m: .6, r: .35 });
    add(g, cyl(14, 14, .6, 40), clay('#4f7d9a', { r: .15 }), 0, .3, 0, { cast: false });
    add(g, cyl(.8, 1.6, 10, 8), st, 0, 5, 0);
    for (let i = 0; i < 8; i++) add(g, tor(9, .14, Math.PI * 2), st, 0, 18, 0, { ry: i / 8 * Math.PI });
    for (let i = -3; i <= 3; i++) add(g, tor(Math.sqrt(81 - (i * 2.4) ** 2), .12), st, 0, 18 + i * 2.4, 0, { rx: Math.PI / 2 });
    const land = clay('#9aa3ad', { m: .5 }); [[0, .4, 1, 3], [1.4, -.3, 2.4, 2], [-1.2, .2, 2.6, 2.2], [2.6, .6, 1.4, 1.5]].forEach(([a, b, w, h]) => { const q = add(g, box(w * 1.5, h * 1.5, .4, .2), land, 0, 18, 0); q.position.set(Math.cos(a) * 8.9 * Math.cos(b), 18 + Math.sin(b) * 8.9, Math.sin(a) * 8.9 * Math.cos(b)); q.lookAt(0, 18, 0) });
    [[0, 0, 1], [1.2, .6, 1], [-1, -.5, 1]].forEach(([a, b, s], i) => add(g, tor(10.2 + i * .6, .1), clay('#d8dde2', { m: .6 }), 0, 18, 0, { rx: 1.2 + a * .4, ry: b }));
    return g;
  },
  arch(p) { // Washington Square Arch
    const g = grp(p), st = clay('#ece6da');
    [-5.2, 5.2].forEach(x => add(g, box(4.4, 14, 4.5, .2), st, x, 7, 0));
    add(g, box(14.8, 7, 4.5, .2), st, 0, 17.5, 0); add(g, box(15.4, 1, 5, .2), st, 0, 21.4, 0);
    const a = add(g, cyl(3, 3, 4.52, 24, 1, false, -Math.PI / 2, Math.PI), st, 0, 14, 0, { rx: Math.PI / 2, rz: Math.PI / 2 });
    add(g, cyl(6, 6, .6, 30), clay('#9fb6c6', { r: .2 }), 0, .3, -16); add(g, cyl(.5, .5, 2, 8), clay('#dfe8ef', { op: .7 }), 0, 1.3, -16);
    return g;
  },
  bull(p) {
    const g = grp(p), br = clay('#6b4b2e', { m: .7, r: .35 });
    add(g, box(5, .4, 2.2, .1), '#555', 0, .2, 0);
    add(g, cap(.9, 2.6), br, 0, 1.9, 0, { rz: Math.PI / 2 + .25 }); add(g, sph(.75), br, 1.9, 1.4, 0); add(g, sph(.95), br, -.9, 2.2, 0);
    [[1.2, .45], [1.2, -.45], [-1.2, .45], [-1.2, -.45]].forEach(([x, z]) => add(g, cap(.17, .7), br, x, .85, z));
    [-1, 1].forEach(s => add(g, cone(.12, .8, 8), clay('#a08060', { m: .7 }), 2.1, 2, s * .55, { rx: s * 1.3, rz: -.5 }));
    add(g, cyl(.04, .04, 1.5, 5), br, -2.2, 2.2, 0, { rz: -.7 });
    const girl = grp(g, 5, 0, 0); add(girl, cap(.2, .5), br, 0, 1, 0); add(girl, sph(.18), br, 0, 1.6, 0); add(girl, cone(.34, .7, 10), br, 0, .9, 0); girl.rotation.y = Math.PI / 2;
    return g;
  },
  pools(p) { // 9/11 Memorial: a square pool with water falling into the centre void
    const g = grp(p), d = clay('#2a2d31');
    add(g, box(22, 1.2, 22, .1), d, 0, .6, 0);
    add(g, box(20, .2, 20, .05), clay('#b8d6e8', { r: .1, e: .2 }), 0, .1, 0, { cast: false });
    add(g, box(6, .3, 6, .05), '#101214', 0, .2, 0, { cast: false });
    for (let i = 0; i < 4; i++) { const w = add(g, box(19.6, 1, .2, .02), clay('#e6f2fa', { op: .65, e: .4 }), 0, .2, 0, { cast: false }); w.rotation.y = i * Math.PI / 2; w.translateZ(9.6) }
    [1, -1].forEach(s => add(g, box(22.4, .08, .8, .02), '#1a1a1a', 0, 1.22, s * 10.8));
    return g;
  },
  oculus(p) {
    const g = grp(p), wh = clay('#f4f4f2', { r: .4 });
    add(g, cap(5, 22), wh, 0, 5, 0, { rz: Math.PI / 2, s: [1, 1, .6] });
    for (let i = 0; i < 16; i++) { const z = (i - 7.5) * 1.8; [-1, 1].forEach(s => add(g, cyl(.22, .4, 18 - Math.abs(i - 7.5) * .6, 6), wh, 0, 12, z, { rx: s * (.9 - Math.abs(i - 7.5) * .02), ry: Math.PI / 2 })) }
    return g;
  },
  carousel(p, night) {
    const g = grp(p);
    add(g, box(16, 7, 16, .1), clay('#dff1ff', { op: .25, r: .05 }), 0, 3.5, 0, { cast: false });
    const c = grp(g, 0, 0, 0); c.name = 'spin';
    add(c, cyl(5.5, 5.5, .5, 28), clay('#d6b25a'), 0, .5, 0);
    add(c, cone(6.4, 2, 28), clay('#c03a3a'), 0, 5.6, 0); add(c, cyl(6.3, 6.3, .7, 28), clay('#f2e6c8', { e: night ? .6 : 0 }), 0, 4.5, 0);
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, x = Math.cos(a) * 4.4, z = Math.sin(a) * 4.4; add(c, cyl(.07, .07, 4, 6), '#d8c070', x, 2.6, z); const h = grp(c, x, 1.7 + (i % 2) * .4, z); h.rotation.y = -a; add(h, cap(.32, .9), clay(['#f4f1ea', '#e8c9a0', '#cfd7e0'][i % 3]), 0, 0, 0, { rz: Math.PI / 2 }); add(h, cap(.16, .5), clay(['#f4f1ea', '#e8c9a0', '#cfd7e0'][i % 3]), .65, .35, 0, { rz: .6 }) }
    add(c, cyl(1.2, 1.2, 4, 16), clay('#a04040'), 0, 2.5, 0);
    return g;
  },
  lighthouse(p) {
    const g = grp(p), red = clay('#c8352c');
    add(g, cyl(1.2, 1.8, 12, 18), red, 0, 6, 0); add(g, cyl(1.5, 1.5, .4, 18), '#222', 0, 12.2, 0);
    add(g, cyl(1, 1, 1.6, 12), clay('#fff6c8', { e: 1.5, op: .9 }), 0, 13.2, 0); add(g, cone(1.3, 1.2, 12), red, 0, 14.6, 0);
    // the great grey bridge above it
    const gw = clay('#7d8790'); add(g, box(3, 70, 3, .2), gw, -14, 35, -20); add(g, box(3, 70, 3, .2), gw, -14, 35, -8); add(g, box(4, 6, 120, .2), gw, -14, 24, 30);
    for (let i = 0; i < 8; i++) add(g, box(3, .4, .4, .05), gw, -14, 10 + i * 8, -14);
    return g;
  },
  cathedral(p, night) {
    const g = grp(p), st = clay('#e3ddd0');
    add(g, box(24, 22, 30, .4), st, 0, 11, -10);
    [-8, 8].forEach(x => { add(g, box(7, 46, 7, .3), st, x, 23, 4); add(g, cone(4.6, 26, 4), st, x, 59, 4, { ry: Math.PI / 4 }) });
    const rose = add(g, cyl(3.4, 3.4, .4, 24), clay('#6a3fa0', { e: night ? 1.2 : .2 }), 0, 20, 5.3, { rx: Math.PI / 2, cast: false });
    add(g, box(5, 9, .5, .3), clay('#7a5a3a'), 0, 4.5, 5.2);
    return g;
  },
  marquee(p, name, night, o = {}) { // theatre front with a bulb-lit marquee
    const g = grp(p), wall = clay(o.wall || '#7a3a2a');
    add(g, box(22, 18, 10, .3), wall, 0, 9, -5);
    add(g, box(14, 3, 3, .2), clay('#1a1a1a'), 0, 5.5, 1.5);
    sign(g, name.toUpperCase(), 13, 2.2, { bg: '#111', fg: '#fff3c4', glow: '#ffcc66', lit: night ? 1.4 : .5 }, 0, 5.5, 3.02);
    const n = 46, im = new THREE.InstancedMesh(sph(.12, 6, 5), clay('#ffe9a8', { e: night ? 5 : 2, flat: 1 }), n), m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const t = i / n, x = t < .5 ? -7 + t * 28 : 7 - (t - .5) * 28; m4.makeTranslation(x, t < .5 ? 7.1 : 3.9, 3.1); im.setMatrixAt(i, m4) } g.add(im); im.name = 'bulbs';
    if (o.vertical) { add(g, box(2.4, 12, .6, .2), clay('#111'), 7, 12, 1.2); sign(g, o.vertical, 2, 11, { bg: '#111', fg: '#ff4b4b', glow: '#ff2020', lit: night ? 2 : .6, w: 256, h: 1024, font: 'Helvetica', weight: 900 }, 7, 12, 1.52) }
    add(g, box(10, 3.2, .3, .1), clay(night ? '#ffd89a' : '#2a3442', { e: night ? 1 : 0 }), 0, 1.7, .1, { cast: false });
    return g;
  },
  museum(p, name, night, o = {}) { // classical front: steps, columns, banners
    const g = grp(p), st = clay(o.stone || '#e7e0d0');
    add(g, box(40, 20, 16, .4), st, 0, 10, -9);
    for (let i = 0; i < 6; i++) add(g, box(30 - i * .6, .5, 3.5 - i * .2, .05), st, 0, .25 + i * .5, 2.5 - i * .5);
    for (let i = 0; i < 8; i++) add(g, cyl(.7, .8, 13, 14), st, -10.5 + i * 3, 9.5, -.2);
    add(g, box(28, 2, 3, .2), st, 0, 17, -.2);
    const ped = new THREE.Shape(); ped.moveTo(-14.5, 0); ped.lineTo(14.5, 0); ped.lineTo(0, 4.5); ped.lineTo(-14.5, 0);
    const pm = new THREE.Mesh(new THREE.ExtrudeGeometry(ped, { depth: 3, bevelEnabled: false }), st); pm.position.set(0, 18, -1.7); pm.castShadow = true; g.add(pm);
    const bn = o.banner || ['#b0273a', '#1f4c8f', '#d9a520'];
    [-9, -3, 3, 9].forEach((x, i) => sign(g, name.toUpperCase().replace(/^THE /, ''), 1.6, 6, { bg: bn[i % bn.length], fg: '#fff', w: 256, h: 960, fs: 70 }, x + 1.5, 10, .75));
    add(g, box(5, 6, .3, .2), clay(night ? '#ffd89a' : '#2c2c2c', { e: night ? .8 : 0 }), 0, 6, -1.6);
    return g;
  },
  lions(p, night) { // New York Public Library: two lions with wreaths
    const g = ICON.museum(p, 'The New York Public Library', night, { stone: '#e9e3d6', banner: ['#2b2b2b', '#8a1c1c'] });
    const st = clay('#ddd6c6');
    [-9, 9].forEach(x => { const l = grp(g, x, 0, 6); add(l, box(3, 2.4, 6, .2), st, 0, 1.2, 0); add(l, cap(.8, 2.6), st, 0, 3.3, -.3, { rx: Math.PI / 2 }); add(l, sph(1), st, 0, 3.9, 1.6); add(l, sph(1.25), clay('#cfc6b2'), 0, 3.9, 1.3); add(l, tor(.7, .22), clay('#1f6b3a'), 0, 3.5, 2.3) });
    return g;
  },
  concourse(p, night) { // Grand Central: the main concourse with the clock and the starry ceiling
    const g = grp(p), wall = clay('#d9c8a4');
    add(g, box(36, .2, 60, .1), clay('#cbb994'), 0, 0, 0, { cast: false });
    [-18, 18].forEach(x => add(g, box(1, 34, 60, .2), wall, x, 17, 0));
    add(g, box(36, 34, 1, .2), wall, 0, 17, -30);
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#4c8f8a'; x.fillRect(0, 0, 512, 512); x.fillStyle = '#f6e3a1'; const r = rng(4); for (let i = 0; i < 160; i++) { x.beginPath(); x.arc(r() * 512, r() * 512, r() * 2.6 + .6, 0, 7); x.fill() } x.strokeStyle = '#f6e3a188'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 300); x.bezierCurveTo(150, 200, 360, 240, 512, 140); x.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const ceil = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 60, 24, 1, true, -Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ map: t, side: THREE.BackSide, roughness: .8, emissive: 0x335555, emissiveIntensity: .25 }));
    ceil.rotation.z = Math.PI / 2; ceil.rotation.y = Math.PI / 2; ceil.position.y = 34; ceil.scale.set(1, 1, .5); g.add(ceil);
    [-12, 0, 12].forEach(z => add(g, box(.4, 18, 9, .2), clay('#cfe4f2', { e: .8, op: .8 }), 17.4, 18, z, { cast: false }));
    const booth = grp(g, 0, 0, -8); add(booth, cyl(3, 3, 2.6, 20), clay('#b59a5a', { m: .5 }), 0, 1.3, 0); add(booth, cyl(.2, .2, 2, 8), clay('#c8a24a', { m: .7, r: .3 }), 0, 3.6, 0);
    [0, 1, 2, 3].forEach(i => { const f = add(booth, cyl(.7, .7, .15, 20), clay('#f5ecd2', { e: .4 }), 0, 4.9, 0, { rx: Math.PI / 2 }); f.rotation.set(Math.PI / 2, 0, i * Math.PI / 2, 'YXZ'); f.translateY(.35) });
    add(booth, sph(.55), clay('#c8a24a', { m: .7, r: .3 }), 0, 4.9, 0);
    return g;
  },
  dino(p) { // a long-necked dinosaur skeleton for the Natural History museum
    const g = grp(p), bone = clay('#e9dcc0');
    const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, x = (t - .5) * 26, y = 6 + Math.sin(t * Math.PI) * 2 + (t > .65 ? (t - .65) * 30 : 0) + (t < .3 ? -(.3 - t) * 8 : 0); pts.push([x, y]) }
    pts.forEach(([x, y], i) => add(g, sph(i > 30 ? .32 : .5, 8, 6), bone, x, y, 0));
    for (let i = 10; i < 24; i++) { const [x, y] = pts[i]; add(g, tor(1.4, .08, Math.PI), bone, x, y - 1.3, 0, { ry: Math.PI / 2, rz: Math.PI }) }
    [[-4, 1], [4, 1], [-4, -1], [4, -1]].forEach(([x, z]) => add(g, cyl(.25, .35, 6.2, 8), bone, x, 3, z * 1.2));
    add(g, box(1.4, .8, .8, .3), bone, pts[40][0] + .6, pts[40][1], 0);
    return g;
  },
  conservatory(p, night) { // Botanical Garden glasshouse with model trains
    const g = grp(p), gl = clay('#e8f4ff', { op: .35, r: .05 }), fr = clay('#f2f2f2');
    add(g, cyl(9, 9, 10, 28, 1, true), gl, 0, 5, 0, { cast: false }); add(g, sph(9, 28, 14), gl, 0, 10, 0, { s: [1, .8, 1], cast: false });
    for (let i = 0; i < 14; i++) add(g, box(.15, 17, .15, .03), fr, Math.cos(i / 14 * 6.28) * 9, 8.5, Math.sin(i / 14 * 6.28) * 9);
    add(g, box(36, 7, 6, .2), gl, 0, 3.5, -2, { cast: false });
    const track = grp(g, 0, .8, 7); track.name = 'train';
    for (let i = 0; i < 5; i++) { const c = grp(track, 0, 0, 0); add(c, box(1.4, .8, .8, .15), clay(['#c0392b', '#2c3e50', '#27ae60', '#f1c40f', '#8e44ad'][i]), 0, .4, 0); c.userData.k = i }
    add(g, tor(6, .08), '#555', 0, .8, 7, { rx: Math.PI / 2 });
    return g;
  },
  ferry(p, night) {
    const g = grp(p), or = clay('#f07a1c');
    add(g, box(10, 3, 50, 2), or, 0, 1.5, 0); add(g, box(8.4, 3, 42, 1.4), or, 0, 4.4, 0); add(g, box(6, 2.4, 30, 1), or, 0, 7, 0);
    add(g, box(8.6, 1.2, 42.2, .3), clay(night ? '#ffd89a' : '#2b3a52', { e: night ? .9 : 0 }), 0, 4.8, 0, { cast: false });
    add(g, box(1.6, 3, 2, .3), clay('#f2f2f2'), 0, 9.5, 0);
    sign(g, 'STATEN ISLAND', 10, 1.2, { bg: '#f07a1c', fg: '#fff' }, 5.02, 1.8, 0, Math.PI / 2);
    return g;
  },
  hotel(p, name, night) { // the Plaza: a chateau-style hotel with flags
    const g = grp(p), st = clay('#efe6d6');
    add(g, box(40, 40, 18, .4), st, 0, 20, -9);
    add(g, box(42, 8, 20, 1.5), clay('#6a7f78'), 0, 44, -9, { s: [1, 1, 1] });
    [-16, 16].forEach(x => add(g, cone(3, 6, 4), clay('#6a7f78'), x, 51, 0, { ry: Math.PI / 4 }));
    for (let i = 0; i < 5; i++) { add(g, cyl(.06, .06, 5, 5), '#444', -8 + i * 4, 11, 1.5, { rz: -.6 }); add(g, box(.05, 1.2, 2, .02), clay(['#c33', '#36c', '#eee', '#c93', '#3a3'][i]), -6.8 + i * 4, 12.4, 1.5) }
    const wins = []; for (let y = 4; y < 38; y += 3.6) for (let c = 0; c < 12; c++) wins.push({ x: -17 + c * 3.1, y, z: .05, w: 1, h: 2 }); windowGrid(g, wins, night, rng(8));
    add(g, cyl(5, 5, .8, 24), clay('#cfc8b8'), 0, .4, 18); add(g, cyl(1.2, 1.6, 4, 12), clay('#cfc8b8'), 0, 2.4, 18); add(g, cap(.5, 1.6), clay('#a88a4a', { m: .6 }), 0, 5.4, 18);
    return g;
  },
  parkBridge(p, kind, night) { // Gapstow (stone) or Bow (cast iron) over the pond
    const g = grp(p);
    add(g, box(60, .3, 26, .1), clay('#7d9aa8', { r: .12 }), 0, -.6, 0, { cast: false });
    if (kind === 'bow') { const iron = clay('#e8e2d2'); add(g, box(26, .6, 3, .1), iron, 0, 2.4, 0); for (let i = 0; i < 26; i++) add(g, box(.12, 1.2, .12, .02), iron, -12.5 + i, 3.2, 1.4), add(g, box(.12, 1.2, .12, .02), iron, -12.5 + i, 3.2, -1.4); add(g, box(26, .15, .15, .02), iron, 0, 3.8, 1.4); add(g, box(26, .15, .15, .02), iron, 0, 3.8, -1.4) }
    else { const st = clay('#8d8478'); add(g, box(22, 2.4, 4, .4), st, 0, 2.6, 0); add(g, box(23, .8, 4.6, .2), st, 0, 4.2, 0); add(g, cyl(4, 4, 4.1, 20, 1, false, 0, Math.PI), clay('#2a3a44'), 0, .6, 0, { rx: Math.PI / 2, rz: Math.PI / 2 }); for (let i = 0; i < 18; i++) add(g, box(1, 1, 4.2, .3), st, Math.cos(i / 17 * Math.PI) * 4.6, .6 + Math.sin(i / 17 * Math.PI) * 4.4 - 1.2, 0, { rz: i / 17 * Math.PI - Math.PI / 2 }) }
    return g;
  },
  highline(p, night) { // an old rail line turned park, up in the air
    const g = grp(p), steel = clay('#3e4a44'), con = clay('#b9b4aa');
    add(g, box(9, 1.2, 80, .2), steel, 0, 6, -20);
    for (let z = 15; z > -60; z -= 10) [-3.8, 3.8].forEach(x => add(g, box(.8, 6, .8, .1), steel, x, 3, z));
    add(g, box(8, .2, 80, .05), con, 0, 6.7, -20, { cast: false });
    for (let z = 15; z > -60; z -= 1.4) add(g, box(.3, .15, 1, .02), '#5a4a3a', -2.4, 6.85, z);
    const r = rng(11); for (let i = 0; i < 40; i++) add(g, sph(.4 + r() * .4, 8, 6), clay(r.pick(['#8a7a4a', '#a08850', '#6b7a4a', '#b89a6a'])), (r() < .5 ? -3.2 : 3.2) + (r() - .5), 7, 15 - r() * 75, { s: [1, .7, 1] });
    return g;
  },
  pillars(p) { // Little Island: tulip-shaped pots on piles
    const g = grp(p), con = clay('#d8d2c6'), r = rng(12);
    add(g, box(120, .3, 120, .1), clay('#3a5866', { r: .12 }), 0, -1, 0, { cast: false });
    for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 17 + r() * 6, x = Math.cos(a) * d, z = Math.sin(a) * d, h = 3 + r() * 6; add(g, cyl(.6, .4, h, 8), con, x, h / 2 - 1, z); add(g, cone(2.2, 2, 6), con, x, h - .4, z, { rx: Math.PI }) }
    add(g, cyl(16, 14, 2, 24), clay('#6b8f4a'), 0, 7, 0); for (let i = 0; i < 18; i++) { const x = (r() < .5 ? -1 : 1) * (5 + r() * 9); add(g, sph(1.2 + r(), 8, 6), clay('#6b7a4a'), x, 8.5, (r() - .5) * 22) }
    return g;
  },
};

/* a storefront for a food stop, with the name on a lit sign and the food on the table */
export function eatery(p, stop, night, r) {
  const g = grp(p), name = stop.name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/,.*$/, '').trim();
  const bg = r.pick(['#7a1f1f', '#1f3a2a', '#2a2a3a', '#5a2a1a', '#1a3a5a']);
  add(g, box(24, 16, 8, .3), clay(r.pick(['#9c4a35', '#c98d6a', '#6b4434', '#d1b38e'])), 0, 8, -6);
  add(g, box(12, 4, .3, .1), clay(night ? '#c98a4a' : '#3a2a22', { e: night ? .35 : .1 }), 0, 2.3, -1.9, { cast: false });
  sign(g, name, 12, 1.8, { bg, fg: '#ffe9b8', glow: night ? '#ffcc66' : null, lit: night ? 1.2 : .25, font: 'Georgia,serif', weight: 700 }, 0, 5.4, -1.85);
  add(g, box(13, .2, 2.2, .1), clay(bg), 0, 4.2, -.9, { rx: .35 });
  // the table they sit at, out front (it's a movie)
  const t = grp(g, 0, 0, 3.2); t.name = 'table';
  add(t, cyl(1.5, 1.5, .1, 24), clay('#d8d0c2'), 0, .95, 0); add(t, cyl(.1, .1, .95, 8), '#333', 0, .47, 0);
  const k = `${stop.kind} ${stop.name}`.toLowerCase();
  if (/pizza|rubirosa|patsy|joe's|juliana|l'industrie/.test(k)) { add(t, cyl(.75, .75, .06, 24), clay('#e9b04a'), 0, 1.04, 0); add(t, cyl(.68, .68, .03, 24), clay('#e7d79a'), 0, 1.08, 0); for (let i = 0; i < 7; i++) add(t, sph(.07, 6, 5), clay(i % 2 ? '#2e7d32' : '#c0392b'), Math.cos(i) * .4, 1.1, Math.sin(i * 1.3) * .4) }
  else if (/ice cream|gelato|creamery|morgenstern|panna/.test(k)) [-.5, 0, .5].forEach((x, i) => { add(t, cone(.13, .45, 10), clay('#d9a45a'), x, 1.25, 0, { rx: Math.PI }); add(t, sph(.17), clay(['#f6c6d8', '#f4ecd2', '#7a4a2a'][i]), x, 1.5, 0) });
  else if (/hot chocolate|serendipity|angelina|torres/.test(k)) [-.5, 0, .5].forEach(x => { add(t, cyl(.17, .14, .35, 14), clay('#f3f3f3'), x, 1.15, 0); add(t, cyl(.15, .15, .02, 14), clay('#5a3420'), x, 1.32, 0); add(t, sph(.12), clay('#fff'), x, 1.38, 0, { s: [1, .5, 1] }) });
  else if (/dim sum|nom wah/.test(k)) for (let i = 0; i < 4; i++) add(t, cyl(.3, .3, .2, 16), clay('#c9a26a'), Math.cos(i * 1.6) * .6, 1.08 + (i > 2 ? .2 : 0), Math.sin(i * 1.6) * .5);
  else if (/dosa|saravanaa/.test(k)) { add(t, cyl(.8, .8, .03, 24), clay('#c0c0c0', { m: .7 }), 0, 1.03, 0); add(t, cap(.12, 1.2), clay('#d9a04a'), 0, 1.15, 0, { rz: Math.PI / 2 }) }
  else if (/bakery|dessert|ferrara|levain|cookie/.test(k)) for (let i = 0; i < 5; i++) add(t, cyl(.2, .2, .08, 14), clay('#b8834a'), (i - 2) * .32, 1.05, (i % 2) * .2);
  else { add(t, cyl(.4, .4, .05, 18), clay('#fff'), -.5, 1.02, 0); add(t, cyl(.4, .4, .05, 18), clay('#fff'), .5, 1.02, 0); add(t, sph(.22, 10, 8), clay('#d08a3a'), -.5, 1.1, 0, { s: [1, .5, 1] }); add(t, sph(.22, 10, 8), clay('#7aa54a'), .5, 1.1, 0, { s: [1, .5, 1] }) }
  // steam
  return g;
}

/* ---------- a whole street ---------- */
export function street(scene, o) {
  const r = rng(o.seed), s = { ...STY[o.style] || STY.midtown, name: o.style }, night = o.night, len = o.len;
  const g = grp(scene), dyn = [];
  const asph = clay('#3a3d44', { r: .9 }), walkM = clay(o.snow ? '#d9dde2' : '#a7a49c'), curb = clay('#8d8a83');
  const park = o.style === 'park', water = o.water;
  const z0 = 30, z1 = -len - 60, L = z0 - z1;
  // ground
  if (park) {
    add(g, box(200, .2, L, .05), clay(o.snow ? '#e8eef2' : '#5e7d4a'), 0, -.1, (z0 + z1) / 2, { cast: false });
    add(g, box(5.5, .12, L, .05), clay(o.snow ? '#c9cdd2' : '#a8a296'), 7.2, .05, (z0 + z1) / 2, { cast: false });
  } else {
    add(g, box(SW * 2, .1, L, .02), o.plaza ? clay(o.snow ? '#cfd4da' : '#9a968e') : asph, 0, -.05, (z0 + z1) / 2, { cast: false });
    if (!o.plaza) for (let z = z0; z > z1; z -= 6) add(g, box(.18, .02, 3, .01), clay('#e8c93a'), 0, .01, z, { cast: false });
    if (o.endZ != null) add(g, box(260, .1, 260, .02), clay(o.snow ? '#cfd4da' : '#9a968e'), 0, -.04, o.endZ - 130, { cast: false });
    [-1, 1].forEach(sd => {
      if (water && sd < 0) return;
      add(g, box(BX - SW, .2, L, .03), walkM, sd * (SW + BX) / 2, .08, (z0 + z1) / 2, { cast: false });
      add(g, box(.25, .24, L, .05), curb, sd * SW, .1, (z0 + z1) / 2, { cast: false });
    });
    if (s.cobble) for (let i = 0; i < 300; i++) add(g, box(.5, .06, .3, .05), clay(r.pick(['#4a4440', '#5a524c', '#3e3a36'])), (r() - .5) * 9, .02, z0 - r() * L, { cast: false });
  }
  if (water) {
    add(g, box(300, .2, L + 200, .05), clay('#2c4a5e', { r: .15 }), -155, -1.2, (z0 + z1) / 2, { cast: false });
    for (let z = z0; z > z1; z -= 2.5) add(g, cyl(.05, .05, 1.1, 5), '#222', -5.2, .6, z);
    add(g, box(.08, .08, L, .02), '#222', -5.2, 1.15, (z0 + z1) / 2);
    skyline(g, -180, -len / 2, L + 120, rng(o.seed + 1), night, o.icons || []).rotation.y = Math.PI / 2;
  }
  // buildings
  const cross = o.cross || [];
  [-1, 1].forEach(sd => {
    if (park || (water && sd < 0)) return;
    let z = z0;
    const zEnd = o.endZ != null ? o.endZ : z1;
    while (z > zEnd) {
      const cz = cross.find(c => z <= c.z + 6 && z > c.z - 6);
      if (cz) { z = cz.z - 6; continue }
      const w = r.range(...s.w), h = r.range(...s.h);
      building(g, sd, z, w, h, s, r, night, o.holiday);
      z -= w;
    }
  });
  if (park) {
    for (let i = 0; i < 70; i++) { const sd = r() < .5 ? -1 : 1, x = sd > 0 ? 11 + r() * 30 : -2 - r() * 40; tree(g, x, z0 - r() * L, r, o.holiday && r() < .2, night, o.snow) }
    for (let z = z0; z > z1; z -= 16) { parkLamp(g, 4.2, z, night); add(g, box(2.2, .15, .7, .05), clay('#5a3b25'), 10.2, .55, z - 6); add(g, box(2.2, .7, .12, .05), clay('#5a3b25'), 10.2, .95, z - 6.35); }
    add(g, box(1, 1, L, .2), clay('#7f7a6e'), -1.8, .5, (z0 + z1) / 2);
    skyline(g, -70, -len * .6, L, rng(o.seed + 2), night, o.icons || []).rotation.y = Math.PI / 2;
  }
  // the elevated train over Roosevelt Ave and Main St
  if (s.el) {
    const st = clay('#4a6a5a', { m: .3, r: .5 });
    add(g, box(9, 1.4, L, .1), st, 0, 9.5, (z0 + z1) / 2);
    for (let z = z0; z > z1; z -= 12) [-3.6, 3.6].forEach(x => add(g, box(.6, 9.5, .6, .05), st, x, 4.75, z));
    const tr = grp(g, 0, 10.2, 0); tr.name = 'eltrain';
    for (let i = 0; i < 6; i++) { add(tr, box(3, 3.2, 15.4, .5), clay('#d7dade', { m: .5, r: .35 }), 1.8, 1.6, i * 15.6); add(tr, box(3.05, .9, 14, .1), clay(night ? '#ffe9b8' : '#2b3a52', { e: night ? .9 : 0 }), 1.8, 2.1, i * 15.6, { cast: false }) }
    bullet(tr, '7', '#9a38a1', '#fff', 3.32, 2.1, 0, .35, Math.PI / 2);
    dyn.push((t) => { tr.position.z = 120 - ((t * 22) % (L + 200)) });
  }
  // sidewalk props
  if (!park) for (let z = z0 - 4; z > z1; z -= 22) [-1, 1].forEach(sd => { if (!(water && sd < 0)) lamp(g, sd * 5.5, z + (sd > 0 ? 0 : 11), sd, night, o.holiday) });
  if (!park) for (let z = z0 - 9; z > z1; z -= r.range(9, 16)) { const sd = r() < .7 ? 1 : -1; if (water && sd < 0) continue; if (Math.abs(z - (o.entranceZ ?? 1e9)) < 6) continue; tree(g, sd * 5.7, z, r, o.holiday, night, o.snow) }
  if (!park) for (let i = 0; i < 10; i++) { const z = z0 - r() * L, sd = r() < .6 ? -1 : 1, k = r(); if (water && sd < 0) continue; if (Math.abs(z - (o.entranceZ ?? 1e9)) < 6) continue; k < .35 ? hydrant(g, sd * 5.5, z) : k < .75 ? bin(g, sd * 5.6, z) : cart(g, sd * 6.8, z, night, o.style === 'times' || o.style === 'midtown' ? 'HALAL · HOT DOGS' : null) }
  // crosswalks and street-name signs at the corners
  cross.forEach(c => {
    if (park) return;
    add(g, box(60, .1, 10, .02), asph, 0, -.04, c.z, { cast: false });
    for (let x = -4.4; x <= 4.4; x += .8) add(g, box(.45, .02, 2.6, .01), clay('#ecebe6'), x, .02, c.z + 4.2, { cast: false }), add(g, box(.45, .02, 2.6, .01), clay('#ecebe6'), x, .02, c.z - 4.2, { cast: false });
    const pole = grp(g, 5.6, 0, c.z + 5.6);
    add(pole, cyl(.08, .08, 4.6), '#2b2f33', 0, 2.3, 0);
    if (c.street) sign(pole, c.street, 2.4, .42, { bg: '#1a6b3a', fg: '#fff', border: '#fff', bw: 6 }, 0, 4.2, 0, Math.PI / 2);
    if (c.avenue) sign(pole, c.avenue, 2.4, .42, { bg: '#1a6b3a', fg: '#fff', border: '#fff', bw: 6 }, 0, 4.7, 0);
    const sig = grp(pole, 0, 3.1, .12); add(sig, box(.45, .45, .3, .06), '#2b2b2b');
    const walk = add(sig, box(.32, .32, .05, .03), clay('#ffffff', { e: 2 }), 0, 0, .16, { cast: false }); walk.name = 'walksig';
  });
  if (o.entranceZ != null) entrance(g, 6.7, o.entranceZ, o.station, o.lines, night);
  // traffic
  const cars = [];
  for (let i = 0; i < (o.style === 'park' || o.plaza ? 0 : 9); i++) {
    const lane = r() < .5 ? -1 : 1, v = r() < .12 ? bus(g, night) : taxi(g, night);
    if (lane < 0) v.rotation.y = Math.PI;
    v.position.set(lane * 2.4, 0, z0 - r() * L);
    cars.push({ v, lane, sp: 6 + r() * 8 });
  }
  dyn.push((t, dt) => cars.forEach(c => { c.v.position.z += c.lane * -c.sp * dt; if (c.v.position.z < z1) c.v.position.z = z0; if (c.v.position.z > z0) c.v.position.z = z1 }));
  // steam from a manhole
  if (!park && !o.plaza) {
    const puffs = [], mat = new THREE.SpriteMaterial({ map: soft(), color: '#ffffff', transparent: true, opacity: .35, depthWrite: false });
    [z0 - L * .3, z0 - L * .65].forEach(mz => {
      add(g, cyl(.45, .45, .03, 16), '#2a2a2a', -1.5, .01, mz, { cast: false });
      for (let i = 0; i < 8; i++) { const sp = new THREE.Sprite(mat.clone()); sp.position.set(-1.5, 0, mz); g.add(sp); puffs.push({ sp, o: i / 8, mz }) }
    });
    dyn.push(t => puffs.forEach(p => { const k = ((t * .35 + p.o) % 1); p.sp.position.set(-1.5 + Math.sin(k * 5 + p.o * 9) * .4, k * 5, p.mz + k * .8); p.sp.scale.setScalar(.8 + k * 3.2); p.sp.material.opacity = .32 * (1 - k) * Math.min(1, k * 6) }));
  }
  return { g, update: (t, dt) => dyn.forEach(f => f(t, dt)) };
}

/* ---------- underground ---------- */
export function platform(scene, o) {
  const g = grp(scene), tile = clay('#ece9e0', { r: .5 }), night = o.night;
  add(g, box(10, .6, 120, .05), clay('#9a968c'), 4, -.3, -30, { cast: false });
  add(g, box(.6, .02, 120, .01), clay('#f2c230'), -.65, .01, -30, { cast: false });
  add(g, box(1, 7, 120, .1), tile, 9.5, 3.5, -30);
  add(g, box(30, .4, 120, .1), clay('#505257'), 0, 7.2, -30);
  add(g, box(12, .1, 120, .05), clay('#2a2724'), -6, -1.3, -30, { cast: false });
  [-4.4, -7.6].forEach(x => add(g, box(.18, .2, 120, .03), clay('#8a8a8a', { m: .7, r: .3 }), x, -1.1, -30, { cast: false }));
  for (let z = 25; z > -85; z -= 7) add(g, box(.45, 7, .45, .05), clay('#2e5a8a'), 1.6, 3.5, z);
  for (let z = 25; z > -85; z -= 10.5) add(g, box(.3, .25, 3, .05), clay('#fff6dc', { e: 3 }), 4, 6.85, z, { cast: false });
  // mosaic name band
  const nm = (o.station || '').toUpperCase();
  for (let z = 15; z > -75; z -= 18) sign(g, nm, 9, .9, { bg: '#7a2b2b', fg: '#f4efe0', border: '#c9a24a', bw: 10, font: 'Georgia,serif', weight: 700 }, 8.98, 4.6, z, -Math.PI / 2);
  for (let z = 10; z > -70; z -= 24) { sign(g, nm, 3.4, .55, { bg: '#111', fg: '#fff' }, 3.5, 5.6, z, -Math.PI / 2 + Math.PI); bullet(g, o.line.line, o.line.col, o.line.tc, 3.5, 5.0, z, .26, Math.PI / 2) }
  // bench
  add(g, box(.6, .1, 3, .03), clay('#8a6a3a'), 8.4, .55, -6); add(g, box(.1, .5, 3, .03), clay('#8a6a3a'), 8.75, .85, -6);
  const train = car3(g, o.line, night, 'outside'); train.position.set(-6, -1.2, 0);
  return { g, train };
}
/* a train of cars: outside view (for the platform) */
export function car3(p, line, night, mode) {
  const g = grp(p), steel = clay('#cfd3d8', { m: .55, r: .32 }), win = clay(night || mode === 'outside' ? '#ffeec8' : '#2b3442', { e: mode === 'outside' ? 1 : 0 });
  for (let i = 0; i < 6; i++) {
    const c = grp(g, 0, 0, -i * 18.6);
    add(c, box(3, 3.6, 18, .4), steel, 0, 2.2, 0);
    for (let k = -3; k <= 3; k++) add(c, box(3.04, .03, .4, .01), clay('#b3b8bf', { m: .6 }), 0, 1, k * 2.4, { cast: false });
    add(c, box(3.05, .9, 15, .05), win, 0, 2.9, 0, { cast: false });
    [-6, -2, 2, 6].forEach(z => add(c, box(3.06, 2.5, 1.6, .05), clay('#9ea4ab', { m: .6 }), 0, 1.95, z, { cast: false }));
    add(c, box(3.08, .25, 18, .02), clay(line.col || '#888'), 0, .7, 0, { cast: false });
    if (i === 0) { add(c, box(2.6, 1.1, .1, .1), clay('#1d2530'), 0, 3, 9.02); bullet(c, line.line, line.col, line.tc, .85, 3.4, 9.08, .26); add(c, sph(.16), clay('#fff7d6', { e: 3 }), -.9, 1.3, 9.05); add(c, sph(.16), clay('#fff7d6', { e: 3 }), .9, 1.3, 9.05) }
  }
  return g;
}
/* inside the car: benches, poles, ads, a window to the tunnel (or the street, when it runs above ground) */
export function carInside(scene, o) {
  const g = grp(scene), night = o.night;
  add(g, box(3.2, .1, 30, .02), clay('#6f6c66'), 0, 0, 0, { cast: false });
  add(g, box(3.2, .1, 30, .05), clay('#e8e8e4', { e: .25 }), 0, 2.9, 0, { cast: false });
  add(g, box(.6, .1, 30, .02), clay('#fff9e8', { e: 2.5 }), 0, 2.84, 0, { cast: false });
  const seat = clay(o.seat || '#3a6fb0', { r: .4 });
  [-1, 1].forEach(s => {
    add(g, box(.1, 2.9, 30, .02), clay('#d7d9dc', { m: .4, r: .4 }), s * 1.6, 1.45, 0);
    add(g, box(.7, .14, 30, .06), seat, s * 1.2, .55, 0); add(g, box(.14, .7, 30, .06), seat, s * 1.5, .9, 0);
    for (let z = -12; z <= 12; z += 6) add(g, box(.04, .9, 3.6, .02), clay(o.out ? '#9cc4e4' : '#0b0d12', { e: o.out ? .5 : 0, r: .1 }), s * 1.57, 1.75, z, { cast: false });
    for (let z = -13; z <= 13; z += 5.2) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); const r = rng(z * 7 + s);
      const ads = [['SEE SOMETHING, SAY SOMETHING', '#1b1b1b', '#ffcf1f'], ['POETRY IN MOTION', '#2a3e66', '#fff'], ['LEARN ENGLISH FAST', '#c0392b', '#fff'], ['NEW YORK, I LOVE YOU', '#f2f2f2', '#c0392b'], ['ARE YOU A CLAY PERSON?', '#16a085', '#fff'], ['BAGELS 2 FOR $3', '#f39c12', '#222'], ['IT\'S SHOWTIME', '#8e44ad', '#fff']];
      const [txt, bg, fg] = r.pick(ads); x.fillStyle = bg; x.fillRect(0, 0, 512, 128); x.fillStyle = fg; x.font = '800 40px Helvetica,Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 256, 66);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .55), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25 }));
      m.position.set(s * 1.52, 2.5, z); m.rotation.y = -s * Math.PI / 2; m.rotation.x = 0; g.add(m);
    }
  });
  for (let z = -12; z <= 12; z += 4) [-.7, .7].forEach(x => add(g, cyl(.035, .035, 2.4, 8), clay('#e8e8e8', { m: .8, r: .25 }), x, 1.4, z + (x > 0 ? 2 : 0)));
  [-.8, .8].forEach(x => add(g, cyl(.03, .03, 30, 6), clay('#e8e8e8', { m: .8, r: .25 }), x, 2.35, 0, { rx: Math.PI / 2 }));
  // the strip map over the doors
  sign(g, `${o.line.line} · ${o.from} → ${o.to}`, 2.8, .3, { bg: '#fff', fg: '#111' }, 0, 2.55, -14.9);
  // what goes by outside
  const out = grp(g), dyn = [];
  if (o.out) { // above ground: low buildings and sky
    const r = rng(o.seed);
    for (let i = 0; i < 40; i++) { const h = 4 + r() * 12, b = add(out, box(6 + r() * 6, h, 6, .3), clay(r.pick(['#d1b38e', '#9c4a35', '#c98d6a', '#e1d5c0', '#8a8f8a'])), (r() < .5 ? -1 : 1) * (12 + r() * 20), h / 2 - 8, 0); b.userData.z = -100 + i * 5 }
    dyn.push((t) => out.children.forEach(b => { b.position.z = ((b.userData.z + t * 30) % 200) - 100 }));
  } else { // tunnel lights streak by
    for (let i = 0; i < 24; i++) { const sd = i % 2 ? -1 : 1, l = add(out, box(.15, .15, .8, .05), clay(i % 6 ? '#fff2c0' : '#3cd17a', { e: 4 }), sd * 2.6, 1.6 + (i % 3) * .2, 0, { cast: false }); l.userData.z = -60 + i * 5 }
    [-1, 1].forEach(s => add(out, box(.2, 6, 200, .05), clay('#14161a'), s * 3, 2, 0, { cast: false }));
    dyn.push((t) => out.children.forEach(b => { if (b.userData.z != null) b.position.z = ((b.userData.z + t * 60) % 120) - 60 }));
  }
  return { g, update: (t, dt) => dyn.forEach(f => f(t, dt)) };
}
