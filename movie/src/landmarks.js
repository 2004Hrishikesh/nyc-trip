/* What the map data has no building for: the two East River bridges (towers, deck, cables, at their real
   places and sizes), and set pieces for the rinks, the Rockefeller tree, the Unisphere, Liberty and the rest. */
import { THREE, clay, box, add, grp } from './clay.js';
import * as SET from './sets.js';
import { geo } from './city.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// centres from Wikipedia, axes fitted to the bridges' own paths in the map data
const BRIDGES = [
  { name: 'Brooklyn Bridge', ll: [-73.99639, 40.70569], ax: [.662, .749], span: 486, side: 283, ramp: 260, deck: 41, tower: 84, w: 26, stone: true },
  { name: 'Manhattan Bridge', ll: [-73.9903, 40.7075], ax: [.400, .917], span: 448, side: 221, ramp: 330, deck: 41, tower: 102, w: 36, stone: false },
];
BRIDGES.forEach(b => { b.c = geo(...b.ll); b.u = V(b.ax[0], 0, b.ax[1]).normalize(); b.n = V(-b.u.z, 0, b.u.x); b.L = b.span / 2 + b.side; b.E = b.L + b.ramp });
const prof = (b, d) => { d = Math.abs(d); return d <= b.L ? b.deck + 2.5 * (1 - (d / b.L) ** 2) : d >= b.E ? 0 : b.deck * (1 - (d - b.L) / b.ramp) };

/* the height of a bridge deck under (x, z), or 0 off the bridges */
export function deckY(x, z) {
  for (const b of BRIDGES) { const dx = x - b.c.x, dz = z - b.c.z, d = dx * b.u.x + dz * b.u.z, s = dx * b.n.x + dz * b.n.z; if (Math.abs(s) < b.w / 2 + 2 && Math.abs(d) < b.E) return prof(b, d) }
  return 0;
}

function bridge(b, night) {
  const g = new THREE.Group(), stone = clay(b.stone ? '#b8a385' : '#8a9aa3', { r: .8 }), deckM = clay(b.stone ? '#8d8478' : '#6f7c84', { r: .7 }), dark = clay('#4a4d52');
  const at = (d, s, y) => b.c.clone().addScaledVector(b.u, d).addScaledVector(b.n, s).setY(y);
  // deck: a box strip following the profile
  const P = [], N = []; const step = 12, half = b.w / 2;
  for (let d = -b.E; d < b.E; d += step) {
    const d2 = Math.min(b.E, d + step), y1 = prof(b, d), y2 = prof(b, d2);
    const q = [[at(d, -half, y1), at(d, half, y1), at(d2, half, y2), at(d2, -half, y2)], [at(d, -half, y1 - 3), at(d, -half, y1), at(d2, -half, y2), at(d2, -half, y2 - 3)], [at(d, half, y1), at(d, half, y1 - 3), at(d2, half, y2 - 3), at(d2, half, y2)]];
    for (const [A, B, C, D] of q) for (const v of [A, B, C, A, C, D]) P.push(v.x, v.y, v.z);
  }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); dg.computeVertexNormals();
  const dm = new THREE.Mesh(dg, deckM); dm.material.side = THREE.DoubleSide; dm.castShadow = dm.receiveShadow = true; g.add(dm);
  // towers and anchorages
  const rot = Math.atan2(b.u.x, b.u.z);
  for (const sg of [-1, 1]) {
    const T = grp(g); T.position.copy(at(sg * b.span / 2, 0, 0)); T.rotation.y = rot;
    if (b.stone) { // granite, two pointed arches
      const legW = 7, gap = (b.w - 2) / 2;
      for (const x of [-gap - legW / 2, 0, gap + legW / 2]) add(T, box(x === 0 ? 5 : legW, b.tower - 14, 16, .3), stone, x, (b.tower - 14) / 2, 0);
      add(T, box(b.w + 14, 14, 18, .4), stone, 0, b.tower - 7, 0); add(T, box(b.w + 16, 2, 19, .2), stone, 0, b.tower + 1, 0);
      for (const x of [-gap / 2 - 2, gap / 2 + 2]) { const a = add(T, box(gap - 4, 9, 16.4, .2), stone, x, b.tower - 18, 0); a.scale.x = .9 } // the arch heads
      add(T, box(b.w + 18, 10, 22, .4), stone, 0, 5, 0); // footing at the water
    } else { // steel, braced
      for (const x of [-b.w / 2 - 1, b.w / 2 + 1]) add(T, box(4, b.tower, 5, .2), stone, x, b.tower / 2, 0);
      for (let y = b.deck + 8; y < b.tower; y += 14) add(T, box(b.w + 2, 1.4, 2, .1), stone, 0, y, 0);
      for (let y = b.deck + 8; y < b.tower - 10; y += 14) for (const sx of [-1, 1]) { const x = add(T, box(1, 20, 1, .1), stone, 0, y + 7, 0); x.rotation.z = sx * .9 }
      add(T, box(b.w + 6, 6, 8, .3), stone, 0, 3, 0);
    }
    const A = grp(g); A.position.copy(at(sg * b.L, 0, 0)); A.rotation.y = rot; add(A, box(b.w + 12, b.deck + 6, 40, .5), clay(b.stone ? '#a8957a' : '#9a8f80'), 0, (b.deck + 6) / 2, 0);
  }
  // main cables and the hangers
  const cab = [], hang = [];
  for (const s of b.stone ? [-b.w / 2 + 1, -2, 2, b.w / 2 - 1] : [-b.w / 2 - 1, -b.w / 2 + 2, b.w / 2 - 2, b.w / 2 + 1]) {
    const top = b.tower - (b.stone ? 4 : 2), sag = b.deck + 5, H = b.span / 2, pts = [];
    for (let d = -b.L; d <= b.L; d += 8) { let y; const a = Math.abs(d); if (a <= H) y = sag + (top - sag) * (a / H) ** 2; else { const k = (a - H) / b.side; y = top + (b.deck + 6 - top) * (k * .7 + k * k * .3) } pts.push(at(d, s, y)); if (Math.abs(a - H) > 4 && (a < H ? y - prof(b, d) > 2 : true)) hang.push(at(d, s, y), at(d, s, prof(b, d))) }
    for (let i = 1; i < pts.length; i++) cab.push(pts[i - 1], pts[i]);
  }
  const cm = new THREE.LineBasicMaterial({ color: night ? '#c9d2dc' : '#3c3f44' });
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(cab), cm));
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(hang), new THREE.LineBasicMaterial({ color: night ? '#9aa4ae' : '#55595e', transparent: true, opacity: .7 })));
  if (night) { // the necklace lights along the cables
    const L = []; for (let i = 0; i < cab.length; i += 6) L.push(cab[i]);
    const geo2 = new THREE.BufferGeometry().setFromPoints(L); g.add(new THREE.Points(geo2, new THREE.PointsMaterial({ color: '#fff1c4', size: 2.2, sizeAttenuation: true })));
  }
  return g;
}

