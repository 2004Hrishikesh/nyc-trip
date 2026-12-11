/* The screenplay: turns a day's plan (stops, real routes, times) into shots, places and the three friends' banter. */
import { rng, hash } from './rng.js';

/* ---------- where are we? Manhattan's grid gives real street names ---------- */
const O = { lat: 40.7644, lng: -73.9733 }, C = Math.cos(29 * Math.PI / 180), S = Math.sin(29 * Math.PI / 180);
function grid(p) {
  const dy = (p.lat - O.lat) * 111320, dx = (p.lng - O.lng) * 111320 * Math.cos(O.lat * Math.PI / 180);
  return { along: dx * S + dy * C, lat: dx * C - dy * S }; // metres up the grid from 59 St, metres east of Fifth Av
}
const MANH = [[-74.019, 40.7], [-74.001, 40.708], [-73.976, 40.711], [-73.971, 40.727], [-73.972, 40.744], [-73.958, 40.762], [-73.942, 40.776], [-73.929, 40.795], [-73.934, 40.809], [-73.931, 40.835], [-73.914, 40.864], [-73.91, 40.874], [-73.926, 40.878], [-73.947, 40.85], [-73.962, 40.82], [-73.989, 40.78], [-74.01, 40.755], [-74.014, 40.73], [-74.018, 40.71]];
const inManhattan = p => { let inside = false; for (let i = 0, j = MANH.length - 1; i < MANH.length; j = i++) { const [xi, yi] = MANH[i], [xj, yj] = MANH[j]; if ((yi > p.lat) !== (yj > p.lat) && p.lng < (xj - xi) * (p.lat - yi) / (yj - yi) + xi) inside = !inside } return inside };
// avenue offsets east of Fifth (metres) and their names in Midtown, on the Upper West Side, and in Harlem
const AVES = [[-1680, '11 Av', 'West End Av', 'Broadway'], [-1400, '10 Av', 'Amsterdam Av', 'Amsterdam Av'], [-1120, '9 Av', 'Columbus Av', 'Morningside Av'], [-840, '8 Av', 'Central Park W', 'Frederick Douglass Blvd'], [-560, '7 Av', 'Central Park', 'Adam C Powell Blvd'], [-280, '6 Av', 'Central Park', 'Lenox Av'], [0, '5 Av', '5 Av', '5 Av'], [128, 'Madison Av', 'Madison Av', 'Madison Av'], [256, 'Park Av', 'Park Av', 'Park Av'], [384, 'Lexington Av', 'Lexington Av', 'Lexington Av'], [512, '3 Av', '3 Av', '3 Av'], [730, '2 Av', '2 Av', '2 Av'], [950, '1 Av', '1 Av', '1 Av'], [1170, 'York Av', 'York Av', 'Pleasant Av']];
export { MANH, grid, inManhattan, first };
export function streetNames(p) {
  if (!inManhattan(p)) return areaNames(p);
  const g = grid(p), n = Math.round(59 + g.along / (g.along > 0 ? 84 : 80));
  if (n < 14) return areaNames(p);
  let best = AVES[0], bd = 1e9; AVES.forEach(a => { const d = Math.abs(a[0] - g.lat); if (d < bd) { bd = d; best = a } });
  const ave = n > 110 ? best[3] : n > 59 ? best[2] : best[1];
  const ew = g.lat < -140 ? 'W' : 'E';
  return { street: `${ew} ${n} St`, avenue: ave, n };
}
const AREAS = [
  [40.712, 40.722, -74.003, -73.99, ['Mott St', 'Canal St', 'Doyers St', 'Bayard St', 'Mulberry St', 'Pell St'], 'Chinatown'],
  [40.70, 40.706, -73.998, -73.983, ['Water St', 'Front St', 'Washington St', 'Plymouth St', 'Old Fulton St'], 'DUMBO, Brooklyn'],
  [40.70, 40.715, -74.02, -73.998, ['Broadway', 'Wall St', 'Liberty St', 'Vesey St', 'Church St', 'Fulton St'], 'Financial District'],
  [40.718, 40.728, -74.01, -73.995, ['Spring St', 'Prince St', 'Greene St', 'Mercer St', 'Broome St', 'Houston St'], 'SoHo'],
  [40.728, 40.745, -74.012, -73.996, ['Bleecker St', 'Bedford St', 'Grove St', 'Christopher St', 'W 4 St', 'Hudson St', 'Gansevoort St'], 'Greenwich Village'],
  [40.72, 40.74, -73.996, -73.97, ['St Marks Pl', 'E 7 St', 'Astor Pl', 'Lafayette St', 'Bowery'], 'East Village'],
  [40.73, 40.80, -73.9, -73.79, ['Main St', 'Roosevelt Av', '37 Av', 'Kissena Blvd', '41 Av'], 'Flushing, Queens'],
  [40.74, 40.76, -73.96, -73.9, ['Roosevelt Av', '74 St', '37 Av', 'Vernon Blvd', 'Center Blvd'], 'Jackson Heights, Queens'],
  [40.84, 40.88, -73.9, -73.86, ['Arthur Av', 'E 187 St', 'Crescent Av', 'Belmont Av', 'Southern Blvd'], 'Belmont, the Bronx'],
];
function areaNames(p) {
  const a = AREAS.find(([la, lb, ga, gb]) => p.lat >= la && p.lat <= lb && p.lng >= ga && p.lng <= gb);
  if (!a) return { street: '', avenue: '', hood: p.lat < 40.7 ? 'Brooklyn' : p.lng > -73.94 ? 'Queens' : '' };
  const r = rng(Math.round(p.lat * 1e4) + Math.round(p.lng * 1e4));
  const s = r.pick(a[4]); let v = r.pick(a[4]); if (v === s) v = a[4][(a[4].indexOf(s) + 1) % a[4].length];
  return { street: s, avenue: v, hood: a[5] };
}
/* which kind of street to build */
export function styleAt(p, name = '') {
  const n = name.toLowerCase();
  if (/times sq|broadway|museum of broadway|junior|los tacos|matinee/.test(n) && p.lat > 40.754 && p.lat < 40.762) return 'times';
  if (p.lat > 40.84 && p.lng > -73.92) return 'bronx';
  if (!inManhattan(p) && p.lng > -73.965 && p.lat > 40.735 && p.lat < 40.8) return 'queens';
  if (p.lat < 40.706 && p.lng > -73.998) return 'brooklyn';
  if (!inManhattan(p)) return 'tenement';
  const g = grid(p), st = 59 + g.along / (g.along > 0 ? 84 : 80);
  if (st > 59.5 && st < 110 && g.lat < 60 && g.lat > -1420) return 'park';
  if (st > 110) return 'harlem';
  if (st > 59) return 'brownstone';
  if (st > 30) return 'midtown';
  if (p.lat < 40.712 && p.lng < -74.0) return 'downtown';
  if (st > 14) return 'downtown';
  return 'tenement';
}

