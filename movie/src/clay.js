/* Clay toolkit: soft plasticine materials with a faint fingerprint texture, rounded shapes, sign textures. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export { THREE };

import { rng, hash } from './rng.js';
export { rng, hash };

/* fingerprint smudges: soft blobs and short arcs, tiled */
let BUMP = null;
function bump() {
  if (BUMP) return BUMP;
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
  const r = rng(7);
  for (let i = 0; i < 260; i++) {
    const x = r() * 256, y = r() * 256, rad = 4 + r() * 22, v = 110 + r() * 50 | 0;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(${v},${v},${v},.5)`); gr.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  g.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = r() * 256, y = r() * 256, rad = 6 + r() * 14, a = r() * 6.28, v = r() > .5 ? 150 : 100;
    g.strokeStyle = `rgba(${v},${v},${v},.35)`; g.lineWidth = 1 + r() * 1.5;
    for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x, y, rad + k * 3, a, a + 1.2 + r()); g.stroke() }
  }
  BUMP = new THREE.CanvasTexture(c); BUMP.wrapS = BUMP.wrapT = THREE.RepeatWrapping; BUMP.repeat.set(2, 2);
  return BUMP;
}

const MATS = new Map();
/* clay('#f7c948'), clay('#fff', {e:1}) for something that glows */
export function clay(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (MATS.has(k)) return MATS.get(k);
  const m = new THREE.MeshStandardMaterial({
    color, roughness: o.r ?? .78, metalness: o.m ?? 0, bumpMap: o.flat ? null : bump(), bumpScale: o.bs ?? 1.2,
    emissive: o.e ? new THREE.Color(o.ec || color) : 0x000000, emissiveIntensity: o.e || 0,
    transparent: o.op != null, opacity: o.op ?? 1, side: o.ds ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (o.map) { m.map = o.map; m.color.set('#fff') }
  MATS.set(k, m); return m;
}

const GEO = new Map();
const g = (k, f) => { if (!GEO.has(k)) GEO.set(k, f()); return GEO.get(k) };
export const box = (w, h, d, r = .06) => g(`b${w},${h},${d},${r}`, () => { const rr = Math.min(r, Math.min(w, h, d) / 2 - .001); return rr > .015 && Math.min(w, h, d) > .06 ? new RoundedBoxGeometry(w, h, d, 2, rr) : new THREE.BoxGeometry(w, h, d) });
export const sph = (r, ws = 18, hs = 14) => g(`s${r},${ws}`, () => new THREE.SphereGeometry(r, ws, hs));
export const cap = (r, l) => g(`c${r},${l}`, () => new THREE.CapsuleGeometry(r, l, 6, 12));
export const cyl = (rt, rb, h, s = 16, hs = 1, open = false, ts = 0, tl = Math.PI * 2) => g(`y${rt},${rb},${h},${s},${open},${ts},${tl}`, () => new THREE.CylinderGeometry(rt, rb, h, s, hs, open, ts, tl));
export const cone = (r, h, s = 16) => g(`o${r},${h},${s}`, () => new THREE.ConeGeometry(r, h, s));
export const tor = (r, t, a = Math.PI * 2) => g(`t${r},${t},${a}`, () => new THREE.TorusGeometry(r, t, 10, 28, a));

export function add(parent, geo, mat, x = 0, y = 0, z = 0, o = {}) {
  const m = new THREE.Mesh(geo, typeof mat === 'string' ? clay(mat) : mat);
  m.position.set(x, y, z);
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  if (o.s) Array.isArray(o.s) ? m.scale.set(...o.s) : m.scale.setScalar(o.s);
  m.castShadow = o.cast ?? true; m.receiveShadow = true;
  parent.add(m); return m;
}
export const grp = (parent, x = 0, y = 0, z = 0) => { const q = new THREE.Group(); q.position.set(x, y, z); if (parent) parent.add(q); return q };

/* text on a sign: green street blades, shop signs, marquees, neon */
const TEX = new Map();
export function signTex(text, o = {}) {
  const k = text + JSON.stringify(o);
  if (TEX.has(k)) return TEX.get(k);
  const W = o.w || 512, H = o.h || 128, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = o.bg || '#1a6b3a'; x.fillRect(0, 0, W, H);
  if (o.border) { x.strokeStyle = o.border; x.lineWidth = o.bw || 8; x.strokeRect(6, 6, W - 12, H - 12) }
  const lines = String(text).split('\n');
  let fs = o.fs || H * .62 / lines.length;
  x.font = `${o.weight || 800} ${fs}px ${o.font || '"Helvetica Neue",Helvetica,Arial,sans-serif'}`;
  const widest = Math.max(...lines.map(l => x.measureText(l).width));
  if (widest > W * .9) { fs *= W * .9 / widest; x.font = `${o.weight || 800} ${fs}px ${o.font || '"Helvetica Neue",Helvetica,Arial,sans-serif'}` }
  x.fillStyle = o.fg || '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (o.glow) { x.shadowColor = o.glow; x.shadowBlur = 18 }
  lines.forEach((l, i) => x.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * fs * 1.1));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  TEX.set(k, t); return t;
}
export function sign(parent, text, w, h, o = {}, x = 0, y = 0, z = 0, ry = 0) {
  const t = signTex(text, { w: Math.round(256 * Math.max(1, w / h)), h: 256, ...o });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: o.lit ? 0xffffff : 0, emissiveMap: o.lit ? t : null, emissiveIntensity: o.lit || 0, side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m;
}

/* soft round sprite for steam, snow and glows */
let SOFT = null;
export function soft() {
  if (SOFT) return SOFT;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.4, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64); SOFT = new THREE.CanvasTexture(c); return SOFT;
}

/* windows on a facade as one instanced mesh; returns nothing, adds to parent */
export function windowGrid(parent, list, night, r) {
  // list: [{x,y,z,ry}] ; two meshes: dark panes and lit panes
  const lit = [], dark = [];
  list.forEach(p => (night > .3 && r() < .42 ? lit : dark).push(p));
  const mk = (arr, mat) => {
    if (!arr.length) return;
    const geo = box(1, 1, .12, .03);
    const im = new THREE.InstancedMesh(geo, mat, arr.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), e = new THREE.Euler();
    arr.forEach((p, i) => { q.setFromEuler(e.set(0, p.ry || 0, 0)); s.set(p.w || 1, p.h || 1.4, 1); v.set(p.x, p.y, p.z); m4.compose(v, q, s); im.setMatrixAt(i, m4) });
    im.receiveShadow = true; parent.add(im);
  };
  mk(dark, clay(night > .3 ? '#1d2436' : '#3d4b62', { r: .35 }));
  mk(lit, clay('#ffcf7a', { e: 1.05, ec: '#ffb850', r: .5 }));
}