/* set pieces: [lng, lat, builder, size in metres, measure 'h' or 'w'] */
const PIECES = [
  [-73.97864, 40.75874, (p, n) => SET.ICON.tree(p, n), 24, 'h', 'Rockefeller Center tree'],
  [-73.97880, 40.75852, (p, n) => SET.ICON.rink(p, n), 37, 'w', 'Rockefeller rink'],
  [-73.97446, 40.76789, (p, n) => SET.ICON.rink(p, n), 64, 'w', 'Wollman Rink'],
  [-73.98360, 40.75360, (p, n) => SET.ICON.rink(p, n), 52, 'w', 'Bryant Park rink'],
  [-73.84501, 40.74613, p => SET.ICON.unisphere(p), 43, 'h', 'Unisphere'],
  [-74.04450, 40.68925, p => SET.ICON.liberty(p), 93, 'h', 'Statue of Liberty'],
  [-73.99358, 40.70446, (p, n) => SET.ICON.carousel(p, n), 16, 'w', "Jane's Carousel"],
  [-73.97401, 40.76689, (p, n) => SET.ICON.parkBridge(p, 'gapstow', n), 34, 'w', 'Gapstow Bridge'],
  [-73.97166, 40.77587, (p, n) => SET.ICON.parkBridge(p, 'bow', n), 60, 'w', 'Bow Bridge'],
  [-73.88044, 40.86283, (p, n) => SET.ICON.conservatory(p, n), 27, 'h', 'Enid A. Haupt Conservatory'],
];

export class Landmarks {
  constructor() { this.group = new THREE.Group(); this.night = -1; this.items = [] }
  /* rebuild for the light of this shot (night lights on the tree and the bridges) */
  set(night) {
    const N = night > .5; if (N === this.night) return; this.night = N;
    this.group.clear(); this.items = [];
    BRIDGES.forEach(b => this.group.add(bridge(b, N)));
    // Liberty Island under the statue
    const isl = new THREE.Mesh(new THREE.CircleGeometry(150, 40), clay('#7a8a5e')); isl.rotation.x = -Math.PI / 2; const li = geo(-74.0445, 40.6892); isl.position.set(li.x, .2, li.z); this.group.add(isl);
    for (const [lng, lat, make, size, m, name] of PIECES) {
      const wrap = new THREE.Group(), inner = make(wrap, N); const bx = new THREE.Box3().setFromObject(wrap), sz = new THREE.Vector3(); bx.getSize(sz);
      const k = size / Math.max(.01, m === 'h' ? sz.y : Math.max(sz.x, sz.z)); wrap.scale.setScalar(k);
      const p = geo(lng, lat); wrap.position.set(p.x, 0, p.z); wrap.userData.name = name; wrap.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } });
      this.group.add(wrap); this.items.push(wrap);
    }
  }
  /* turn the set pieces near a spot so their fronts face it */
  face(p, rad = 160) { for (const w of this.items) { const dx = p.x - w.position.x, dz = p.z - w.position.z; if (dx * dx + dz * dz < rad * rad) w.rotation.y = Math.atan2(dx, dz) } }
  near(x, z, rad) { return this.items.filter(w => (w.position.x - x) ** 2 + (w.position.z - z) ** 2 < rad * rad) }
}
