/* The real city, from open map data baked into city/*.json: every building's real footprint and height,
   the streets, parks and rivers. Chunks load around the camera as the movie moves. */
import { THREE, rng, hash } from './clay.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const LAT0 = 40.758, LNG0 = -73.9855, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 110540;
export const geo = (lng, lat, y = 0, v = new THREE.Vector3()) => v.set((lng - LNG0) * KX, y, -(lat - LAT0) * KZ);

const PAL = { brown: ['#7a4b38', '#8c5640', '#6e4534', '#9a6048'], brick: ['#94523e', '#a35c44', '#7f4636', '#b06a4c'], stone: ['#cbbfa8', '#d6ccb6', '#bfb39b', '#e0d6c2'], grey: ['#8e9399', '#a0a4a8', '#7c8288', '#b3b5b6'], glass: ['#5d7486', '#6c8496', '#4f6577', '#7d93a3'], cream: ['#dccfb4', '#e6dcc6', '#cdbf9f'] };
function facade(b, r) {
  if (b[2]) return b[2];
  const h = b[0], tall = h > 90, mid = h > 30;
  const fam = tall ? r.pick(['glass', 'glass', 'grey', 'stone', 'glass']) : mid ? r.pick(['stone', 'brick', 'grey', 'cream', 'glass']) : r.pick(['brick', 'brown', 'brick', 'stone', 'cream']);
  return r.pick(PAL[fam]);
}
/* window atlas: 8×8 bays; the map darkens the glass, the emissive map lights some of them at night */
let ATLAS = null;
function atlas() {
  if (ATLAS) return ATLAS;
  const S = 512, c = document.createElement('canvas'), e = document.createElement('canvas'); c.width = c.height = e.width = e.height = S;
  const x = c.getContext('2d'), y = e.getContext('2d'), r = rng(7), n = 8, w = S / n;
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, S, S); y.fillStyle = '#000'; y.fillRect(0, 0, S, S);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const px = i * w, py = j * w, gx = px + w * .2, gy = py + w * .22, gw = w * .6, gh = w * .56;
    x.fillStyle = '#d8d8d8'; x.fillRect(px, py + w * .9, w, w * .1); // floor band
    const gl = x.createLinearGradient(gx, gy, gx + gw, gy + gh); gl.addColorStop(0, '#3a4652'); gl.addColorStop(1, '#5f6f7c');
    x.fillStyle = gl; x.fillRect(gx, gy, gw, gh); x.fillStyle = '#ffffff33'; x.fillRect(gx + gw * .48, gy, gw * .04, gh);
    if (r() < .38) { const k = r(); y.fillStyle = k < .6 ? '#ffd28a' : k < .85 ? '#fff0d0' : '#cfe3ff'; y.globalAlpha = .55 + r() * .45; y.fillRect(gx, gy, gw, gh); y.globalAlpha = 1 }
  }
  const t = new THREE.CanvasTexture(c), te = new THREE.CanvasTexture(e);
  [t, te].forEach(q => { q.wrapS = q.wrapT = THREE.RepeatWrapping; q.colorSpace = THREE.SRGBColorSpace; q.anisotropy = 8 });
  ATLAS = { t, te }; return ATLAS;
}
const BAY = 3.6, FLOOR = 3.5;

