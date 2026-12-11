/* The shot list for the real-city movie: every shot carries the real coordinates it happens at,
   every ride its real line, stations and direction, and nobody says the same thing twice in a day. */
import { rng, hash } from './rng.js';
import { streetNames, setFor, clock, shortName, inManhattan, grid } from './script.js';

/* ---------- sentences ---------- */
const sentences = t => String(t || '').replace(/\s+/g, ' ').trim().split(/(?<=[a-z0-9)\]”"']{2}[.!?])\s+(?=[A-Z“"])/).map(s => s.trim()).filter(s => s.length > 12);
const trim = (t, max = 140) => t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t;
const low = w => /town$/.test(w) ? w.toLowerCase() : w;
const mi = km => Math.round(km * .621371 * 10) / 10;

/* lines for the whole day come from one bag, so nothing repeats */
function bag(r) {
  const used = new Set();
  // each option is remembered by where it sits in its list, so the same line with different numbers still counts as said
  const take = (name, list) => { const L = list.map((x, i) => [x, name + i]).filter(([x, k]) => x && !used.has(k)); if (!L.length) return null; const [x, k] = L[r() * L.length | 0]; used.add(k); return x };
  return { take, used };
}
function factsOf(s) {
  const out = [];
  [['desc', s.desc], ['uniq', s.uniq], ['tip', s.tip], ['film', s.film], ['photo', s.photo], ['veg', s.veg]].forEach(([k, v]) => sentences(v).forEach(t => out.push({ k, t: trim(t) })));
  return out;
}