/* ---------- which set piece for a stop ---------- */
export function setFor(s) {
  const n = `${s.name} ${s.kind}`.toLowerCase();
  const T = [
    [/empire state/, 'esb'], [/rockefeller center tree|rockefeller tree/, 'tree'], [/wollman|winter village|skat/, 'rink'],
    [/brooklyn bridge/, 'bridge'], [/manhattan bridge|washington st/, 'dumbo'], [/ferry/, 'ferry'],
    [/times square(?!.*junior)|^times square/, 'times'], [/flatiron/, 'flatiron'], [/unisphere/, 'unisphere'],
    [/grand central/, 'concourse'], [/natural history/, 'dino'], [/public library/, 'lions'], [/washington square/, 'arch'],
    [/charging bull/, 'bull'], [/9\/11|memorial/, 'pools'], [/oculus/, 'oculus'], [/carousel/, 'carousel'], [/lighthouse/, 'lighthouse'],
    [/high line/, 'highline'], [/little island/, 'pillars'], [/gantry/, 'gantry'], [/botanical|train show/, 'conservatory'],
    [/st\.? patrick/, 'cathedral'], [/the plaza/, 'hotel'], [/gapstow/, 'gapstow'], [/bethesda|bow bridge/, 'bow'],
    [/radio city|apollo|broadway matinee|spectacular|concert|museum of broadway/, 'marquee'],
    [/museum|the met\b|^the met|moma|frick|whitney|morgan|cloisters|summit/, 'museum'],
    [/windows|market|light show|saks|macy/, 'holiday'],
    [/pizza|dinner|lunch|snack|hot chocolate|ice cream|gelato|dessert|food|bakery|tea parlor|creamery|diner|restaurant|halal|eataly|serendipity|junior/, 'eat'],
  ];
  const hit = T.find(([re]) => re.test(n));
  return hit ? hit[1] : 'place';
}

