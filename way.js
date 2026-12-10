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
.maplibregl-popup-content .wveg{display:block;margin-top:6px;color:#1f6b3a;font-size:14px}
.onway a{color:inherit;font-weight:700;text-underline-offset:3px}`;
const WAYK = { nyc: ['✨', 'Only in New York', '#e0a000', '#fff6d6'], food: ['🍴', 'Food on your walk', '#e8590c', '#ffe8d9'], sweet: ['🧁', 'Sweets on your walk', '#d6336c', '#ffe3ee'], shop: ['🛍️', 'Shop on your walk', '#1c7ed6', '#dcecff'] };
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
function wayList(l, avoid) {
  const w = NYC3D.onTheWay(l, TRIP.along, avoid);
  return w.length ? `<p class="onway"><b>On the way, walking:</b> ${w.map(x => `<span class="wk">${x.kind && x.kind !== 'nyc' ? wayK(x)[0] + ' ' : ''}<a href="https://www.google.com/maps/search/?api=1&query=${wayQ(x)}" target="_blank" rel="noopener" title="${wayEsc(x.why)}">${wayEsc(x.name)}</a></span>`).join(', ')}</p>` : '';
}