/* ---------- subway: which way, toward where ---------- */
const TERM = {
  1: [['Van Cortlandt Park-242 St', 40.889, -73.898], ['South Ferry', 40.702, -74.013]],
  2: [['Wakefield-241 St', 40.903, -73.850], ['Flatbush Av', 40.633, -73.948]],
  3: [['Harlem-148 St', 40.824, -73.937], ['New Lots Av', 40.666, -73.884]],
  4: [['Woodlawn', 40.886, -73.878], ['Crown Hts-Utica Av', 40.669, -73.931]],
  5: [['Eastchester-Dyre Av', 40.888, -73.831], ['Flatbush Av', 40.633, -73.948]],
  6: [['Pelham Bay Park', 40.853, -73.828], ['Brooklyn Bridge-City Hall', 40.713, -74.004]],
  7: [['Flushing-Main St', 40.760, -73.830], ['34 St-Hudson Yards', 40.755, -74.002]],
  A: [['Inwood-207 St', 40.868, -73.920], ['Far Rockaway', 40.603, -73.755]],
  B: [['Bedford Park Blvd', 40.873, -73.887], ['Brighton Beach', 40.578, -73.961]],
  C: [['168 St', 40.841, -73.940], ['Euclid Av', 40.675, -73.872]],
  D: [['Norwood-205 St', 40.875, -73.880], ['Coney Island', 40.577, -73.981]],
  E: [['Jamaica Center', 40.702, -73.801], ['World Trade Center', 40.713, -74.009]],
  F: [['Jamaica-179 St', 40.713, -73.784], ['Coney Island', 40.577, -73.981]],
  G: [['Court Sq', 40.747, -73.946], ['Church Av', 40.644, -73.980]],
  J: [['Jamaica Center', 40.702, -73.801], ['Broad St', 40.706, -74.011]],
  Z: [['Jamaica Center', 40.702, -73.801], ['Broad St', 40.706, -74.011]],
  L: [['Canarsie-Rockaway Pkwy', 40.647, -73.902], ['8 Av', 40.740, -74.002]],
  M: [['Forest Hills-71 Av', 40.721, -73.844], ['Middle Village', 40.711, -73.889]],
  N: [['Astoria-Ditmars Blvd', 40.775, -73.912], ['Coney Island', 40.577, -73.981]],
  Q: [['96 St', 40.784, -73.947], ['Coney Island', 40.577, -73.981]],
  R: [['Forest Hills-71 Av', 40.721, -73.844], ['Bay Ridge-95 St', 40.616, -74.031]],
  W: [['Astoria-Ditmars Blvd', 40.775, -73.912], ['Whitehall St', 40.703, -74.013]],
};
export function borough(p) {
  if (inManhattan(p)) return 'Manhattan';
  if (p.lat < 40.65 && p.lng < -74.05) return 'Staten Island';
  if (p.lat > 40.80 && p.lng > -73.935) return 'the Bronx';
  if (p.lat > 40.735 && p.lng > -73.96) return 'Queens';
  if (p.lat < 40.74) return 'Brooklyn';
  return 'Queens';
}
const d2 = (a, b) => (a[0] - b[0]) ** 2 + ((a[1] - b[1]) * .76) ** 2;
export function direction(g) {
  const C = g.c || []; if (C.length < 2) return { word: '', toward: '' };
  const a = { lng: C[0][0], lat: C[0][1] }, b = { lng: C[C.length - 1][0], lat: C[C.length - 1][1] };
  const T = TERM[String(g.line || '').toUpperCase()];
  let toward = '';
  if (T) { const best = T.map(([n, la, lo]) => ({ n, gain: d2([la, lo], [a.lat, a.lng]) - d2([la, lo], [b.lat, b.lng]) })).sort((x, y) => y.gain - x.gain)[0]; toward = best.n }
  const A = borough(a), B = borough(b), ln = String(g.line || '').toUpperCase();
  const tb = T ? borough({ lat: T.find(x => x[0] === toward)[1], lng: T.find(x => x[0] === toward)[2] }) : B;
  let word;
  if (A === 'Manhattan' && B === 'Manhattan' && !/^(7|L|S)$/.test(ln)) word = grid(b).along > grid(a).along ? 'Uptown' : 'Downtown';
  else if (tb === 'Manhattan') word = ln === '7' ? 'Manhattan-bound' : A === 'Manhattan' ? (grid(b).along > grid(a).along ? 'Uptown' : 'Downtown') : 'Manhattan-bound';
  else word = `${tb.replace('the ', '')}-bound`.replace(/^./, c => c.toUpperCase());
  return { word, toward };
}
const LINEFACT = {
  1: ['The 1 runs right under Broadway the whole way.', 'Broadway local. Every stop. Patience.'],
  2: ['The 2 is the express on the red line.', 'Red line express. Skips the small stops.'],
  3: ['The 3 goes up to Harlem-148 St.', 'Red line express, the 3.'],
  4: ['The 4 is the Lexington Avenue express.', 'Lex express. Hold on tight.'],
  5: ['The 5 is the Lex express too.', 'Green line, express.'],
  6: ['The 6 is the Lexington local. Every stop on the East Side.', 'The old City Hall station is on the 6 loop. Closed, but still there.'],
  7: ['They call the 7 the International Express.', 'The 7 goes up on the elevated tracks in Queens. Best view in the subway.'],
  A: ['The A is the longest line in the city. Like, 31 miles.', 'Take the A Train. Duke Ellington wrote a whole song about it.'],
  B: ['The B runs weekdays only.', 'Orange line, express.'],
  C: ['The C is the Eighth Avenue local.', 'Blue line local.'],
  D: ['The D goes all the way to Coney Island.', 'Orange line express.'],
  E: ['The E goes under Eighth Avenue, then out to Queens.', 'Blue line, the E.'],
  F: ['The F goes under Sixth Avenue.', 'Orange line, the F.'],
  N: ['The N crosses the Manhattan Bridge in Brooklyn. Look out the window.', 'Yellow line, the N.'],
  Q: ['The Q goes over the Manhattan Bridge. Watch for the view.', 'The Q runs under Second Avenue up top. That tunnel is brand new.'],
  R: ['The R is the Broadway local.', 'Yellow line local, the R.'],
  W: ['The W is the Broadway local.', 'Yellow line, the W.'],
  L: ['The L goes under 14th Street to Brooklyn.', 'The L. Hipster express.'],
  J: ['The J crosses the Williamsburg Bridge.', 'Brown line, the J.'],
  Z: ['The Z only runs at rush hour.', 'Brown line, the Z.'],
  M: ['The M goes under Sixth Avenue.', 'Orange line, the M.'],
  G: ['The G never comes to Manhattan.', 'Light green line, the G.'],
};

