/* Bakes the real city around every route of the trip into small chunks the movie loads:
   building footprints with real heights and colours, streets, parks and water, from Overture Maps (open data, CDLA/ODbL).
   Run from movie/: node bake/bake.mjs   →   ../city/<x>_<y>.json  (one per zoom-14 tile) and ../city/index.json */
import fs from 'fs';
import { PMTiles } from 'pmtiles';
import { VectorTile } from '@mapbox/vector-tile';
import * as PBF from 'pbf';
const Pbf = PBF.default || PBF.PbfReader || PBF.Pbf;

const REL = '2026-11-18.0', U = t => `https://overturemaps-extras-us-west-2.s3.us-west-2.amazonaws.com/tiles/${REL}/${t}.pmtiles`;
const SRC = { b: new PMTiles(U('buildings')), t: new PMTiles(U('transportation')), base: new PMTiles(U('base')) };
const OUT = new URL('../../city/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
export const LAT0 = 40.758, LNG0 = -73.9855, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 110540;
const toM = (lng, lat) => [(lng - LNG0) * KX, -(lat - LAT0) * KZ];

/* ---------- where the trip goes ---------- */
global.window = {}; eval(fs.readFileSync(new URL('../../routes.js', import.meta.url), 'utf8')); eval(fs.readFileSync(new URL('../../trip-data.js', import.meta.url), 'utf8'));
const R = window.NYC_ROUTES, T = window.TRIP;
const pts = []; // [x, z, radius]
const dense = (c, rad, step = 25) => { for (let i = 1; i < c.length; i++) { const a = toM(...c[i - 1]), b = toM(...c[i]), d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / step)); for (let k = 0; k <= n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, rad]) } if (c.length === 1) pts.push([...toM(...c[0]), rad]) };
Object.values(R).forEach(r => r.segs.forEach(s => dense(s.c, s.m === 'walk' ? 260 : 170)));
T.days.forEach(d => d.stops.forEach(s => pts.push([...toM(s.lng, s.lat), 520])));
pts.push([...toM(-73.9584, 40.8155), 400]); // home, near 125 St
// a spatial hash so "is this near the route" is quick
const CELL = 200, H = new Map(); pts.forEach(p => { const r = Math.ceil(p[2] / CELL); const cx = Math.floor(p[0] / CELL), cz = Math.floor(p[1] / CELL); for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const k = (cx + i) + ',' + (cz + j); if (!H.has(k)) H.set(k, []); H.get(k).push(p) } });
const near = (x, z, pad = 0) => { const L = H.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL)); return !!L && L.some(p => (p[0] - x) ** 2 + (p[1] - z) ** 2 < (p[2] + pad) ** 2) };

/* ---------- tiles to fetch ---------- */
const Z = 14, lon2x = (lng, z) => Math.floor((lng + 180) / 360 * 2 ** z), lat2y = (lat, z) => { const r = lat * Math.PI / 180; return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 2 ** z) };
const fromM = (x, z) => [LNG0 + x / KX, LAT0 - z / KZ];
const tiles = new Set(); pts.forEach(p => { const [a, b] = fromM(p[0] - p[2], p[1] + p[2]), [c, d] = fromM(p[0] + p[2], p[1] - p[2]); for (let x = lon2x(a, Z); x <= lon2x(c, Z); x++) for (let y = lat2y(d, Z); y <= lat2y(b, Z); y++) tiles.add(x + '_' + y) });
console.log('tiles', tiles.size);