function buildings(list, r) {
  const P = [], N = [], UV = [], C = [], RP = [], RN = [], RC = [], col = new THREE.Color(), shapes = [];
  for (const b of list) {
    const [h0, mh0, , roofc, , cls, name, flat] = b; const h = Math.max(3, h0), mh = Math.min(mh0, h - 1);
    const pts = []; for (let i = 0; i < flat.length; i += 2) pts.push([flat[i], flat[i + 1]]);
    if (pts.length > 2 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts.pop();
    if (pts.length < 3) continue;
    col.set(facade(b, rng(hash(flat.slice(0, 4).join(',')))));
    const glassy = /^#(5|6|4|7d)/.test(col.getHexString ? '#' + col.getHexString() : '');
    let u = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], c = pts[(i + 1) % pts.length], dx = c[0] - a[0], dz = c[1] - a[1], L = Math.hypot(dx, dz); if (L < .05) continue;
      const nx = dz / L, nz = -dx / L; // outward for counter-clockwise rings in x,z with z south
      const u0 = u / (BAY * 8), u1 = (u + L) / (BAY * 8), v0 = mh / (FLOOR * 8), v1 = h / (FLOOR * 8); u += L;
      const q = [[a[0], mh, a[1], u0, v0], [c[0], mh, c[1], u1, v0], [c[0], h, c[1], u1, v1], [a[0], mh, a[1], u0, v0], [c[0], h, c[1], u1, v1], [a[0], h, a[1], u0, v1]];
      for (const p of q) { P.push(p[0], p[1], p[2]); N.push(nx, 0, nz); UV.push(p[3], p[4]); C.push(col.r, col.g, col.b) }
    }
    // roof
    try {
      const v2 = pts.map(p => new THREE.Vector2(p[0], p[1])), tri = THREE.ShapeUtils.triangulateShape(v2, []);
      const rc = new THREE.Color(roofc || (h > 60 ? '#77797c' : '#5f5b57'));
      for (const t of tri) for (const k of [t[0], t[2], t[1]]) { RP.push(v2[k].x, h, v2[k].y); RN.push(0, 1, 0); RC.push(rc.r, rc.g, rc.b) }
    } catch (e) { }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  const rg = new THREE.BufferGeometry();
  rg.setAttribute('position', new THREE.Float32BufferAttribute(RP, 3)); rg.setAttribute('normal', new THREE.Float32BufferAttribute(RN, 3)); rg.setAttribute('color', new THREE.Float32BufferAttribute(RC, 3));
  return [g, rg];
}