/* ---------- the shot list ---------- */
export function realScreenplay(D) {
  const r = rng(hash('real' + D.title + D.day)), shots = [], P = D.people, H = D.home, B = bag(r);
  const st = D.stops, legs = D.legs;
  const legFor = j => H ? legs[j] : (j ? legs[j - 1] : null);
  const pathOf = l => !l ? [] : l.r ? l.r.segs.flatMap(g => g.c) : [[l.a.lng, l.a.lat], [l.b.lng, l.b.lat]];
  const allPath = legs.map(pathOf);
  const say = (who, text) => ({ who: (who % 3 + 3) % 3, text });
  const facts = st.map(factsOf), fact = (j, kinds) => { const f = facts[j] && facts[j].find(x => (!kinds || kinds.includes(x.k)) && !B.used.has(x.t)); if (f) B.used.add(f.t); return f ? f.t : '' };
  const W = r.pick([0, 1, 2]);

  shots.push({ type: 'title', dur: 6, at: D.beg, lines: [], c: st.map(s => [s.lng, s.lat]) });
  if (H) {
    const first = shortName(st[0].name), day = D.day + 1;
    const open = B.take('open', [
      [[0, `Day ${day}. Everyone got their phone? Charger?`], [1, `Yes, Mom.`]],
      [[1, `Okay, ${first} first. Let's move.`], [2, `Coffee on the way, please.`]],
      [[2, `It's freezing. I love it.`], [0, `${st.length} stops today. We're back around ${clock(D.end)}.`]],
      [[0, `Day ${day}! ${first}, here we come.`], [2, `Lead the way.`]],
      [[1, `I already have blisters.`], [0, `It's day ${day}. Toughen up.`]],
      [[2, `What's first?`], [0, `${first}. Then ${st[1] ? shortName(st[1].name) : 'we see'}.`]],
    ]);
    shots.push({ type: 'homeOut', dur: 7.5, at: D.beg, where: H, names: streetNames(H), c: allPath[0] || [], lines: open.map(([w, t]) => say(w + W, t)), leg: 0, prog: 0 });
  }
  st.forEach((s, j) => {
    const l = legFor(j), li = H ? j : j - 1;
    if (l) travel(shots, l, li, s, j, D, r, say, B, fact, legs[li] && legs[li].dep != null ? legs[li].dep : D.arr[j] - l.t);
    shots.push(arrive(s, j, D, r, say, B, fact, l));
  });
  if (H) {
    const l = legs[legs.length - 1];
    travel(shots, l, legs.length - 1, { name: 'home', desc: '', lat: H.lat, lng: H.lng, home: 1 }, st.length, D, r, say, B, fact, l.dep ?? D.end - l.t);
    const p = allPath[legs.length - 1] || [];
    const close = B.take('close', [
      [[1, `${D.walkMi} miles on foot today.`], [2, `My legs are done.`], [0, D.day + 1 < D.days ? `Same time tomorrow.` : `Best trip ever.`]],
      [[0, `Home. Finally.`], [2, `Favorite part today?`], [1, `${shortName(st[(r() * st.length) | 0].name)}. Easy.`]],
      [[2, `Back by ${clock(D.end)}. Not bad.`], [0, `Who's ordering food?`], [1, `Already on it.`]],
    ]);
    shots.push({ type: 'homeIn', dur: 8, at: D.end, where: H, names: streetNames(H), c: p, leg: legs.length - 1, prog: 1, lines: close.map(([w, t]) => say(w + W, t)) });
  }
  shots.push({ type: 'end', dur: 9, at: D.end, lines: [], c: st.map(s => [s.lng, s.lat]) });
  shots.forEach((s, i) => { s.i = i; s.seed = hash(D.day + ':' + i + (s.stop ? s.stop.name : '')) });
  return { shots, paths: allPath };
}

const BANTER = [
  [[2, `Is that a pizza rat?`], [0, `Don't look. Keep walking.`]],
  [[1, `Everybody here walks so fast.`], [2, `We're New Yorkers now. Keep up.`]],
  [[0, `Smell that? Roasted nuts.`], [1, `Later. We have a schedule.`]],
  [[2, `Steam coming out of the street. That's so real.`], [1, `It's just the pipes, man.`]],
  [[1, `Look up. The buildings just keep going.`], [2, `Tourist.`], [1, `Proud tourist.`]],
  [[0, `Hold on, crosswalk. Wait for the white guy.`], [2, `Nobody here waits.`]],
  [[2, `I can't feel my face.`], [0, `That's New York in December.`]],
  [[1, `How is every block different?`], [0, `That's the whole point of this city.`]],
  [[0, `Someone just honked for no reason.`], [2, `That's a greeting here.`]],
  [[2, `I'm getting a hot dog later. Don't stop me.`], [1, `Nobody's stopping you.`]],
  [[1, `Are we lost?`], [0, `No. Follow the blue dot.`]],
  [[0, `This is exactly like the movies.`], [1, `Better. It's real.`]],
];