const tile2lng = (x, z) => x / 2 ** z * 360 - 180, tile2lat = (y, z) => { const n = Math.PI - 2 * Math.PI * y / 2 ** z; return 180 / Math.PI * Math.atan(.5 * (Math.exp(n) - Math.exp(-n))) };
// clip a ring to the tile square so pieces of a building from two tiles meet without overlapping
function clip(ring, e) {
  const edges = [[p => p[0] >= 0, (a, b) => [0, a[1] + (b[1] - a[1]) * (0 - a[0]) / (b[0] - a[0])]], [p => p[0] <= e, (a, b) => [e, a[1] + (b[1] - a[1]) * (e - a[0]) / (b[0] - a[0])]], [p => p[1] >= 0, (a, b) => [a[0] + (b[0] - a[0]) * (0 - a[1]) / (b[1] - a[1]), 0]], [p => p[1] <= e, (a, b) => [a[0] + (b[0] - a[0]) * (e - a[1]) / (b[1] - a[1]), e]]];
  let out = ring; for (const [ins, cut] of edges) { const inp = out; out = []; for (let i = 0; i < inp.length; i++) { const a = inp[(i + inp.length - 1) % inp.length], b = inp[i]; if (ins(b)) { if (!ins(a)) out.push(cut(a, b)); out.push(b) } else if (ins(a)) out.push(cut(a, b)) } if (!out.length) break }
  return out;
}
const q = v => Math.round(v * 2) / 2; // half-metre grid
function ringM(ring, x, y, z, ext) { // tile coords → metres
  return ring.map(p => { const lng = tile2lng(x + p[0] / ext, z), lat = tile2lat(y + p[1] / ext, z); return toM(lng, lat).map(q) });
}
const flat = r => r.flatMap(p => p);
const area = r => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], n = r[(i + 1) % r.length]; a += p[0] * n[1] - n[0] * p[1] } return a / 2 };
async function vt(src, z, x, y) { const t = await src.getZxy(z, x, y); return t && t.data ? new VectorTile(new Pbf(new Uint8Array(t.data))) : null }
const rd = s => [...s.split('_').map(Number)];
const ROADW = { motorway: 16, trunk: 15, primary: 14, secondary: 12, tertiary: 11, residential: 9, living_street: 7, unclassified: 8, service: 5, pedestrian: 6, footway: 3, sidewalk: 2.5, crosswalk: 3, steps: 2.5, cycleway: 2.5, path: 2.5, track: 3 };
const col = c => typeof c === 'string' && /^#?[0-9a-f]{6}$/i.test(c.trim()) ? c.trim().replace(/^#?/, '#').toLowerCase() : '';