const ROAD = { motorway: [16, '#3b3d42', .06], trunk: [15, '#3b3d42', .06], primary: [14, '#404247', .06], secondary: [12, '#43454a', .06], tertiary: [11, '#46484c', .06], residential: [9, '#4a4b4f', .06], living_street: [7, '#4a4b4f', .06], unclassified: [8, '#4a4b4f', .06], service: [5, '#55565a', .07], pedestrian: [6, '#9d978c', .08], footway: [2.6, '#a8a399', .09], sidewalk: [2.6, '#a8a399', .09], steps: [2.4, '#9a958b', .09], cycleway: [2.2, '#5a7a5a', .085], path: [2.4, '#a39d8f', .09], track: [3, '#8f8a7e', .09] };
function ribbons(list) {
  const P = [], C = [], col = new THREE.Color(), marks = [];
  for (const [cls, , flat] of list) {
    const R = ROAD[cls]; if (!R) continue; const [w, c, y] = R; col.set(c);
    for (let i = 2; i < flat.length; i += 2) {
      const ax = flat[i - 2], az = flat[i - 1], bx = flat[i], bz = flat[i + 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < .05) continue;
      const nx = -dz / L * w / 2, nz = dx / L * w / 2, ex = dx / L * w * .25, ez = dz / L * w * .25; // a little overlap at joints
      const A = [ax - ex + nx, az - ez + nz], B = [ax - ex - nx, az - ez - nz], Cc = [bx + ex - nx, bz + ez - nz], D = [bx + ex + nx, bz + ez + nz];
      for (const p of [A, B, Cc, A, Cc, D]) { P.push(p[0], y, p[1]); C.push(col.r, col.g, col.b) }
      if (w >= 11 && cls !== 'pedestrian') marks.push([ax, az, bx, bz, L]);
    }
  }
  // dashed centre lines on the bigger streets
  const yel = new THREE.Color('#d9b84a');
  for (const [ax, az, bx, bz, L] of marks) { const dx = (bx - ax) / L, dz = (bz - az) / L, nx = -dz * .12, nz = dx * .12; for (let d = 1; d < L - 3; d += 9) { const sx = ax + dx * d, sz = az + dz * d, tx = sx + dx * 3, tz = sz + dz * 3; for (const p of [[sx + nx, sz + nz], [sx - nx, sz - nz], [tx - nx, tz - nz], [sx + nx, sz + nz], [tx - nx, tz - nz], [tx + nx, tz + nz]]) { P.push(p[0], .1, p[1]); C.push(yel.r, yel.g, yel.b) } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  return g;
}
const area = r => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], n = r[(i + 1) % r.length]; a += p.x * n.y - n.x * p.y } return a / 2 };
function polys(list, y, colorOf) {
  const P = [], C = [], col = new THREE.Color();
  for (const [k, cls, rings] of list) {
    col.set(colorOf(k, cls)); const R = rings.map(f => { const v = []; for (let i = 0; i < f.length; i += 2) v.push(new THREE.Vector2(f[i], f[i + 1])); return v });
    let outer = null, holes = [];
    const flush = () => { if (!outer) return; try { const all = [outer, ...holes].flat(), tri = THREE.ShapeUtils.triangulateShape(outer, holes); for (const t of tri) for (const q of [t[0], t[2], t[1]]) { P.push(all[q].x, y, all[q].y); C.push(col.r, col.g, col.b) } } catch (e) { } outer = null; holes = [] };
    for (const v of R) { if (v.length < 3) continue; if (area(v) > 0) { flush(); outer = v } else if (outer) holes.push(v) }
    flush();
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  const N = new Float32Array(P.length); for (let i = 1; i < N.length; i += 3) N[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  return g;
}

/* a bare December street tree: trunk, a few limbs, twigs */
let BARE = null;
function bareTree() {
  if (BARE) return BARE; const r = rng(11), parts = [];
  const limb = (x, y, z, len, rad, tilt, yaw) => { const g = new THREE.CylinderGeometry(rad * .55, rad, len, 5); g.translate(0, len / 2, 0); g.rotateZ(tilt); g.rotateY(yaw); g.translate(x, y, z); parts.push(g); const tip = new THREE.Vector3(0, len, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), tilt).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw); return [x + tip.x, y + tip.y, z + tip.z] };
  limb(0, 0, 0, 3.2, .17, 0, 0);
  for (let i = 0; i < 5; i++) { const yaw = i / 5 * 6.28 + r() * .6, [x, y, z] = limb(0, 2.6 + r() * .8, 0, 2.6 + r() * 1.4, .09, .5 + r() * .45, yaw); for (let j = 0; j < 2; j++) limb(x, y, z, 1.2 + r(), .04, .3 + r() * .6, yaw + (j ? .7 : -.7)) }
  BARE = mergeGeometries(parts); return BARE;
}
/* Times Square: the screens */
const TSQ = [-73.9880, 40.7555, -73.9840, 40.7605];
let ADS = null;
function ads() {
  if (ADS) return ADS; const r = rng(42), W = ['NEW YEAR', 'BROADWAY', 'TONIGHT', 'LIVE', 'NYC', '2027', 'SALE', 'NOW PLAYING', 'HAPPY HOLIDAYS', 'THE MUSICAL', 'COLD BREW', 'WINTER', 'SNEAKERS', 'NEWS'];
  ADS = []; for (let i = 0; i < 14; i++) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 384; const x = c.getContext('2d'), h1 = r() * 360, h2 = (h1 + 60 + r() * 180) % 360;
    const g = x.createLinearGradient(0, 0, 256, 384); g.addColorStop(0, `hsl(${h1},90%,${45 + r() * 20}%)`); g.addColorStop(1, `hsl(${h2},90%,${35 + r() * 25}%)`); x.fillStyle = g; x.fillRect(0, 0, 256, 384);
    for (let k = 0; k < 3; k++) { x.fillStyle = `hsla(${(h1 + 180) % 360},95%,70%,.5)`; x.beginPath(); x.arc(r() * 256, r() * 384, 30 + r() * 90, 0, 7); x.fill() }
    x.fillStyle = '#fff'; x.font = '900 46px Helvetica,Arial'; x.textAlign = 'center'; const w = W[i % W.length]; w.split(' ').forEach((t, k, a) => x.fillText(t, 128, 200 + (k - (a.length - 1) / 2) * 52));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; ADS.push(new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide }));
  }
  return ADS;
}
function screens(list, r) {
  const M = ads(), out = new THREE.Group(), x0 = (TSQ[0] - LNG0) * KX, x1 = (TSQ[2] - LNG0) * KX, z0 = -(TSQ[3] - LAT0) * KZ, z1 = -(TSQ[1] - LAT0) * KZ;
  for (const b of list) {
    const f = b[7], h = b[0]; if (h < 14) continue; let cx = 0, cz = 0; for (let i = 0; i < f.length; i += 2) { cx += f[i]; cz += f[i + 1] } cx /= f.length / 2; cz /= f.length / 2;
    if (cx < x0 || cx > x1 || cz < z0 || cz > z1) continue;
    for (let i = 0; i < f.length; i += 2) { const j = (i + 2) % f.length, ax = f[i], az = f[i + 1], bx = f[j], bz = f[j + 1], L = Math.hypot(bx - ax, bz - az); if (L < 9 || r() < .35) continue;
      const w = Math.min(L * .8, 30), top = Math.min(h - 2, 14 + r() * 36), bot = 7 + r() * 5; if (top - bot < 6) continue;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, top - bot), r.pick(M)), nx = (bz - az) / L, nz = -(bx - ax) / L;
      m.position.set((ax + bx) / 2 + nx * .5, (top + bot) / 2, (az + bz) / 2 + nz * .5); m.rotation.y = Math.atan2(nx, nz); out.add(m) }
  }
  return out;
}
/* street trees and lamps along the streets, as instances */
function streetStuff(list, r) {
  const trees = [], lamps = [];
  for (const [cls, , flat] of list) {
    const R = ROAD[cls]; if (!R || R[0] < 9 || cls === 'pedestrian') continue; const off = R[0] / 2 + 1.6;
    for (let i = 2; i < flat.length; i += 2) {
      const ax = flat[i - 2], az = flat[i - 1], bx = flat[i], bz = flat[i + 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz); if (L < 8) continue;
      const ux = dx / L, uz = dz / L;
      for (let d = 4 + r() * 6; d < L - 3; d += 9 + r() * 8) for (const s of [-1, 1]) {
        const x = ax + ux * d - uz * off * s, z = az + uz * d + ux * off * s;
        if (r() < .4) trees.push([x, z, .8 + r() * .5, r() * 6.3]); else if (r() < .35) lamps.push([x, z, Math.atan2(-uz * s, ux * s)]);
      }
    }
  }
  return { trees, lamps };
}

