/* "On the way" spots: little gold dots for only-in-NYC places that sit right on a walking route, shared by the planner and the day pages. */
const WAY_CSS = `.way{width:26px;height:26px;border-radius:50%;background:var(--bg,#fff6d6);border:3px solid var(--c,#e0a000);display:grid;place-items:center;font-size:13px;line-height:1;box-shadow:0 0 0 3px rgba(0,0,0,.35),0 0 14px rgba(255,204,51,.7);padding:0;cursor:pointer}
.way:hover{transform:scale(1.25)}
.maplibregl-popup-content{font:15px/1.4 Helvetica,Arial,sans-serif;color:#111;border-radius:10px;padding:12px 14px;max-width:250px}
.maplibregl-popup-content b{display:block;font-size:16px;margin-bottom:2px}
.maplibregl-popup-content small{display:block;color:#a06a00;font-weight:700;margin-bottom:4px;text-transform:uppercase;letter-spacing:.04em;font-size:11px}
.maplibregl-popup-content a{color:#0039a6;font-weight:700;margin-right:10px}
.onway{margin:8px 0 0;font-size:14px;line-height:1.45;opacity:.9}
.onway b{color:#e0a000}
.onway .wk{white-space:nowrap}
.hw{display:block;font-size:12.5px;line-height:1.5;color:#c9c9c9;font-weight:500;margin:-4px 0 4px}
.hw .lb{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 4px;border-radius:9px;font:800 11px/1 Helvetica,Arial,sans-serif;font-style:normal;margin-right:4px;vertical-align:-3px}
.hw .then{color:#888;margin:0 4px}.hw .tt{color:#999}.hw.est{color:#999;font-style:italic}
.hwback{margin:2px 0 6px 38px}
.ways{margin:6px 0 10px 38px;border:1px solid #2a2a2a;border-radius:10px;background:#0f0f0f}
.ways summary{cursor:pointer;padding:8px 10px;font-size:14px;font-weight:700;list-style:none;display:flex;gap:6px;align-items:center}
.ways summary::-webkit-details-marker{display:none}
.ways summary::after{content:'▾';margin-left:auto;color:#888}.ways:not([open]) summary::after{content:'▸'}
.ways ul{list-style:none;margin:0;padding:0 6px 4px}
.ways li{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:6px;align-items:center;padding:5px 4px;border-top:1px solid #1d1d1d}
.ways li .ic{font-size:15px;text-align:center}
.ways li button.nm{all:unset;cursor:pointer;font-size:14px;font-weight:600;line-height:1.3}
.ways li button.nm:focus-visible{outline:2px solid #f7c948}
.ways li small{display:block;color:#999;font-size:12px;font-weight:400;line-height:1.35}
.ways li .acts{display:flex;gap:4px}
.ways li .acts button{min-height:32px;padding:0 9px;border-radius:8px;border:1px solid #333;background:#1c1c1c;color:#fff;font-size:12.5px;font-weight:700;cursor:pointer}
.ways li .acts button.add{background:#f7c948;color:#111;border-color:#f7c948}
.ways .wform{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:6px;padding:8px 10px 10px;border-top:1px solid #1d1d1d}
.ways .wform input,.ways .wform select{min-height:36px;border-radius:8px;border:1px solid #333;background:#161616;color:#fff;padding:0 8px;font-size:14px;min-width:0}
.ways .wform button{min-height:36px;border-radius:8px;border:0;background:#fff;color:#111;font-weight:800;padding:0 12px;cursor:pointer}
.ways .wmsg{padding:0 10px 8px;font-size:12.5px;color:#bbb}
.ways .whid{padding:0 10px 8px;font-size:12.5px;color:#999}.ways .whid button{all:unset;cursor:pointer;color:#f7c948;font-weight:700;text-decoration:underline}
.ways .none{padding:2px 12px 8px;font-size:13px;color:#999}
.maplibregl-popup-content .wveg{display:block;margin-top:6px;color:#1f6b3a;font-size:14px}
.onway a{color:inherit;font-weight:700;text-underline-offset:3px}
.late{margin:6px 0 10px 38px;padding:8px 12px 10px;border:1px solid #2b2650;border-radius:10px;background:#120f24;color:#e9e6ff}
.late h4{margin:0 0 4px;font-size:14px;font-weight:800;color:#c4b5fd}
.late ul{list-style:none;margin:0;padding:0}
.late li{padding:5px 0;border-top:1px solid #221d40;font-size:13.5px;line-height:1.4;color:#cfcae8}.late li:first-child{border-top:0}
.late li b{color:#fff}`;
const WAYK = { nyc: ['✨', 'Only in New York', '#e0a000', '#fff6d6'], food: ['🍴', 'Food on your walk', '#e8590c', '#ffe8d9'], sweet: ['🧁', 'Sweets on your walk', '#d6336c', '#ffe3ee'], shop: ['🛍️', 'Shop on your walk', '#1c7ed6', '#dcecff'], film: ['🎬', 'Film & TV on your walk', '#7048e8', '#ece5ff'] };
const wayK = w => WAYK[w.kind] || WAYK.nyc;
const wayEsc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wayQ = w => encodeURIComponent(w.name + ' New York');
function wayPop(w) {
  return `<small style="color:${wayK(w)[2]}">${wayK(w)[1]}</small><b>${wayEsc(w.name)}</b>${wayEsc(w.why)}${w.veg ? `<span class="wveg">🌱 ${wayEsc(w.veg)}</span>` : ''}<br><a href="https://www.google.com/maps/search/?api=1&query=${wayQ(w)}" target="_blank" rel="noopener">Maps</a>${w.wiki ? `<a href="https://en.wikipedia.org/wiki/${w.wiki}" target="_blank" rel="noopener">About it</a>` : ''}<a href="https://www.google.com/search?tbm=isch&q=${wayQ(w)}" target="_blank" rel="noopener">Photos</a>`;
}
function wayMarker(map, w) {
  const el = document.createElement('button'); el.className = 'way'; el.type = 'button';
  el.setAttribute('aria-label', `${w.name}, ${wayK(w)[1].toLowerCase()}`); el.title = w.name;
  if (w.kind && w.kind !== 'nyc') { el.textContent = wayK(w)[0]; el.style.setProperty('--c', wayK(w)[2]); el.style.setProperty('--bg', wayK(w)[3]) }
  el.addEventListener('click', e => e.stopPropagation());
  return new maplibregl.Marker({ element: el }).setLngLat([w.lng, w.lat]).setPopup(new maplibregl.Popup({ offset: 14, closeButton: false }).setHTML(wayPop(w))).addTo(map);
}
// the saved trip (both pages save it here), parsed once per change
let wayRaw = null, wayObj = {};
function wayState() { let r = null; try { r = localStorage.getItem('nyc3-trip-v1') } catch (e) { } if (r !== wayRaw) { wayRaw = r; try { wayObj = JSON.parse(r) || {} } catch (e) { wayObj = {} } } return wayObj }
// every on-the-way spot: the built-in ones you haven't hidden, plus the ones you added
function wayAll() {
  const st = wayState(), hide = new Set(st.wayHide || []);
  return [...TRIP.along.filter(w => !hide.has(w.name)), ...(st.myWay || []).map(w => ({ ...w, mine: 1 }))];
}
// one short line: which train(s) to take, or how long to walk
function legMini(l) {
  if (!l) return '';
  const hmm = m => { m = Math.round(m); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60 ? m % 60 + ' min' : '') };
  if (!l.r) return `<span class="hw est">${l.mode === 'walk' ? '🚶 Walk' : '🚇 Subway'} about ${hmm(l.t)} (estimate)</span>`;
  const rides = l.r.segs.filter(g => g.m !== 'walk');
  if (!rides.length) return `<span class="hw">🚶 Walk ${hmm(l.t)}</span>`;
  const walk = l.r.segs.filter(g => g.m === 'walk').reduce((s, g) => s + g.km, 0) / 4.8 * 60;
  return `<span class="hw">${rides.map((g, i) => `${i ? '<span class="then">then</span>' : ''}<i class="lb" style="background:${g.col};color:${g.tc || '#fff'}">${wayEsc(g.line || 'M')}</i>${wayEsc(g.from)} → ${wayEsc(g.to)}`).join(' ')}<span class="tt"> · ${hmm(l.t)}${walk >= 2 ? `, ${Math.round(walk)} min on foot` : ''}</span></span>`;
}
function wayList(l, avoid) {
  const w = NYC3D.onTheWay(l, wayAll(), avoid);
  return w.length ? `<p class="onway"><b>On the way, walking:</b> ${w.map(x => `<span class="wk">${x.kind && x.kind !== 'nyc' ? wayK(x)[0] + ' ' : ''}<a href="https://www.google.com/maps/search/?api=1&query=${wayQ(x)}" target="_blank" rel="noopener" title="${wayEsc(x.why)}">${wayEsc(x.name)}</a></span>`).join(', ')}</p>` : '';
}

// optional ideas for after the planned day ends at about 9 PM (the city runs until 1 AM)
function lateBox(d) {
  const L = (TRIP.days[d] && TRIP.days[d].late) || [];
  return L.length ? `<div class="late"><h4>🌙 After 9 PM, if you’re up for more</h4><ul>${L.map(([n, t]) => `<li><b>${wayEsc(n)}</b> ${wayEsc(t)}</li>`).join('')}</ul></div>` : '';
}