/* ---------- lines ---------- */
const first = (t, max = 150) => { t = String(t || '').trim(); if (!t) return ''; const m = t.match(/^.{20,}?[a-z0-9)\]”"']{2}[.!?](\s|$)/); t = m ? m[0].trim() : t; return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t };
const lc = t => t ? t[0].toLowerCase() + t.slice(1) : t;
const shortName = n => String(n).replace(/\s*\(.*?\)\s*/g, ' ').replace(/,.*$/, '').trim();
const clock = m => { m = Math.round(m); const h = Math.floor(m / 60) % 24, mm = m % 60; return `${h % 12 || 12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` };
export { clock, shortName };

function walkTalk(r, to, i, legMin) {
  const n = shortName(to.name);
  const opts = [
    [[0, `So what's at ${n}?`], [1, first(to.desc)]],
    [[1, `How far to ${n}?`], [2, `About ${Math.max(2, Math.round(legMin))} minutes. Keep up!`]],
    [[2, `Okay, ${n} next.`], [0, first(to.uniq) || first(to.desc)]],
    [[0, `I could walk these streets all day.`], [1, `You literally are.`]],
    [[2, `Smell that? Roasted nuts.`], [0, `Focus. ${n}.`]],
    [[1, `Look up! The buildings just keep going.`], [2, `Tourist.`], [1, `Proud tourist.`]],
  ];
  if (to.tip) opts.push([[0, `Anything we should know about ${n}?`], [2, first(to.tip)]]);
  if (to.film) opts.push([[1, `Wait, this was in a movie, right?`], [0, first(to.film)]]);
  return opts[(i + (r() * opts.length | 0)) % opts.length].filter(l => l[1]);
}

/* ---------- the shot list ---------- */
export function screenplay(D) {
  const r = rng(hash(D.title + D.day)), shots = [], P = D.people, H = D.home; D._rides = 0;
  const st = D.stops, legs = D.legs;
  const legFor = j => H ? legs[j] : (j ? legs[j - 1] : null);
  const pathOf = l => !l ? [] : l.r ? l.r.segs.flatMap(g => g.c) : [[l.a.lng, l.a.lat], [l.b.lng, l.b.lat]];
  const allPath = legs.map(pathOf);
  const say = (who, text) => ({ who: (who % 3 + 3) % 3, text });
  shots.push({ type: 'title', dur: 6, at: D.beg, lines: [] });
  if (H) shots.push({ type: 'homeOut', dur: 7.5, at: D.beg, where: H, style: styleAt(H), names: streetNames(H), lines: [say(0, `Day ${D.day + 1}. Let's go!`), say(1, `First up: ${shortName(st[0].name)}.`), say(2, `${st.length} stops today. Back around ${clock(D.end)}.`)], leg: 0, prog: 0 });
  st.forEach((s, j) => {
    const l = legFor(j), li = H ? j : j - 1;
    if (l) travelShots(shots, l, li, s, j, D, r, say, legs[li] && legs[li].dep != null ? legs[li].dep : D.arr[j] - l.t);
    shots.push(arriveShot(s, j, D, r, say));
  });
  if (H) {
    const l = legs[legs.length - 1];
    travelShots(shots, l, legs.length - 1, { name: 'home', desc: '', lat: H.lat, lng: H.lng }, st.length, D, r, say, l.dep ?? D.end - l.t);
    shots.push({ type: 'homeIn', dur: 8, at: D.end, where: H, style: styleAt(H), names: streetNames(H), leg: legs.length - 1, prog: 1, lines: [say(1, `${D.walkMi} miles today. My feet are clay.`), say(2, `Worth it.`), say(0, D.day + 1 < D.days ? `Same time tomorrow?` : `Best trip ever.`)] });
  }
  shots.push({ type: 'end', dur: 9, at: D.end, lines: [] });
  shots.forEach((s, i) => { s.i = i; s.seed = hash(D.day + ':' + i + (s.stop ? s.stop.name : '')) });
  return { shots, paths: allPath };
}

function travelShots(shots, l, li, to, j, D, r, say, dep) {
  const segs = l.r ? l.r.segs : [{ m: l.mode === 'walk' ? 'walk' : 'subway', km: l.km, t: l.t, c: [[l.a.lng, l.a.lat], [l.b.lng, l.b.lat]], line: '', col: '#7c858c', tc: '#fff', from: '', to: '' }];
  const total = segs.reduce((a, g) => a + (g.km || 0), 0) || 1;
  let done = 0, t = dep;
  const keep = segs.filter((g, i) => g.m !== 'walk' || g.km > .12 || segs.length === 1 || i === segs.length - 1);
  let talked = false;
  keep.forEach((g, k) => {
    const p0 = done / total, mins = g.t || (g.km / 4.8 * 60);
    const mid = g.c && g.c.length ? g.c[g.c.length >> 1] : [to.lng, to.lat], here = { lng: mid[0], lat: mid[1] };
    if (g.m === 'walk') {
      const next = keep[k + 1], toSub = next && next.m !== 'walk';
      const lines = !talked ? walkTalk(r, to, j, l.t).map(([w, x]) => say(w, x)) : [say(r() * 3 | 0, r.pick([`Which way?`, `This way, I think.`, `Trust the app.`, `Look, steam from the street!`, `Is that a pizza rat?`]))];
      talked = true;
      const dur = Math.min(9.5, 4.6 + g.km * 3.5 + (toSub ? 1.6 : 0));
      shots.push({ type: 'walk', dur, at: t, where: here, style: styleAt(here, to.name), names: streetNames(here), lines, leg: li, prog: p0, prog1: (done + g.km) / total, to, mins, toSub, sub: toSub ? next : null, label: `Walking ${Math.max(1, Math.round(mins))} min${k === keep.length - 1 ? ` to ${shortName(to.name)}` : ` to ${next ? next.from : ''}`}` });
    } else {
      if ((D._rides = (D._rides || 0) + 1) % 3 === 1) shots.push({ type: 'platform', dur: 4.6, at: t, line: g, leg: li, prog: p0, lines: [say(1, `${g.line} train to ${g.to}.`), say(2, r.pick([`Here it comes!`, `Stand clear of the closing doors!`, `MetroCard? No, just tap the phone.`]))] });
      const C = g.c || [], up = c => (g.line === '7' && c[0] > -73.945) || (c[1] > 40.83 && c[0] > -73.925) || (g.line === '1' && c[1] > 40.812 && c[1] < 40.822) || (/[JMZ]/.test(g.line) && c[1] < 40.714 && c[0] > -73.99);
      const above = C.length > 1 && C.filter(up).length / C.length > .5;
      const lines = [say(0, `${g.stops || 'A few'} ${g.stops === 1 ? 'stop' : 'stops'} to ${g.to}.`), ...(!talked ? walkTalk(r, to, j + 1, l.t).map(([w, x]) => say(w, x)) : [say(2, r.pick([`It's showtime! ... no? Okay.`, `I love the subway. Don't tell anyone.`, `This is so New York.`]))])];
      talked = true;
      shots.push({ type: 'ride', dur: Math.min(10, 6 + (g.stops || 2) * .3), at: t, line: g, above, leg: li, prog: p0, prog1: (done + g.km) / total, lines });
    }
    done += g.km || 0; t += mins;
  });
}

function arriveShot(s, j, D, r, say) {
  const set = setFor(s), n = shortName(s.name);
  const lines = [say(j, r.pick([`We made it. ${n}!`, `${n}! Finally.`, `Okay, this is ${n}.`, `Look at this!`]))];
  if (s.uniq) lines.push(say(j + 1, first(s.uniq)));
  else if (s.desc) lines.push(say(j + 1, first(s.desc)));
  if (s.veg && set === 'eat') lines.push(say(j + 2, `Veg: ${first(s.veg, 110)}`));
  else if (s.photo) lines.push(say(j + 2, `Photo! ${first(s.photo, 110)}`));
  else if (s.film) lines.push(say(j + 2, first(s.film)));
  else lines.push(say(j + 2, r.pick([`Phones away. Just look.`, `I'm never forgetting this.`, `Group photo!`])));
  if (D.stops.length > 8 && lines.length > 2) lines.pop();
  return { type: 'arrive', set, stop: s, j, dur: 8, at: D.arr[j], where: s, style: styleAt(s, s.name), names: streetNames(s), lines, leg: D.home ? j : Math.max(0, j - 1), prog: 1 };
}
