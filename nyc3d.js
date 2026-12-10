/* Shared map and place helpers: a 3D night city like the reel (dark streets, lit windows, glowing gold route),
   a clean day style, numbered gold pins, and Wikipedia photos and summaries for any place. */
window.NYC3D = (() => {
  const SRC = 'https://tiles.openfreemap.org/planet';
  const ATTR = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
  const EMPTY = { type: 'FeatureCollection', features: [] };
  const BOUNDS = [[-74.30, 40.47], [-73.65, 40.95]];
  const BEARING = 29; // Manhattan's grid, uptown at the top

  // window texture for the night buildings: dark facade, some windows lit warm
  function windows() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    g.fillStyle = '#121a30'; g.fillRect(0, 0, 64, 64);
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let y = 3; y < 64; y += 8) for (let x = 2; x < 64; x += 6) {
      const v = r();
      g.fillStyle = v > .66 ? `rgba(255,${190 + (r() * 50 | 0)},${100 + (r() * 70 | 0)},${.7 + r() * .3})` : v > .5 ? '#33406a' : '#1a2340';
      g.fillRect(x, y, 3, 4);
    }
    return g.getImageData(0, 0, 64, 64);
  }
  const nm = ['coalesce', ['get', 'name:en'], ['get', 'name']];
  const night = {
    version: 8, name: 'NYC night',
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: { omt: { type: 'vector', url: SRC, attribution: ATTR } },
    light: { anchor: 'map', color: '#ffe3b8', intensity: .38, position: [1.3, 200, 35] },
    sky: { 'sky-color': '#0a1022', 'horizon-color': '#24345e', 'fog-color': '#0b1226', 'sky-horizon-blend': .6, 'horizon-fog-blend': .7, 'fog-ground-blend': .55 },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': '#0d1427' } },
      { id: 'green', type: 'fill', source: 'omt', 'source-layer': 'park', paint: { 'fill-color': '#0f2120', 'fill-opacity': .9 } },
      { id: 'cover', type: 'fill', source: 'omt', 'source-layer': 'landcover', filter: ['in', ['get', 'class'], ['literal', ['grass', 'wood']]], paint: { 'fill-color': '#0f2120' } },
      { id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: { 'fill-color': '#050913' } },
      { id: 'minor', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ['in', ['get', 'class'], ['literal', ['minor', 'service', 'tertiary', 'path']]], paint: { 'line-color': '#2a3556', 'line-width': ['interpolate', ['linear'], ['zoom'], 12, .3, 16, 2.2, 18, 5] } },
      { id: 'major-glow', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ['in', ['get', 'class'], ['literal', ['primary', 'secondary', 'trunk', 'motorway']]], paint: { 'line-color': '#e0a640', 'line-opacity': .22, 'line-blur': 5, 'line-width': ['interpolate', ['linear'], ['zoom'], 11, 2, 16, 14] } },
      { id: 'major', type: 'line', source: 'omt', 'source-layer': 'transportation', filter: ['in', ['get', 'class'], ['literal', ['primary', 'secondary', 'trunk', 'motorway']]], paint: { 'line-color': '#b98b3c', 'line-width': ['interpolate', ['linear'], ['zoom'], 11, .5, 16, 3.5] } },
      { id: 'buildings', type: 'fill-extrusion', source: 'omt', 'source-layer': 'building', minzoom: 13, paint: {
        'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 10], 0, '#1b2440', 30, '#222d4f', 90, '#2d3c68', 200, '#3b4f86', 400, '#5068a8'],
        'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 13, 0, 14, ['coalesce', ['get', 'render_height'], 10]],
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': .88, 'fill-extrusion-vertical-gradient': true } },
      { id: 'streets', type: 'symbol', source: 'omt', 'source-layer': 'transportation_name', minzoom: 14.5, layout: { 'symbol-placement': 'line', 'text-field': nm, 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-max-angle': 30 }, paint: { 'text-color': '#c9b27a', 'text-halo-color': '#0d1427', 'text-halo-width': 1.6 } },
      { id: 'pois', type: 'symbol', source: 'omt', 'source-layer': 'poi', minzoom: 15.5, filter: ['in', ['get', 'class'], ['literal', ['museum', 'theatre', 'attraction', 'park', 'monument']]], layout: { 'text-field': nm, 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-max-width': 9, 'text-optional': true }, paint: { 'text-color': '#e6d7ab', 'text-halo-color': '#0d1427', 'text-halo-width': 1.6 } },
      { id: 'hood', type: 'symbol', source: 'omt', 'source-layer': 'place', filter: ['in', ['get', 'class'], ['literal', ['suburb', 'neighbourhood', 'quarter']]], layout: { 'text-field': nm, 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-transform': 'uppercase', 'text-letter-spacing': .12, 'text-max-width': 8 }, paint: { 'text-color': '#93a3cf', 'text-halo-color': '#0d1427', 'text-halo-width': 1.6 } }
    ]
  };
  const style = kind => kind === 'night' ? night : 'https://tiles.openfreemap.org/styles/liberty';

  function prep(map) {
    map.on('styleimagemissing', e => { if (e.id === 'nyc-win' && !map.hasImage('nyc-win')) map.addImage('nyc-win', windows(), { pixelRatio: 1 }) });
  }
  // gold route like the reel; per-day colour kept in a thinner core line
  function routeLayers(map, isNight) {
    if (map.getSource('nyc-routes')) return;
    map.addSource('nyc-routes', { type: 'geojson', data: EMPTY });
    map.addSource('nyc-leg', { type: 'geojson', data: EMPTY });
    const lay = { 'line-join': 'round', 'line-cap': 'round' };
    const notHome = ['!', ['in', ['get', 'k'], ['literal', ['home', 'homewalk']]]];
    map.addLayer({ id: 'r-glow', type: 'line', source: 'nyc-routes', filter: notHome, layout: lay, paint: { 'line-color': isNight ? '#ffc23d' : ['get', 'c'], 'line-width': isNight ? 16 : 11, 'line-blur': isNight ? 11 : 7, 'line-opacity': isNight ? .38 : .22 } });
    map.addLayer({ id: 'r-guess', type: 'line', source: 'nyc-routes', filter: ['==', ['get', 'k'], 'guess'], layout: lay, paint: { 'line-color': isNight ? ['case', ['==', ['get', 'one'], 1], '#ffd968', ['get', 'c']] : ['get', 'c'], 'line-width': 2.5, 'line-dasharray': [2, 2], 'line-opacity': .7 } });
    map.addLayer({ id: 'r-home', type: 'line', source: 'nyc-routes', filter: ['==', ['get', 'k'], 'home'], layout: lay, paint: { 'line-color': ['get', 'c'], 'line-width': 2.5, 'line-dasharray': [1, 2.5], 'line-opacity': .6 } });
    map.addLayer({ id: 'r-ride-case', type: 'line', source: 'nyc-routes', filter: ['==', ['get', 'k'], 'ride'], layout: lay, paint: { 'line-color': isNight ? '#0d1427' : '#fff', 'line-width': ['case', ['==', ['get', 'one'], 1], 9, 6], 'line-opacity': ['case', ['==', ['get', 'h'], 1], .5, 1] } });
    map.addLayer({ id: 'r-ride', type: 'line', source: 'nyc-routes', filter: ['==', ['get', 'k'], 'ride'], layout: lay, paint: { 'line-color': ['get', 'lc'], 'line-width': ['case', ['==', ['get', 'one'], 1], 5.5, 3.5], 'line-opacity': ['case', ['==', ['get', 'h'], 1], .55, 1] } });
    map.addLayer({ id: 'r-walk', type: 'line', source: 'nyc-routes', filter: ['in', ['get', 'k'], ['literal', ['walk', 'homewalk']]], layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': isNight ? ['case', ['==', ['get', 'one'], 1], '#ffe9a6', ['get', 'c']] : ['get', 'c'], 'line-width': ['case', ['==', ['get', 'one'], 1], 5, 3.5], 'line-dasharray': [0, 1.7], 'line-opacity': ['case', ['==', ['get', 'k'], 'homewalk'], .6, 1] } });
    map.addLayer({ id: 'r-line', type: 'symbol', source: 'nyc-routes', filter: ['all', ['==', ['get', 'k'], 'ride'], ['!=', ['get', 'line'], '']], minzoom: 11.5, layout: { 'symbol-placement': 'line', 'symbol-spacing': 260, 'text-field': ['get', 'line'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-keep-upright': true, 'text-rotation-alignment': 'viewport' }, paint: { 'text-color': ['get', 'tc'], 'text-halo-color': ['get', 'lc'], 'text-halo-width': 5 } });
    map.addLayer({ id: 'leg-glow', type: 'line', source: 'nyc-leg', layout: lay, paint: { 'line-color': '#ffcc33', 'line-width': 24, 'line-blur': 13, 'line-opacity': .6 } });
    map.addLayer({ id: 'leg-ride', type: 'line', source: 'nyc-leg', filter: ['==', ['get', 'k'], 'ride'], layout: lay, paint: { 'line-color': ['get', 'lc'], 'line-width': 8 } });
    map.addLayer({ id: 'leg-walk', type: 'line', source: 'nyc-leg', filter: ['in', ['get', 'k'], ['literal', ['walk', 'homewalk']]], layout: lay, paint: { 'line-color': '#fff6d6', 'line-width': 7, 'line-dasharray': [0, 1.6] } });
    map.addLayer({ id: 'leg-guess', type: 'line', source: 'nyc-leg', filter: ['in', ['get', 'k'], ['literal', ['guess', 'home']]], layout: lay, paint: { 'line-color': '#fff1b8', 'line-width': 3, 'line-dasharray': [2, 2] } });
    map.addSource('nyc-trail', { type: 'geojson', data: EMPTY });
    map.addLayer({ id: 'trail-glow', type: 'line', source: 'nyc-trail', layout: lay, paint: { 'line-color': '#ffcc33', 'line-width': 16, 'line-blur': 9, 'line-opacity': .55 } });
    map.addLayer({ id: 'trail-core', type: 'line', source: 'nyc-trail', layout: lay, paint: { 'line-color': '#fff3c4', 'line-width': 4.5 } });
    map.addSource('nyc-dot', { type: 'geojson', data: EMPTY });
    map.addLayer({ id: 'dot-halo', type: 'circle', source: 'nyc-dot', paint: { 'circle-radius': 16, 'circle-color': '#ffcc33', 'circle-opacity': .35, 'circle-blur': .6 } });
    map.addLayer({ id: 'dot', type: 'circle', source: 'nyc-dot', paint: { 'circle-radius': 7, 'circle-color': '#fff', 'circle-stroke-color': '#f7a600', 'circle-stroke-width': 3 } });
  }
  const line = (pts, props) => ({ type: 'Feature', properties: props, geometry: { type: 'LineString', coordinates: pts.map(p => [p.lng, p.lat]) } });
  function setData(map, id, feats) { const s = map.getSource(id); if (s) s.setData({ type: 'FeatureCollection', features: feats }) }

  // numbered gold pin with a little tail, like the reel
  function pin(label, opts = {}) {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'gpin' + (opts.cls ? ' ' + opts.cls : '');
    el.innerHTML = `<span class="gpin-dot" style="${opts.bg ? `background:${opts.bg};color:${opts.fg || '#111'}` : ''}">${label}</span><span class="gpin-tail"></span>`;
    if (opts.title) el.setAttribute('aria-label', opts.title);
    return el;
  }
  const PIN_CSS = `.gpin{border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;cursor:pointer;filter:drop-shadow(0 3px 6px rgba(0,0,0,.5))}
  .gpin-dot{display:grid;place-items:center;min-width:30px;height:30px;padding:0 6px;border-radius:99px;background:#f7c948;color:#111;font:800 15px/1 "Helvetica Neue",Helvetica,Inter,Arial,sans-serif;border:2.5px solid #fff4cf}
  .gpin-tail{width:3px;height:12px;background:linear-gradient(#fff4cf,rgba(255,244,207,0))}
  .gpin.cur .gpin-dot{transform:scale(1.25);box-shadow:0 0 0 6px rgba(247,201,72,.35),0 0 26px 8px rgba(247,201,72,.55)}
  .gpin.done .gpin-dot{opacity:.5}
  .gpin.dim{opacity:.35}
  .gpin.home .gpin-dot{background:#0b0b0b;border-color:#fccc0a;width:36px;height:36px;border-radius:9px;padding:0}
  .gpin.ring .gpin-dot{background:rgba(0,0,0,.55);border:3px dashed #fccc0a;min-width:24px;height:24px}
  @media(prefers-reduced-motion:no-preference){.gpin.cur .gpin-dot{animation:gp 1.8s ease-in-out infinite}}
  @keyframes gp{50%{box-shadow:0 0 0 10px rgba(247,201,72,.12),0 0 34px 12px rgba(247,201,72,.4)}}`;
  const HOUSE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="#fff"/></svg>';

  // Wikipedia photo + summary, cached for the session
  async function wiki(title) {
    if (!title) return null;
    const k = 'wk:' + title;
    try { const c = sessionStorage.getItem(k); if (c) return JSON.parse(c) } catch (e) { }
    try {
      const r = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + title.replace(/ /g, '_'));
      if (!r.ok) return null;
      const j = await r.json();
      const o = { title: j.title, extract: j.extract || '', thumb: j.thumbnail?.source || '', img: j.originalimage?.source || j.thumbnail?.source || '', url: j.content_urls?.desktop?.page || '' };
      try { sessionStorage.setItem(k, JSON.stringify(o)) } catch (e) { }
      return o;
    } catch (e) { return null }
  }
  const links = s => ({
    maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name + ', New York')}`,
    photos: `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(s.name + ' New York')}`,
    dir: (f, mode) => f ? `https://www.google.com/maps/dir/?api=1&origin=${f.lat},${f.lng}&destination=${s.lat},${s.lng}&travelmode=${mode === 'walk' ? 'walking' : 'transit'}` : `https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`
  });

  /* ---------- real routes: walking follows the streets (OSRM foot), longer hops ride the actual subway lines (Transitous / MOTIS) ---------- */
  const RK = 'nyc-route-v4'; let RC = {}; try { ['nyc-route-v1', 'nyc-route-v2', 'nyc-route-v3'].forEach(k => localStorage.removeItem(k)); RC = Object.assign({}, window.NYC_ROUTES || {}, JSON.parse(localStorage.getItem(RK) || '{}')) } catch (e) { RC = Object.assign({}, window.NYC_ROUTES || {}) }
  const hv = (a, b) => { const R = 6371, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng); const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)) };
  const rk = (a, b) => [a.lat, a.lng, b.lat, b.lng].map(x => (+x).toFixed(4)).join(',');
  const cLen = c => { let k = 0; for (let i = 1; i < c.length; i++)k += hv({ lng: c[i - 1][0], lat: c[i - 1][1] }, { lng: c[i][0], lat: c[i][1] }); return k };
  function decode(str, prec) {
    const f = 10 ** (prec || 5), out = []; let i = 0, lat = 0, lng = 0;
    while (i < str.length) {
      for (let k = 0; k < 2; k++) { let r = 0, m = 1, b; do { b = str.charCodeAt(i++) - 63; r += (b & 31) * m; m *= 32 } while (b >= 32); const d = r % 2 ? -(r + 1) / 2 : r / 2; if (k) lng += d; else lat += d }
      out.push([+(lng / f).toFixed(5), +(lat / f).toFixed(5)]);
    }
    return out;
  }
  const MODE = { WALK: 'walk', SUBWAY: 'subway', BUS: 'bus', FERRY: 'ferry', RAIL: 'train', REGIONAL_RAIL: 'train', TRAM: 'tram', COACH: 'bus' };
  async function walkRoute(a, b) {
    const r = await fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/foot/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`);
    if (!r.ok) throw new Error('walk ' + r.status);
    const j = await r.json(), ro = j.routes && j.routes[0]; if (!ro) throw new Error('no walk');
    const c = ro.geometry.coordinates.map(p => [+p[0].toFixed(5), +p[1].toFixed(5)]), km = ro.distance / 1000;
    return { mode: 'walk', t: Math.max(1, km / 4.8 * 60), km, walkKm: km, segs: [{ m: 'walk', c, km }] };
  }
  // the nearest subway station to a point, from Transitous's own stop list
  async function nearSub(p) {
    const d = .01, r = await fetch(`https://api.transitous.org/api/v1/map/stops?min=${p.lat - d},${p.lng - d * 1.3}&max=${p.lat + d},${p.lng + d * 1.3}`);
    if (!r.ok) return null;
    const s = (await r.json()).filter(x => (x.modes || []).includes('SUBWAY')).map(x => ({ lat: x.lat, lng: x.lon, name: x.name, id: String(x.stopId).replace(/(NYCSubway_[A-Z0-9]+?)[NS]$/, '$1') })).sort((x, y) => hv(p, x) - hv(p, y));
    return s[0] || null;
  }
  const toSegs = it => it.legs.map(l => {
    const g = l.legGeometry || {}, c = g.points ? decode(g.points, g.precision) : [[l.from.lon, l.from.lat], [l.to.lon, l.to.lat]];
    const m = MODE[l.mode] || 'subway';
    return { m, c: c.length > 1 ? c : [[l.from.lon, l.from.lat], [l.to.lon, l.to.lat]], km: cLen(c), t: l.duration / 60, line: l.routeShortName || '', ag: l.agencyName || '', col: l.routeColor ? '#' + l.routeColor : '#7c858c', tc: l.routeTextColor ? '#' + l.routeTextColor : '#fff', from: l.from.name, to: l.to.name, stops: (l.intermediateStops || []).length + 1 };
  }).filter(x => x.m !== 'walk' || x.km > .02);
  const pack = (segs, t) => ({ mode: 'subway', t, km: segs.reduce((s, x) => s + x.km, 0), walkKm: segs.filter(x => x.m === 'walk').reduce((s, x) => s + x.km, 0), segs });
  async function transitRoute(a, b, when) {
    // subway and walking only: no buses, ferries or commuter rail
    const plan = async (from, to) => {
      const r = await fetch(`https://api.transitous.org/api/v1/plan?fromPlace=${encodeURIComponent(from)}&toPlace=${encodeURIComponent(to)}${when ? '&time=' + encodeURIComponent(when) : ''}&transitModes=SUBWAY&maxPreTransitTime=2400&maxPostTransitTime=2400`);
      if (!r.ok) throw new Error('transit ' + r.status);
      const its = ((await r.json()).itineraries || []).filter(it => it.legs.some(l => l.mode !== 'WALK') && it.legs.every(l => l.mode === 'WALK' || (l.mode === 'SUBWAY' && !NOTMTA(l.agencyName, l.routeShortName))));
      const score = it => it.duration / 60 + 5 * it.legs.filter(l => l.mode !== 'WALK').length;
      return its.length ? its.reduce((x, y) => score(y) < score(x) ? y : x) : null;
    };
    const it = await plan(`${a.lat},${a.lng}`, `${b.lat},${b.lng}`);
    const wmin = l => l && l.mode === 'WALK' ? l.duration / 60 : 0;
    let best = it ? pack(toSegs(it), it.duration / 60 + 3) : null;
    // the router sometimes cannot reach the station around the corner on foot and sends you on a 35-minute walk:
    // then start (or end) at the nearest station ourselves and walk to it on the street network
    if (!it || wmin(it.legs[0]) > 12 || wmin(it.legs[it.legs.length - 1]) > 12) {
      try {
        const [sa, sb] = await Promise.all([nearSub(a), nearSub(b)]);
        const useA = sa && hv(a, sa) < .9 && (!it || wmin(it.legs[0]) > 12), useB = sb && hv(b, sb) < .9 && (!it || wmin(it.legs[it.legs.length - 1]) > 12);
        if (useA || useB) {
          const mid = await plan(useA ? sa.id : `${a.lat},${a.lng}`, useB ? sb.id : `${b.lat},${b.lng}`);
          if (mid) {
            const wa = useA ? await walkRoute(a, sa) : null, wb = useB ? await walkRoute(sb, b) : null;
            const segs = [...(wa ? wa.segs : []), ...toSegs(mid), ...(wb ? wb.segs : [])];
            const alt = pack(segs, (wa ? wa.t : 0) + mid.duration / 60 + (wb ? wb.t : 0) + 3);
            if (!best || alt.t < best.t) best = alt;
          }
        }
      } catch (e) { }
    }
    if (!best) { if (hv(a, b) * 1.3 < 6) return walkRoute(a, b); throw new Error('no subway') }
    return best;
  }
  const WALK_KM = 1.8;
  // PATH trains to New Jersey count as SUBWAY in the feed; we only ride the MTA subway
  function NOTMTA(ag, line) { return /PATH|Port Authority/i.test(ag || '') || ['YEL', 'RED', 'BLU', 'GRN'].includes(line) }
  const longEnds = r => r.mode === 'subway' && [r.segs[0], r.segs[r.segs.length - 1]].some(g => g.m === 'walk' && g.km > 1);
  const valid = r => r && r.segs && r.segs.every(g => g.m === 'walk' || (g.m === 'subway' && !NOTMTA(g.ag, g.line))) && !(r.mode === 'walk' && r.km > 6) && (r.v >= 5 || !longEnds(r));
  function cached(a, b) { const r = a && b ? RC[rk(a, b)] : null; return valid(r) ? r : null }
  /* one leg between two points: the real route when we have it, otherwise an estimate (and the real one is fetched in the background) */
  function leg(a, b) {
    const r = cached(a, b);
    if (r) return { km: r.km, mode: r.mode, t: r.t, w: r.walkKm, r, a, b };
    const km = hv(a, b) * 1.3;
    return km <= WALK_KM ? { km, mode: 'walk', t: km / 4.8 * 60, w: km, a, b } : { km, mode: 'subway', t: 16 + km / 25 * 60, w: .8, a, b };
  }
  const Q = [], busy = new Set(), FAIL = {}, subs = []; let running = 0, nt = null;
  function want(a, b, when) { const k = rk(a, b); if (valid(RC[k]) || busy.has(k) || FAIL[k]) return; busy.add(k); Q.push({ k, a, b, when }); pump() }
  async function pump() {
    if (running >= 3 || !Q.length) return; running++;
    const j = Q.shift();
    try {
      const km = hv(j.a, j.b) * 1.3;
      RC[j.k] = km <= WALK_KM ? await walkRoute(j.a, j.b) : await transitRoute(j.a, j.b, j.when); RC[j.k].v = 5;
      try { localStorage.setItem(RK, JSON.stringify(RC)) } catch (e) { }
      clearTimeout(nt); nt = setTimeout(() => subs.forEach(f => f()), 500);
    } catch (e) { FAIL[j.k] = 1 }
    busy.delete(j.k); running--; setTimeout(pump, 150);
  }
  const onRoutes = f => subs.push(f);
  const pending = () => Q.length + running;
  const nyTime = (date, mins) => { const p = n => String(n).padStart(2, '0'); const m = Math.min(Math.round(mins), 23 * 60 + 50); return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}T${p(Math.floor(m / 60))}:${p(m % 60)}:00-05:00` };
  /* map features for one leg: walking pieces as dotted lines, rides as solid lines in the subway line's own colour */
  function legFeats(l, props) {
    if (!l) return [];
    if (!l.r) return [line([l.a, l.b], { ...props, k: props.k === 'home' ? 'home' : 'guess', guess: 1 })];
    return l.r.segs.map(g => ({ type: 'Feature', properties: { ...props, k: g.m === 'walk' ? (props.k === 'home' ? 'homewalk' : 'walk') : 'ride', lc: g.col || '#7c858c', tc: g.tc || '#fff', line: g.line || '' }, geometry: { type: 'LineString', coordinates: g.c } }));
  }
  const legCoords = l => !l ? [] : l.r ? l.r.segs.flatMap(g => g.c) : [[l.a.lng, l.a.lat], [l.b.lng, l.b.lat]];
  /* plain-English directions for a leg: "Walk 0.4 mi · 1 train 137 St to Times Sq (8 stops) · walk 3 min" */
  function legSteps(l) {
    if (!l || !l.r) return null;
    return l.r.segs.filter((g, i, A) => g.m !== 'walk' || A.length === 1 || g.km > .16).map(g => g.m === 'walk' ? { m: 'walk', txt: `Walk ${Math.max(1, Math.round(g.km / 4.8 * 60))} min` } : { m: g.m, line: g.line, col: g.col, tc: g.tc, txt: `${g.from} to ${g.to}${g.stops ? `, ${g.stops} ${g.stops === 1 ? 'stop' : 'stops'}` : ''}` });
  }
  function stepsHTML(l, esc) {
    const st = legSteps(l); if (!st) return '';
    return '<span class="lsteps">' + st.map(x => x.m === 'walk' ? `<span class="lw">🚶 ${esc(x.txt)}</span>` : `<span class="lr"><i class="lb" style="background:${x.col};color:${x.tc}">${esc(x.line || (x.m === 'ferry' ? '⛴' : 'M'))}</i>${esc(x.txt)}</span>`).join('<span class="la" aria-hidden="true">›</span>') + '</span>';
  }
  /* Bird's-eye trip between stops: the three of you as small avatars moving along the real path and leaving a glowing trail.
     On walks you stop for a few seconds at every only-in-NYC spot you pass. */
  const COLORS = ['#f7c948', '#ee352e', '#2f6fdb'], INK = ['#111', '#fff', '#fff'];
  const inits = ppl => {
    const n = (ppl && ppl.length ? ppl : ['You', 'Friend 2', 'Friend 3']).slice(0, 3).map(x => String(x).trim() || '?');
    return n.map((x, i) => { const f = x[0].toUpperCase(); return n.some((o, j) => j !== i && o[0].toUpperCase() === f) ? f + x[x.length - 1].toUpperCase() : f });
  };
  const e2 = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TRIO_CSS = `.trio{position:relative;width:96px;height:40px;pointer-events:none}
.trio .ring{position:absolute;left:50%;top:50%;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;background:radial-gradient(#ffcc3355,#ffcc3300 68%);animation:tpulse 1.8s ease-out infinite}
.trio.pause .ring{width:110px;height:110px;margin:-55px 0 0 -55px;background:radial-gradient(#ffcc3399,#ffcc3300 68%)}
.trio .ppl,.trio .veh{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;transition:opacity .35s}
.trio .ppl b{display:grid;place-items:center;width:30px;height:30px;margin-left:-7px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 3px 10px #0009;font:800 11.5px/1 Helvetica,Arial,sans-serif;letter-spacing:-.02em}
.trio .ppl b:first-child{margin-left:0}
.trio.walk .ppl b{animation:thop .55s ease-in-out infinite alternate;animation-delay:var(--d)}
.trio.pause .ppl b{animation:none}
.trio .veh{opacity:0;gap:7px;padding:4px 11px 4px 4px;border-radius:99px;background:var(--lc,#7c858c);border:2.5px solid #fff;box-shadow:0 3px 12px #0009}
.trio .veh i{display:grid;place-items:center;min-width:26px;height:26px;padding:0 5px;border-radius:13px;background:#fff;color:#111;font:800 14px/1 Helvetica,Arial,sans-serif;font-style:normal}
.trio .veh u{display:block;width:9px;height:9px;border-radius:50%;border:1.5px solid #fff;text-decoration:none}
.trio.ride .ppl{opacity:0}.trio.ride .veh{opacity:1}
.tarrow{color:#f7c948;filter:drop-shadow(0 3px 6px #000b);pointer-events:none}.tarrow svg{display:block}
.trio .tlab i.lb2{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 4px;margin-right:6px;border-radius:10px;font-style:normal;font-size:12px;vertical-align:middle}
.trio .tlab{position:absolute;left:50%;bottom:calc(100% + 18px);transform:translateX(-50%);white-space:nowrap;display:flex;align-items:center;background:#0e1424e6;color:#fff;font:700 13px/1 Helvetica,Arial,sans-serif;padding:7px 11px;border-radius:99px;border:1px solid #f7c94866;box-shadow:0 4px 14px #0006}
.trio.pause .tlab{background:#f7c948;color:#111;border-color:#f7c948}
@keyframes thop{from{transform:translateY(0)}to{transform:translateY(-3px)}}
@keyframes tpulse{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.15);opacity:0}}
.spotpop{z-index:6}
.spotpop .sveg{color:#8fe3a9 !important;margin-top:6px !important}
.spotpop .maplibregl-popup-content{background:#0e1424;color:#fff;padding:0;overflow:hidden;width:250px;max-width:none;border:2px solid #f7c948;border-radius:12px;box-shadow:0 10px 30px #000a}
.spotpop.maplibregl-popup-anchor-bottom .maplibregl-popup-tip{border-top-color:#f7c948}
.spotpop.maplibregl-popup-anchor-top .maplibregl-popup-tip{border-bottom-color:#f7c948}
.spotpop .sth{height:0;background:#1b2440 center/cover no-repeat;transition:height .3s}
.spotpop .sth.on{height:120px}
.spotpop .in{padding:10px 13px 12px;font:14px/1.4 Helvetica,Arial,sans-serif}
.spotpop .in small{display:block;color:#f7c948;font-weight:800;font-size:11px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:3px}
.spotpop .in b{display:block;font-size:17px;line-height:1.2;margin-bottom:4px;color:#fff}
.spotpop .in p{margin:0;color:#d5dbea}
@media(prefers-reduced-motion:reduce){.trio *{animation:none!important}}`;
  let tok = 0, trioMk = null, arrowMk = null, spotPop = null, tmap = null;
  let PACE = +(localStorage.getItem('nyc-pace') || 1) || 1;
  const pace = v => { if (v) { PACE = v; try { localStorage.setItem('nyc-pace', v) } catch (e) { } } return PACE };
  const dropTrio = () => { if (arrowMk) { arrowMk.remove(); arrowMk = null } if (trioMk) { trioMk.remove(); trioMk = null } if (spotPop) { spotPop.remove(); spotPop = null } };
  const clearTrail = () => { if (tmap && tmap.getSource('nyc-trail')) setData(tmap, 'nyc-trail', []) };
  function travel(map, l, dest, cb, opts) {
    opts = opts || {}; const my = ++tok, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    dropTrio(); clearTrail(); tmap = map;
    const finish = () => { if (my !== tok) return; if (cb) map.once('moveend', () => { if (my === tok) cb() }); if (reduce) map.jumpTo(dest); else map.easeTo({ ...dest, duration: 1600 }); setTimeout(() => { if (my === tok) dropTrio() }, 1700) };
    if (!l || reduce) { finish(); return }
    const segs = l.r ? l.r.segs : [{ m: l.mode === 'walk' ? 'walk' : 'subway', c: [[l.a.lng, l.a.lat], [l.b.lng, l.b.lat]], line: '', col: '#7c858c', tc: '#fff', to: '' }];
    // one path; a train ride is sped up so it does not drag, walking runs at an easy pace
    const P = [], W = [0], S = []; let w = 0;
    segs.forEach((g, si) => g.c.forEach((p, j) => {
      if (P.length) { const q = P[P.length - 1], km = hv({ lng: q[0], lat: q[1] }, { lng: p[0], lat: p[1] }); if (km < .002 && j) return; w += km * (g.m === 'walk' ? 1 : .12); W.push(w) }
      P.push(p); S.push(si);
    }));
    if (P.length < 2 || w <= 0) { finish(); return }
    const dur = Math.max(6000, Math.min(22000, 4500 + w * 12000)), who = opts.to || '';
    // spots to stop at: where on the path each one comes closest
    const stops = (opts.spots || []).map(s => { let bi = 0, bd = 1e9; P.forEach((p, i) => { if (segs[S[i]].m !== 'walk') return; const d = hv({ lng: p[0], lat: p[1] }, s); if (d < bd) { bd = d; bi = i } }); return { s, t: W[bi] } }).filter(x => x.t > w * .03 && x.t < w * .97).sort((a, b) => a.t - b.t);
    const el = document.createElement('div'); el.className = 'trio walk';
    el.innerHTML = '<div class="ring"></div><div class="tlab"></div>';
    const ar = document.createElement('div'); ar.className = 'tarrow';
    ar.innerHTML = '<svg viewBox="0 0 40 40" width="46" height="46" aria-hidden="true"><path d="M20 3 L34 35 L20 27.5 L6 35 Z" fill="currentColor" stroke="#111" stroke-width="2.6" stroke-linejoin="round"/></svg>';
    trioMk = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(P[0]).addTo(map);
    arrowMk = new maplibregl.Marker({ element: ar, anchor: 'center', rotationAlignment: 'map', pitchAlignment: 'map' }).setLngLat(P[0]).addTo(map);
    const lab = el.querySelector('.tlab');
    let rot = null;
    let curSeg = -1;
    const segLabel = si => { const g = segs[si], mins = Math.max(1, Math.round(g.t || g.km / 4.8 * 60)); return g.m !== 'walk' ? `<i class="lb2" style="background:${g.col};color:${g.tc || '#fff'}">${e2(g.line || 'M')}</i>${g.m === 'subway' ? 'Subway' : 'Train'} to ${e2(g.to || who)}${g.stops ? ` · ${g.stops} stops` : ''}` : `🚶 Walking ${mins} min${si === segs.length - 1 && who ? ' to ' + e2(who) : ''}` };
    const setSeg = si => {
      if (si === curSeg) return; curSeg = si; const g = segs[si], ride = g.m !== 'walk';
      el.classList.toggle('ride', ride); el.classList.toggle('walk', !ride);
      ar.style.color = ride ? (g.col || '#7c858c') : '#f7c948';
      lab.innerHTML = segLabel(si);
    };
    const at = t => { let i = 1; while (i < W.length - 1 && W[i] < t) i++; const s = (t - W[i - 1]) / ((W[i] - W[i - 1]) || 1); return { i, p: [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * s, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * s], si: S[i] } };
    const showSpot = s => {
      spotPop = new maplibregl.Popup({ className: 'spotpop', closeButton: false, closeOnClick: false, offset: 16, maxWidth: 'none' }).setLngLat([s.lng, s.lat])
        .setHTML(`<div class="sth"></div><div class="in"><small>${({ food: '🍴 Food', sweet: '🧁 Sweets', shop: '🛍️ Shop', film: '🎬 Film & TV' })[s.kind] || 'Only in New York'} · on your walk</small><b>${e2(s.name)}</b><p>${e2(s.why)}</p>${s.veg ? `<p class="sveg">🌱 ${e2(s.veg)}</p>` : ''}</div>`).addTo(map);
      const pop = spotPop;
      if (s.wiki) wiki(s.wiki).then(x => { const d = pop.getElement() && pop.getElement().querySelector('.sth'); if (x && x.thumb && d) { d.style.backgroundImage = `url("${x.thumb}")`; d.classList.add('on') } });
    };
    setSeg(S[1] ?? 0);
    const pad = dest.padding || 0, PITCH = 40, ZW = 16.3, ZR = 14.3;
    let zoom = segs[0].m === 'walk' ? ZW : ZR, cen = P[0].slice();
    map.easeTo({ center: P[0], zoom, pitch: PITCH, bearing: BEARING, padding: pad, duration: 1300 });
    map.once('moveend', () => {
      if (my !== tok) return;
      let el0 = 0, last = performance.now(), hold = 0, k = 0, fr = 0;
      const tick = now => {
        if (my !== tok) return;
        const dt = Math.min(50, now - last); last = now;
        if (hold > now) { requestAnimationFrame(tick); return }
        if (spotPop) { spotPop.remove(); spotPop = null; el.classList.remove('pause'); curSeg = -1 }
        el0 += dt * PACE; const f = Math.min(1, el0 / dur), e = f < .5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2;
        let t = e * w;
        if (k < stops.length && t >= stops[k].t) { t = stops[k].t; const s = stops[k++].s; showSpot(s); el.classList.add('pause'); lab.textContent = (({ food: '🍴 ', sweet: '🧁 ', shop: '🛍️ ', film: '🎬 ' })[s.kind] || '✨ ') + s.name; hold = now + (s.kind && s.kind !== 'nyc' && s.kind !== 'film' ? 3200 : 4500) / PACE }
        const { i, p, si } = at(t);
        if (!el.classList.contains('pause')) setSeg(si);
        trioMk.setLngLat(p); arrowMk.setLngLat(p);
        const ah = at(Math.min(w, t + Math.max(.03, w * .02))).p;
        if (ah[0] !== p[0] || ah[1] !== p[1]) { const k = Math.cos(p[1] * Math.PI / 180), hd = Math.atan2((ah[0] - p[0]) * k, ah[1] - p[1]) * 180 / Math.PI; rot = rot == null ? hd : rot + ((((hd - rot) % 360) + 540) % 360 - 180) * .18; arrowMk.setRotation(rot) }
        if (++fr % 3 === 0 || hold > now) setData(map, 'nyc-trail', [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [...P.slice(0, i), p] } }]);
        const ride = segs[si].m !== 'walk';
        zoom += ((ride ? ZR : ZW) - zoom) * .025;
        cen = [cen[0] + (p[0] - cen[0]) * .1, cen[1] + (p[1] - cen[1]) * .1];
        map.jumpTo({ center: cen, zoom, pitch: PITCH, bearing: BEARING, padding: pad });
        if (f < 1 || hold > now) requestAnimationFrame(tick); else setTimeout(finish, 600);
      };
      requestAnimationFrame(tick);
    });
  }
  const stopTravel = () => { tok++; dropTrio(); clearTrail() };
  /* small only-in-NYC spots that sit right on a walking route */
  function onTheWay(l, spots, avoid) {
    if (!l || !spots) return [];
    const walks = l.r ? l.r.segs.filter(g => g.m === 'walk').map(g => g.c) : l.mode === 'walk' ? [[[l.a.lng, l.a.lat], [l.b.lng, l.b.lat]]] : [];
    if (!walks.length) return [];
    const kx = 111.32 * Math.cos(40.75 * Math.PI / 180), ky = 110.57;
    const dseg = (p, a, b) => { const ax = (a[0] - p[0]) * kx, ay = (a[1] - p[1]) * ky, bx = (b[0] - p[0]) * kx, by = (b[1] - p[1]) * ky, dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? -(ax * dx + ay * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(ax + t * dx, ay + t * dy) };
    return spots.filter(s => {
      if ((avoid || []).some(x => hv(x, s) < .09)) return false;
      const p = [s.lng, s.lat];
      return walks.some(c => { const lim = s.kind && s.kind !== 'nyc' && s.kind !== 'film' ? .1 : .14; for (let i = 1; i < c.length; i++)if (dseg(p, c[i - 1], c[i]) < lim) return true; return false });
    });
  }
  const ROUTE_CSS0 = `.lsteps{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px}.lr,.lw{display:inline-flex;align-items:center;gap:6px}.lb{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 4px;border-radius:11px;font:800 13px/1 Helvetica,Arial,sans-serif;font-style:normal}.la{opacity:.5}`;
  const ROUTE_CSS = ROUTE_CSS0 + TRIO_CSS;
  return { style, prep, routeLayers, line, setData, pin, PIN_CSS, HOUSE, wiki, links, EMPTY, BOUNDS, BEARING, leg, want, cached, onRoutes, pending, dump: () => { const o = {}; for (const k in RC) if (valid(RC[k])) o[k] = RC[k]; return o }, nyTime, legFeats, legCoords, legSteps, stepsHTML, travel, stopTravel, pace, onTheWay, ROUTE_CSS };
})();