function travel(shots, l, li, to, j, D, r, say, B, fact, dep) {
  const segs = l.r ? l.r.segs : [{ m: l.mode === 'walk' ? 'walk' : 'subway', km: l.km, t: l.t, c: [[l.a.lng, l.a.lat], [l.b.lng, l.b.lat]], line: '', col: '#7c858c', tc: '#fff', from: '', to: '' }];
  const total = segs.reduce((a, g) => a + (g.km || 0), 0) || 1;
  let done = 0, t = dep;
  const keep = segs.filter((g, i) => g.m !== 'walk' || g.km > .12 || segs.length === 1 || i === segs.length - 1);
  const n = to.home ? 'home' : shortName(to.name), arrT = D.arr[j];
  keep.forEach((g, k) => {
    const p0 = done / total, mins = g.t || (g.km / 4.8 * 60);
    const mid = g.c && g.c.length ? g.c[g.c.length >> 1] : [to.lng, to.lat], here = { lng: mid[0], lat: mid[1] }, names = streetNames(here);
    if (g.m === 'walk') {
      const next = keep[k + 1], toSub = next && next.m !== 'walk', last = k === keep.length - 1;
      let lines;
      if (toSub) {
        const dir = direction(next);
        lines = B.take('toSub', [
          [[0, `${next.from} is right there.`], [1, `${dir.word} ${next.line}, right?`], [0, `${dir.word}. Toward ${dir.toward}.`]],
          [[2, `Which station?`], [0, `${next.from}. We want the ${next.line}.`]],
          [[1, `Subway time.`], [2, `${next.line} train, ${next.stops || 'a few'} ${next.stops === 1 ? 'stop' : 'stops'} to ${next.to}.`]],
          [[0, `${Math.max(1, Math.round(mins))} minutes to ${next.from}.`], [1, `Then the ${next.line}.`]],
        ]) || [[0, `To the ${next.line}.`]];
      } else if (!to.home) {
        const f = fact(j, ['desc', 'uniq']), street = names.street ? names.street.replace(/^[EW] /, '') : '';
        lines = B.take('walkTo', [
          f && [[0, `So what's at ${n}?`], [1, f]],
          f && [[2, `Remind me what ${n} is.`], [0, f]],
          street && [[1, `This is ${names.street}?`], [0, `${names.street}${names.avenue ? ` and ${names.avenue}` : ''}. ${n} is close.`]],
          names.hood && [[2, `Where are we now?`], [1, `${names.hood}.`], [0, `${n} is just ahead.`]],
          [[2, `How far?`], [0, `${mi(g.km)} miles. We get there at ${clock(arrT)}.`]],
          [[1, `What time is it?`], [2, `${clock(t)}. ${n} by ${clock(arrT)}.`]],
        ]) || B.take('banter', BANTER) || [[0, `${n}, here we come.`]];
        if (lines.length < 3) { const b = B.take('banter', BANTER); if (b && !last) lines = lines.concat([b[0]]) }
      } else {
        lines = B.take('homeW', [
          [[0, `Home stretch.`], [2, `My feet hate me.`]],
          [[1, `Almost home.`], [0, `Long day. Good day.`]],
          [[2, `${D.home && D.home.name ? D.home.name.replace(/^near /, 'Near ') : 'Home'}. Almost there.`], [1, `Bed.`]],
        ]) || B.take('banter', BANTER) || [[1, `Almost home.`]];
      }
      const dur = Math.min(11, 6.5 + g.km * 3 + (toSub ? 1 : 0));
      shots.push({ type: 'walk', dur, at: t, c: g.c || [], km: g.km, where: here, names, lines: lines.map(([w, x]) => say(w, x)), leg: li, prog: p0, prog1: (done + g.km) / total, to, mins, toSub, sub: toSub ? next : null, label: `Walking ${Math.max(1, Math.round(mins))} min${last ? ` to ${n}` : ` to ${next ? next.from : ''}`}` });
    } else {
      const dir = direction(g), fac = LINEFACT[String(g.line).toUpperCase()] || [];
      g.dir = dir.word; g.toward = dir.toward;
      // the station, every ride: the real entrance, the real platform name, the real direction
      const sl = B.take('station', [
        [[1, `${dir.word} platform. ${g.line} toward ${dir.toward}.`], [2, `Tap the phone at the turnstile.`]],
        [[0, `${g.from}. ${dir.word} side.`], [1, `Don't go to the wrong side again.`]],
        [[2, `${g.line} train, ${low(dir.word)}.`], [0, `${g.stops || 'A few'} ${g.stops === 1 ? 'stop' : 'stops'} to ${g.to}.`]],
        [[0, `Down here. ${g.from}.`], [2, `${dir.word} ${g.line}. Let's go.`]],
        [[2, `Wait, is this the ${low(dir.word)} entrance?`], [1, `Says ${low(dir.word)} right on the sign. ${g.line} toward ${dir.toward}.`]],
        [[1, `${g.from}. We need the ${g.line}.`], [0, `${dir.word}. Don't follow the crowd, follow the sign.`]],
        [[0, `Train's in two minutes!`], [2, `Run! ${g.from}, ${low(dir.word)} side!`]],
        [[2, `Is it the ${g.line} or the other one?`], [0, `The ${g.line}. ${dir.word}, toward ${dir.toward}.`]],
        [[1, `It's so warm down here.`], [2, `${g.line} toward ${dir.toward}. Coats off till ${g.to}.`]],
        [[0, `Mind the gap.`], [1, `That's London.`], [0, `${dir.word} ${g.line}, then.`]],
      ]) || [[1, `${dir.word} ${g.line}.`]];
      shots.push({ type: 'platform', dur: 5.5, at: t, line: g, c: g.c || [], leg: li, prog: p0, lines: sl.map(([w, x]) => say(w, x)) });
      const lf = fac.filter(x => !B.used.has(x)); const lfx = lf.length ? lf[r() * lf.length | 0] : ''; if (lfx) B.used.add(lfx);
      const rl = B.take('ride', [
        lfx && [[2, lfx], [0, `${g.to} in ${g.stops || 'a few'} ${g.stops === 1 ? 'stop' : 'stops'}.`]],
        [[0, `${g.stops || 'A few'} ${g.stops === 1 ? 'stop' : 'stops'}, then ${g.to}.`], [1, g.stops > 6 ? `Long one. Wake me up.` : `Got it.`]],
        [[1, `${Math.round(mins)} minutes on the train.`], [2, `Perfect. My feet need it.`]],
        [[2, `Is it always this packed?`], [0, `It's the holidays. Everyone's here.`]],
        [[0, `${g.to}. That's us.`], [1, `Stand clear of the closing doors!`]],
        [[2, `A guy is playing saxophone in our car.`], [1, `Best concert of the trip.`]],
        [[1, `How many stops?`], [0, `${g.stops || 'A few'}. Get off at ${g.to}.`]],
        [[0, `Grab the pole, it's going to jerk.`], [2, `It always jerks.`]],
        [[2, `Can we sit?`], [1, `There's one seat. Rock paper scissors.`]],
        [[1, `Next is ${g.to}?`], [0, `Not yet. ${g.stops > 1 ? `${g.stops} stops total.` : `It's the next one.`}`]],
        [[0, `Everyone's on their phone.`], [2, `We're on our phones.`]],
        [[2, `Showtime! ... no? Okay.`], [1, `Please don't.`]],
      ]) || [[0, `${g.to}, that's us.`]];
      shots.push({ type: 'ride', dur: Math.min(10, 6.5 + (g.stops || 2) * .3), at: t, line: g, c: g.c || [], leg: li, prog: p0, prog1: (done + g.km) / total, lines: rl.map(([w, x]) => say(w, x)) });
    }
    done += g.km || 0; t += mins;
  });
}

function arrive(s, j, D, r, say, B, fact, l) {
  const set = setFor(s), n = shortName(s.name);
  const hello = B.take('hello', [`We made it. ${n}!`, `${n}! Finally.`, `Okay, this is ${n}.`, `Look at this!`, `Whoa. ${n}.`, `This is it. ${n}.`, `It's even better in person.`, `${n}. Photos, now.`, `Wait, stop. Look at it.`, `Here we are.`]) || `${n}.`;
  const lines = [say(j, hello)];
  const a = fact(j, ['uniq', 'desc']); if (a) lines.push(say(j + 1, a));
  const b = set === 'eat' ? fact(j, ['veg', 'tip']) : fact(j, ['photo', 'film', 'tip', 'desc']);
  if (b) lines.push(say(j + 2, set === 'eat' && /veg|vegetarian|cheese|paneer/i.test(b) ? `Veg: ${b}` : b));
  if (lines.length < 3) { const x = B.take('extra', [`Phones away for a minute. Just look.`, `I'm never forgetting this.`, `Group photo. Everybody in.`, `Can we stay longer?`, `Okay, this one is my favorite.`]); if (x) lines.push(say(j + 2, x)) }
  if (D.stops.length > 8 && lines.length > 2) lines.pop();
  // where the three of you stand: the end of the route that brought you here, which is on the street
  const p = l && l.r ? l.r.segs[l.r.segs.length - 1].c : null, end = p && p.length ? p[p.length - 1] : [s.lng, s.lat];
  return { type: 'arrive', set, stop: s, j, dur: 9, at: D.arr[j], where: s, names: streetNames(s), lines, leg: D.home ? j : Math.max(0, j - 1), prog: 1, stand: end, from: p && p.length > 1 ? p[Math.max(0, p.length - 6)] : null };
}