export class City {
  constructor(base = 'city/') { this.base = base; this.group = new THREE.Group(); this.chunks = new Map(); this.night = 0; this.ready = false;
    const A = atlas();
    this.mWall = new THREE.MeshStandardMaterial({ vertexColors: true, map: A.t, emissiveMap: A.te, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0, roughness: .82, metalness: .05, side: THREE.DoubleSide });
    this.mRoof = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: THREE.DoubleSide });
    this.mFlat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, side: THREE.DoubleSide });
    this.mWater = new THREE.MeshStandardMaterial({ color: '#36566b', roughness: .25, metalness: .35 });
    this.mTrunk = new THREE.MeshStandardMaterial({ color: '#4a3a2e', roughness: 1 }); this.mCrown = new THREE.MeshStandardMaterial({ color: '#7a6c5a', roughness: 1, flatShading: true });
    this.mPole = new THREE.MeshStandardMaterial({ color: '#2f3a33', roughness: .6, metalness: .4 }); this.mBulb = new THREE.MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffd79a', emissiveIntensity: .2 });
    const g = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000), new THREE.MeshStandardMaterial({ color: '#8e897f', roughness: 1 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; this.group.add(g); this.ground = g;
    this.load = fetch(base + 'index.json').then(r => r.json()).then(j => { this.index = j.tiles; this.ready = true }).catch(e => { this.error = e });
  }
  setNight(n) { this.night = n; this.mWall.emissiveIntensity = n * 1.25; this.mBulb.emissiveIntensity = .2 + n * 3; this.ground.material.color.set(n > .5 ? '#55524d' : '#8e897f') }
  /* make sure the chunks within `rad` metres of p are loaded; returns how many are still on their way */
  want(p, rad = 1400) {
    if (!this.index) return 1; let pending = 0;
    for (const t of this.index) {
      const [k, x0, z0, x1, z1] = t, dx = Math.max(x0 - p.x, 0, p.x - x1), dz = Math.max(z0 - p.z, 0, p.z - z1);
      if (dx * dx + dz * dz > rad * rad) continue;
      let c = this.chunks.get(k);
      if (!c) { c = { k, state: 0, used: 0 }; this.chunks.set(k, c); c.p = fetch(this.base + k + '.json').then(r => r.json()).then(d => { this.make(c, d); c.state = 2 }).catch(() => { c.state = 3 }) }
      c.used = performance.now(); if (c.state < 2) pending++;
    }
    return pending;
  }
  make(c, d) {
    const r = rng(hash(c.k)), G = new THREE.Group();
    if (d.b && d.b.length) { this.index2(c, d.b); G.add(screens(d.b, r)) }
    if (d.b && d.b.length) { const [w, rf] = buildings(d.b, r); const m = new THREE.Mesh(w, this.mWall); m.castShadow = m.receiveShadow = true; G.add(m); const rm = new THREE.Mesh(rf, this.mRoof); rm.receiveShadow = true; rm.castShadow = true; G.add(rm); c.list = d.b }
    if (d.r && d.r.length) {
      const m = new THREE.Mesh(ribbons(d.r), this.mFlat); m.receiveShadow = true; m.renderOrder = 1; G.add(m);
      const { trees, lamps } = streetStuff(d.r, r);
      if (trees.length) { const T = new THREE.InstancedMesh(bareTree(), this.mTrunk, trees.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), e = new THREE.Euler();
        trees.forEach(([x, z, sc, ry], i) => { q.setFromEuler(e.set(0, ry, 0)); v.set(x, 0, z); s.setScalar(sc * 1.1); m4.compose(v, q, s); T.setMatrixAt(i, m4) });
        T.castShadow = true; G.add(T) }
      if (lamps.length) { const pg = new THREE.CylinderGeometry(.08, .1, 7.5, 6); pg.translate(0, 3.75, 0); const bg = new THREE.BoxGeometry(.9, .2, .35); bg.translate(.6, 7.4, 0);
        const Pm = new THREE.InstancedMesh(pg, this.mPole, lamps.length), Bm = new THREE.InstancedMesh(bg, this.mBulb, lamps.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), e = new THREE.Euler();
        lamps.forEach(([x, z, ry], i) => { q.setFromEuler(e.set(0, ry, 0)); v.set(x, 0, z); m4.compose(v, q, s); Pm.setMatrixAt(i, m4); Bm.setMatrixAt(i, m4) }); G.add(Pm, Bm) }
    }
    if (d.g && d.g.length) { const m = new THREE.Mesh(polys(d.g, .03, (k, cls) => k === 'z' ? '#a29d92' : /forest|wood/.test(cls) ? '#5c6a48' : /pitch|playground/.test(cls) ? '#6d7f5a' : '#7a8a5e'), this.mFlat); m.receiveShadow = true; G.add(m) }
    if (d.w && d.w.length) { const m = new THREE.Mesh(polys(d.w, .12, () => '#36566b'), this.mWater); m.receiveShadow = true; G.add(m) }
    c.g = G; this.group.add(G);
  }
  /* a coarse grid over this chunk's footprints, for keeping the camera out of buildings */
  index2(c, list) {
    const G = c.grid = new Map(), C = 20;
    for (const b of list) {
      const f = b[7]; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (let i = 0; i < f.length; i += 2) { x0 = Math.min(x0, f[i]); x1 = Math.max(x1, f[i]); z0 = Math.min(z0, f[i + 1]); z1 = Math.max(z1, f[i + 1]) }
      const o = { f, h: b[0], mh: b[1], x0, z0, x1, z1 };
      for (let i = Math.floor(x0 / C); i <= Math.floor(x1 / C); i++) for (let j = Math.floor(z0 / C); j <= Math.floor(z1 / C); j++) { const k = i + ',' + j; if (!G.has(k)) G.set(k, []); G.get(k).push(o) }
    }
  }
  /* is there a building at this point and height? (pad grows every footprint a little) */
  solid(x, y, z) {
    if (this.extra) for (const b of this.extra) if (x > b.min.x && x < b.max.x && y > b.min.y && y < b.max.y && z > b.min.z && z < b.max.z) return true;
    const k = Math.floor(x / 20) + ',' + Math.floor(z / 20);
    for (const c of this.chunks.values()) { const L = c.grid && c.grid.get(k); if (!L) continue;
      for (const o of L) { if (y > o.h + .5 || y < o.mh - .5 || x < o.x0 - .8 || x > o.x1 + .8 || z < o.z0 - .8 || z > o.z1 + .8) continue;
        const f = o.f; let inside = false; for (let i = 0, j = f.length - 2; i < f.length; j = i, i += 2) { const xi = f[i], zi = f[i + 1], xj = f[j], zj = f[j + 1]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside }
        if (inside) return true } }
    return false;
  }
  /* how far from `a` toward `b` before hitting a building (0..1) */
  free(a, b, step = .8) {
    const d = a.distanceTo(b), n = Math.max(1, Math.ceil(d / step));
    for (let i = 1; i <= n; i++) { const k = i / n; if (this.solid(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k)) return Math.max(0, (i - 1.5) / n) }
    return 1;
  }
  /* how wide the building under (x, z) is, in metres (0 when there is none) */
  footAt(x, z) {
    let w = 0; const k = Math.floor(x / 20) + ',' + Math.floor(z / 20);
    for (const c of this.chunks.values()) { const L = c.grid && c.grid.get(k); if (!L) continue; for (const o of L) { if (x < o.x0 || x > o.x1 || z < o.z0 || z > o.z1) continue; w = Math.max(w, o.x1 - o.x0, o.z1 - o.z0) } }
    return w;
  }
  /* the tallest roof within r of (x, z), leaving out whatever stands within `skip` m of the centre */
  maxH(x, z, r, skip = 0) {
    let m = 0;
    for (const c of this.chunks.values()) if (c.list) for (const b of c.list) { if (b[0] <= m) continue; const f = b[7]; let cx = 0, cz = 0; for (let i = 0; i < f.length; i += 2) { cx += f[i]; cz += f[i + 1] } cx /= f.length / 2; cz /= f.length / 2; const d2 = (cx - x) ** 2 + (cz - z) ** 2; if (d2 < r * r && d2 > skip * skip) m = b[0] }
    return m;
  }
  /* the closest open ground to p (p itself when it's outside every building) */
  outside(p, y = 1) {
    if (!this.solid(p.x, y, p.z)) return p.clone();
    for (let r = 1.5; r < 45; r += 1.5) for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (!this.solid(x, y, z) && !this.solid(x + Math.sin(a) * 1.2, y, z + Math.cos(a) * 1.2)) return new p.constructor(x, p.y, z) }
    return p.clone();
  }
  /* drop chunks nobody has needed for a while */
  tidy(keepMs = 40000) { const now = performance.now(); for (const [k, c] of this.chunks) if (c.state === 2 && now - c.used > keepMs) { this.group.remove(c.g); c.g.traverse(o => { if (o.geometry) o.geometry.dispose() }); this.chunks.delete(k) } }
  /* the tallest building whose footprint holds this point, or the tallest within `rad` m */
  heightAt(x, z, rad = 25) {
    let best = 0;
    for (const c of this.chunks.values()) if (c.list) for (const b of c.list) {
      const f = b[7]; let inside = false, near = false;
      for (let i = 0, j = f.length - 2; i < f.length; j = i, i += 2) { const xi = f[i], zi = f[i + 1], xj = f[j], zj = f[j + 1]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside; if (!near && (xi - x) ** 2 + (zi - z) ** 2 < rad * rad) near = true }
      if (inside || near) best = Math.max(best, b[0]);
    }
    return best;
  }
}