const index = []; let total = 0, nb = 0;
const list = [...tiles];
async function one(key) {
  const [x, y] = rd(key), out = { b: [], r: [], w: [], g: [] };
  const B = await vt(SRC.b, Z, x, y);
  if (B) for (const lname of ['building', 'building_part']) {
    const L = B.layers[lname]; if (!L) continue; const ext = L.extent;
    for (let i = 0; i < L.length; i++) {
      const f = L.feature(i), p = f.properties; if (f.type !== 3 || p.is_underground) continue;
      if (lname === 'building' && p.has_parts) continue; // the parts carry the real shape (spires, setbacks)
      const geom = f.loadGeometry();
      for (const ring of geom) {
        const r0 = ring.map(pt => [pt.x, pt.y]); if (area(r0) <= 0) continue; // outer rings only
        const c = clip(r0, ext); if (c.length < 3) continue;
        const m = ringM(c, x, y, Z, ext); const cx = m.reduce((a, p) => a + p[0], 0) / m.length, cz = m.reduce((a, p) => a + p[1], 0) / m.length;
        if (!near(cx, cz)) continue;
        const h = +p.height || (+p.num_floors ? p.num_floors * 3.4 : 0) || 9, mh = +p.min_height || (+p.min_floor ? p.min_floor * 3.4 : 0);
        out.b.push([Math.round(h * 10) / 10, Math.round(mh * 10) / 10, col(p.facade_color), col(p.roof_color), p.roof_shape || '', p.class || p.subtype || '', p['@name'] || '', flat(m)]); nb++;
      }
    }
  }
  const Tt = await vt(SRC.t, Z, x, y), S = Tt && Tt.layers.segment;
  if (S) { const ext = S.extent; for (let i = 0; i < S.length; i++) { const f = S.feature(i), p = f.properties; if (f.type !== 2) continue; const cls = p.subtype === 'rail' ? 'rail' : p.class; if (!ROADW[cls] && cls !== 'rail') continue; for (const line of f.loadGeometry()) { const m = ringM(line.map(pt => [pt.x, pt.y]), x, y, Z, ext); if (!m.some(pt => near(pt[0], pt[1], 60))) continue; out.r.push([cls, p['@name'] || '', flat(m)]) } } }
  if (!out.b.length && !out.r.length && !out.w.length && !out.g.length) return;
  const s = JSON.stringify(out); total += s.length; fs.writeFileSync(OUT + key + '.json', s);
  const [w, n] = [tile2lng(x, Z), tile2lat(y, Z)], [e, so] = [tile2lng(x + 1, Z), tile2lat(y + 1, Z)];
  index.push([key, ...toM(w, n).map(Math.round), ...toM(e, so).map(Math.round), out.b.length]);
}
async function baseOne(key) {
  const [x, y] = rd(key), out = { b: [], r: [], w: [], g: [] };
  // base layers are at zoom 13: take the parent tile, keep what falls near this tile's part of the route
  const bz = await vt(SRC.base, 13, x, y);
  if (bz) for (const [lname, kind] of [['water', 'w'], ['land_use', 'g'], ['land_cover', 'g'], ['land', 'g']]) {
    const L = bz.layers[lname]; if (!L) continue; const ext = L.extent;
    for (let i = 0; i < L.length; i++) {
      const f = L.feature(i), p = f.properties; if (f.type !== 3) continue;
      let k = kind; const cl = String(p.class || p.subtype || '');
      if (kind === 'g') { if (/park|garden|grass|forest|wood|meadow|recreation_ground|pitch|cemetery|golf|zoo|tree|shrub|playground|nature_reserve/.test(cl)) k = /pitch|playground/.test(cl) ? 'p' : 'g'; else if (/pier|plaza|pedestrian/.test(cl)) k = 'z'; else continue }
      const rings = f.loadGeometry().map(rg => clip(rg.map(pt => [pt.x, pt.y]), ext)).filter(rg => rg.length > 2).map(rg => ringM(rg, x, y, 13, ext));
      if (!rings.length) continue;
      if (!rings.some(rg => rg.some(pt => near(pt[0], pt[1], 400)) || rg.length > 4 && near(rg.reduce((a, b) => a + b[0], 0) / rg.length, rg.reduce((a, b) => a + b[1], 0) / rg.length, 400))) continue;
      // keep rings together: outer rings followed by their holes (negative area)
      out[k === 'w' ? 'w' : 'g'].push([k, cl, rings.map(flat)]);
    }
  }
  if (!out.w.length && !out.g.length) return;
  const s = JSON.stringify(out); total += s.length; fs.writeFileSync(OUT + 'g' + key + '.json', s);
  const [w, n] = [tile2lng(x, 13), tile2lat(y, 13)], [e, so] = [tile2lng(x + 1, 13), tile2lat(y + 1, 13)];
  index.push(['g' + key, ...toM(w, n).map(Math.round), ...toM(e, so).map(Math.round), 0]);
}
let done = 0; const queue = [...list];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) { const k = queue.shift(); try { await one(k) } catch (e) { console.log('fail', k, e.message); queue.push(k) } if (++done % 10 === 0) console.log(done, '/', list.length, (total / 1e6).toFixed(1) + 'MB', nb, 'buildings') } }));
const parents = [...new Set(list.map(k => { const [x, y] = rd(k); return (x >> 1) + '_' + (y >> 1) }))];
for (const k of parents) { try { await baseOne(k) } catch (e) { console.log('base fail', k, e.message) } }
fs.writeFileSync(OUT + 'index.json', JSON.stringify({ rel: REL, lat0: LAT0, lng0: LNG0, kx: KX, kz: KZ, tiles: index }));
console.log('done', index.length, 'chunks', (total / 1e6).toFixed(1) + 'MB', nb, 'buildings');
