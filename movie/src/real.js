/* The real-city movie: the three of you walk your actual routes through Google's photoreal 3D New York.
   Same HUD, songs and controls as the claymation one; the world is real, and so are the streets, stations and directions. */
import { THREE, soft, sph } from './clay.js';
import { Movie, ST, V, mix, clamp, ease, skyAt, skyTex, esc } from './main.js';
import { realScreenplay } from './realscript.js';
import { shortName } from './script.js';
import { City, geo as cgeo } from './city.js';
import { Landmarks, deckY } from './landmarks.js';

export const geo = (lng, lat, h = 0, v = new THREE.Vector3()) => cgeo(lng, lat, h, v);
export const CFG = { city: 'city/' };

/* a route as a walkable line in metres */
function line(coords) {
  const pts = []; (coords || []).forEach(c => { const v = c.isVector3 ? c.clone() : geo(c[0], c[1]); v.y = 0; if (!pts.length || pts[pts.length - 1].distanceTo(v) > .5) pts.push(v) });
  if (pts.length === 1) pts.push(pts[0].clone().add(V(0, 0, -1)));
  if (!pts.length) pts.push(V(0, 0, 0), V(0, 0, -1));
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
  const len = L[L.length - 1];
  const at = d => {
    d = clamp(d, 0, len); let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const a = pts[i - 1], b = pts[i], k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
    // heading smoothed over 12 m so turns don't snap
    const ha = atRaw(Math.max(0, d - 6)), hb = atRaw(Math.min(len, d + 6)), dir = hb.sub(ha); dir.y = 0; if (dir.lengthSq() < 1e-6) dir.subVectors(b, a); dir.normalize();
    return { p: a.clone().lerp(b, k), dir };
  };
  const atRaw = d => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return pts[i - 1].clone().lerp(pts[i], clamp(k, 0, 1)) };
  return { pts, len, at };
}

export class RealMovie extends Movie {
  static REAL = true;
  script(D) { return realScreenplay(D) }
  three() {
    super.three();
    this.cam.near = .4; this.cam.far = 30000; this.cam.updateProjectionMatrix();
    this.city = new City(this.D.cityBase || CFG.city); this.marks = new Landmarks();
    this.city.load.then(() => { if (this.city.error) this.fail(this.city.error) });
    this.blob = new THREE.MeshBasicMaterial({ map: soft(), color: '#000', transparent: true, opacity: .35, depthWrite: false });
    this.blobs = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), this.blob); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; return m });
    this.root.insertAdjacentHTML('beforeend', `<div class="nm-load"><i></i><span>Loading the real streets…</span></div><div class="nm-sta"></div><div class="nm-attr">Map data © OpenStreetMap contributors, Overture Maps Foundation</div><div class="nm-err"></div>`);
    if (!document.getElementById('nm-real-css')) { const s = document.createElement('style'); s.id = 'nm-real-css'; s.textContent = REAL_CSS; document.head.appendChild(s) }
  }
  fail(err) {
    if (this.failed || this.dead) return; this.failed = true;
    const e = this.$('.nm-err'); e.classList.add('on');
    e.innerHTML = `<div><b>The city map didn't load.</b><p>Check your connection and try again. (${esc(String(err && err.message || err || '').slice(0, 120))})</p><button data-k="clay">Watch the claymation version</button></div>`;
    e.addEventListener('click', ev => { if (ev.target.dataset.k === 'clay') { const D = { ...this.D, mode: 'clay' }; this.close(); window.NYCMovie.open(D) } });
  }

  /* ---------- shots ---------- */
  build(s) {
    this.clear(); const sc = this.scene, D = this.D, sk = skyAt(s.at); this.sky = sk;
    this.upd = []; this.pass = []; this.charf = null; this.gnd = null; this.gTry = 0;
    sc.add(this.hemi, this.sun, this.sun.target, this.city.group, this.marks.group); this.marks.set(sk.night); this.city.extra = this.marks.items.filter(w => !/rink|Bridge$/.test(w.userData.name) || /Gapstow|Bow/.test(w.userData.name) && false).map(w => new THREE.Box3().setFromObject(w).expandByScalar(.6));
    sc.background = skyTex(sk); const air = s.type === 'title' || s.type === 'end' || s.type === 'ride'; const fogc = sk.bottom.clone().lerp(new THREE.Color('#9aa3ad'), .3).multiplyScalar(1 - sk.night * .6); sc.fog = s.type === 'title' || s.type === 'end' ? new THREE.Fog(fogc, 6000, 26000) : new THREE.Fog(fogc, air ? 1800 : 260, air ? 9000 : 2200); this.city.setNight(sk.night);
    this.hemi.color.copy(sk.top.clone().lerp(new THREE.Color('#ffffff'), .6)); this.hemi.groundColor.set(sk.night > .5 ? '#2a2f44' : '#7d7466'); this.hemi.intensity = sk.amb * 1.25 + sk.night * .55;
    this.sun.color.copy(sk.sun); this.sun.intensity = sk.sunI; this.night = sk.night; this.sun.castShadow = !air;
    this.fill.intensity = this.fill2.intensity = sk.night > .4 ? 10 * sk.night : 0;
    this.bloom.strength = .15 + sk.night * .45; this.bloom.threshold = .9 - sk.night * .15;
    this.film.uniforms.amount.value = 0; this.film.uniforms.vign.value = .9; this.film.uniforms.dark.value = sk.night * .2;
    this.snowing = !!D.snow; if (this.snowing) sc.add(this.snow);
    this.friends.forEach((f, i) => { sc.add(f.root, this.blobs[i]); f.root.visible = false; this.blobs[i].visible = false; f.root.scale.setScalar(1) });
    this.flashed = false; this.flashAt = s.dur * .8; this.sunFollow = false; this.sunC = V(0, 0, 0); this.focus = V(0, 0, 0);
    this.waitT = performance.now(); this.ready = false;
    this.$('.nm-sta').classList.remove('on'); this.ad = null; this.roofs = null; this.foot = null;
    this.extras = [];
    const T = s.type;
    if (T === 'title' || T === 'end') this.shotAerial(s);
    else if (T === 'walk' || T === 'homeOut' || T === 'homeIn') this.shotWalk(s);
    else if (T === 'platform') this.shotStation(s);
    else if (T === 'ride') this.shotRide(s);
    else this.shotArrive(s);
    const raw = this.camf; this.camf = t => this.collide(raw(t));
    this.prefetch();
  }
  /* keep a street-level camera out of the buildings: slide it in toward what it looks at, like a game camera */
  collide(c) {
    if (c.free || c.p.y > 140 || !this.city.chunks.size) return c;
    let tgt = c.l.clone(); tgt.y = Math.min(Math.max(tgt.y, 1.2), c.p.y);
    if (this.city.solid(tgt.x, tgt.y, tgt.z)) { const o = this.city.outside(tgt, tgt.y); o.y = tgt.y; tgt = o }
    const k = this.city.free(tgt, c.p);
    if (k < 1) c.p = tgt.clone().lerp(c.p, k);
    return c;
  }
  /* the open direction around a point with the longest clear view, closest to the one we'd like */
  openDir(S, pref, dist = 12, y = 2) {
    let best = pref, bs = -1e9;
    for (let i = 0; i < 24; i++) { const a = Math.atan2(pref.x, pref.z) + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 12, d = V(Math.sin(a), 0, Math.cos(a));
      const k = this.city.free(S.clone().setY(y), S.clone().addScaledVector(d, dist).setY(y)), sc = k * dist - Math.ceil(i / 2) * .35; if (sc > bs) { bs = sc; best = d } }
    return best;
  }
  // start loading the streets where the next shot happens
  prefetch() {
    const n = this.shots[this.i + 1]; if (!n) return;
    const c = n.type === 'arrive' ? [n.stop.lng, n.stop.lat] : n.c && n.c.length ? n.c[0] : null; if (c) this.city.want(geo(c[0], c[1]), 900);
  }
  G() { return 0 }
  trio(P, d, g, gap = 1.25, mode = 'walk', tq = 0, t = 0, face) {
    const a = P.at(d), side = V(a.dir.z, 0, -a.dir.x);
    const off = [[0, -1], [gap, .9], [gap * .9, -.9]];
    this.friends.forEach((f, i) => {
      const q = P.at(d - off[i][0]).p.add(side.clone().multiplyScalar(off[i][1]));
            const fy = g + deckY(q.x, q.z); f.root.position.set(q.x, fy, q.z); f.root.visible = true;
      const fd = face || a.dir; f.root.rotation.set(0, Math.atan2(fd.x, fd.z), 0);
      this.blobs[i].position.set(q.x, fy + .14, q.z); this.blobs[i].visible = true;
      this.poseF(f, i, tq, mode, t, { speed: 6.5 });
    });
    return a;
  }
  hide() { this.friends.forEach((f, i) => { f.root.visible = false; this.blobs[i].visible = false }) }
  ribbon(coords, color, y, w, opacity = .95) {
    const P = line(coords); if (P.pts.length < 2) return null;
    const curve = new THREE.CatmullRomCurve3(P.pts.map(p => V(p.x, y, p.z)), false, 'centripetal', 0);
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.min(600, P.pts.length * 4), w, 6, false), new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthTest: true, fog: false }));
    this.scene.add(m); return m;
  }
  shotAerial(s) {
    const pts = (s.c || []).map(c => geo(c[0], c[1])), ctr = pts.reduce((a, p) => a.add(p), V(0, 0, 0)).multiplyScalar(1 / Math.max(1, pts.length));
    const span = clamp(Math.max(...pts.map(p => p.distanceTo(ctr) * 1.6)), 1400, 2600); this.gpts = pts.length ? pts : [ctr];
    const g = () => this.G();
    this.paths.forEach((p, i) => { const l = this.D.legs[i]; if (!l) return; if (l.r) l.r.segs.forEach(sg => this.ribbon(sg.c, sg.m === 'walk' ? '#ffffff' : sg.col, 8, span / 700, .95)); else this.ribbon(p, '#ffffff', 8, span / 700) });
    this.D.stops.forEach((st, i) => { const p = geo(st.lng, st.lat), m = new THREE.Mesh(sph(1, 18, 14), new THREE.MeshBasicMaterial({ color: '#fccc0a' })); m.scale.setScalar(span / 260); m.position.set(p.x, 30 + span / 200, p.z); this.scene.add(m) });
    const a0 = s.type === 'end' ? 2.2 : .6;
    this.camf = t => { const k = t / s.dur, a = a0 + k * .35, R = span * mix(1.05, .9, k); return { p: V(ctr.x + Math.sin(a) * R, g() + span * mix(.62, .5, k), ctr.z + Math.cos(a) * R), l: V(ctr.x, g(), ctr.z) } };
  }
  shotWalk(s) {
    const P = line(s.c), len = P.len, out = s.type === 'homeOut', home = s.type === 'homeIn';
    this.gpts = P.pts;
    const g = () => this.G(), long = len > 110 && !out && !home, kA = long ? .55 : 0, tail = Math.min(len, out || home ? 26 : 22);
    // where the friends are, metres along the route
    // the route can end inside a door's footprint: stop on the pavement in front of it
    let end = len - 2, endOk = false; const fixEnd = () => { if (endOk || !this.ready || !this.city.chunks.size) return; endOk = true; let d = len - 1; while (d > len - 40 && d > 0) { const q = P.at(d).p; if (!this.city.solid(q.x, 1, q.z) && !this.city.solid(q.x + 1, 1, q.z) && !this.city.solid(q.x - 1, 1, q.z) && !this.city.solid(q.x, 1, q.z + 1) && !this.city.solid(q.x, 1, q.z - 1)) break; d -= 1 } end = Math.max(0, d) };
    const dAt = k => { fixEnd(); const e = home ? end : Math.min(end, len - 2); return out ? mix(0, tail, k) : home ? mix(e - tail, e, k) : k < kA ? mix(0, e - tail, ease(k / kA)) : mix(e - tail, e, (k - kA) / (1 - kA)) };
    let lastCam = null;
    this.charf = (t, tq) => { const k = t / s.dur; if (k < kA) { this.hide(); return } this.trio(P, dAt(k), g(), 1.25, 'walk', tq, t) };
    this.camf = t => {
      const k = t / s.dur, d = dAt(k), a = P.at(d), gy = g() + deckY(a.p.x, a.p.z);
      const chase = () => { const side = V(a.dir.z, 0, -a.dir.x); return { p: a.p.clone().addScaledVector(a.dir, -12).addScaledVector(side, 3.2).setY(gy + 4.6), l: a.p.clone().addScaledVector(a.dir, 9).setY(gy + 2.2) } };
      const drone = (alt, back) => ({ p: a.p.clone().addScaledVector(a.dir, -back).setY(gy + alt), l: P.at(d + 90).p.setY(gy + 4) });
      let c;
      if (out) { const e = ease(clamp(k / .6, 0, 1)); const A = { p: a.p.clone().addScaledVector(a.dir, 40).setY(gy + 70), l: a.p.clone().setY(gy + 1) }, B = chase(); c = { p: A.p.lerp(B.p, e), l: A.l.lerp(B.l, e) } }
      else if (home) { const e = ease(clamp((k - .55) / .45, 0, 1)); const A = chase(), B = { p: a.p.clone().addScaledVector(a.dir, -30).setY(gy + 60), l: a.p.clone().setY(gy + 1) }; c = { p: A.p.lerp(B.p, e), l: A.l.lerp(B.l, e) } }
      else if (k < kA) c = drone(mix(60, 38, k / kA), mix(70, 45, k / kA));
      else { const e = ease(clamp((k - kA) / .16, 0, 1)); const A = kA ? drone(38, 45) : chase(), B = chase(); c = { p: A.p.lerp(B.p, e), l: A.l.lerp(B.l, e) } }
      lastCam = c; return c;
    };
  }
  shotStation(s) {
    const g = s.line, C = g.c || [], P = line(this.walkInto(s)), D = this.D;
    this.gpts = P.pts;
    const gy = () => this.G(), e = P.at(P.len);
    this.charf = (t, tq) => { const k = t / s.dur, d = mix(0, P.len - 1, Math.min(1, k * 1.25)); this.trio(P, d, gy(), 1.25, k * 1.25 < 1 ? 'walk' : 'stand', tq, t); if (k > .7) this.friends.forEach((f, i) => { f.root.position.y -= (k - .7) * 6; this.blobs[i].visible = false }) };
    this.camf = t => { const k = t / s.dur, side = V(e.dir.z, 0, -e.dir.x); return { p: e.p.clone().addScaledVector(e.dir, 7.5 - k * 1.5).addScaledVector(side, 5).setY(gy() + 3.2), l: e.p.clone().addScaledVector(e.dir, -2).setY(gy() + 1.2) } };
    const st = this.$('.nm-sta');
    st.innerHTML = `<b>${esc(g.from || 'Subway')}</b><span><i style="background:${g.col};color:${g.tc || '#fff'}">${esc(g.line || 'M')}</i>${esc(g.dir || '')}${g.toward ? ` · toward ${esc(g.toward)}` : ''}</span>`;
    setTimeout(() => { if (this.sh === s) st.classList.add('on') }, 500);
  }
  // the last few metres of street before the station entrance
  walkInto(s) {
    const prev = this.shots[s.i - 1], C = s.line.c || [], e = C[0];
    if (prev && prev.type === 'walk' && prev.c && prev.c.length > 1) { const P = line(prev.c), L = P.len; const pts = []; for (let k = 0; k <= 6; k++) { const q = P.at(Math.max(0, L - 16 + k * 16 / 6)).p; pts.push(q) } return pts }
    return e ? [[e[0] - .00012, e[1] + .00008], e] : [[0, 0]];
  }
  shotRide(s) {
    const g = s.line, P = line(g.c), gy = () => this.G(); this.gpts = P.pts;
    const w = clamp(P.len / 900, 3, 9);
    const tube = this.ribbon(g.c, g.col || '#fccc0a', 3, w * .22, .9);
    const train = new THREE.Mesh(new THREE.CapsuleGeometry(w * .45, w * 9, 4, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' })); train.rotation.order = 'YXZ'; this.scene.add(train);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft(), color: g.col || '#fccc0a', transparent: true, depthWrite: false, opacity: .9 })); glow.scale.setScalar(w * 9); this.scene.add(glow);
    this.hide();
    this.charf = t => { const k = t / s.dur, a = P.at(P.len * ease(clamp(k * 1.05, 0, 1))); train.position.copy(a.p).setY(gy() + 6); train.rotation.set(Math.PI / 2, Math.atan2(a.dir.x, a.dir.z), 0); glow.position.copy(train.position) };
    const alt = clamp(P.len * .09 + 140, 180, 420);
    this.camf = t => { const k = t / s.dur, a = P.at(P.len * ease(clamp(k * 1.05, 0, 1))), side = V(a.dir.z, 0, -a.dir.x); return { p: a.p.clone().addScaledVector(a.dir, -alt * 1.1).addScaledVector(side, alt * .35).setY(gy() + alt), l: a.p.clone().addScaledVector(a.dir, alt * .5).setY(gy()) } };
  }
  shotArrive(s) {
    const st = s.stop, L = geo(st.lng, st.lat), S0 = geo(s.stand[0], s.stand[1]), S = S0.clone(), F = s.from ? geo(s.from[0], s.from[1]) : null;
    this.gpts = [S, L];
    const gy = () => this.G();
    let H = null; const height = () => { if (H == null && this.ready) { H = clamp(this.city.heightAt(L.x, L.z), 0, 450); this.marks.near(L.x, L.z, 120).forEach(w => { const b = new THREE.Box3().setFromObject(w); H = Math.max(H, b.max.y) }); if (deckY(L.x, L.z) > 0) H = Math.max(H, 84) } return H ?? 20 };
    let face = V(L.x - S.x, 0, L.z - S.z); if (face.length() < 12) face = F ? V(S.x - F.x, 0, S.z - F.z) : V(0, 0, -1); face.normalize();
    const away = face.clone().negate(), side = V(face.z, 0, -face.x);
    const P = { len: 1, at: () => ({ p: S.clone(), dir: face }) };
    // a mission-marker beam on the place, so you can spot it from the air
    const beamM = new THREE.MeshBasicMaterial({ color: this.D.color || '#fccc0a', transparent: true, opacity: .32, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 1, 24, 1, true), beamM); beam.position.set(L.x, 0, L.z); this.scene.add(beam);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(9, .9, 8, 40), new THREE.MeshBasicMaterial({ color: this.D.color || '#fccc0a', transparent: true, opacity: .9, fog: false })); ring.rotation.x = Math.PI / 2; this.scene.add(ring);
    this.upd.push(t => { const k = t / s.dur, hh = height() + 60, o = clamp(1 - (k - .42) / .1, 0, 1); beam.scale.set(1, hh, 1); beam.position.y = hh / 2; beamM.opacity = .32 * o; ring.position.set(L.x, height() + 12 + Math.sin(t * 2) * 2, L.z); ring.scale.setScalar(1 + .06 * Math.sin(t * 3)); ring.material.opacity = .9 * o; ring.visible = beam.visible = o > 0 });
    this.marks.face(S0); this.city.extra = this.marks.items.filter(w => !/rink|Gapstow|Bow/i.test(w.userData.name)).map(w => new THREE.Box3().setFromObject(w).expandByScalar(.6)); const flash = this.flashAt; let fixed = false; const fixS = () => { if (!fixed && this.ready && this.city.chunks.size) { fixed = true; S.copy(this.city.outside(S0)) } };
    this.charf = (t, tq) => { fixS(); const k = t / s.dur; if (k < .5) { this.hide(); return } const m = (t > flash - 1.4 && t < flash + .9); this.trio(P, 0, gy(), 1.25, 'stand', tq, t, face); const ad = this.ad || away, sd = V(ad.z, 0, -ad.x); this.friends.forEach((f, i) => { const sp = [0, -1.1, 1.1][i]; const q = S.clone().addScaledVector(sd, sp); f.root.position.x = q.x; f.root.position.z = q.z; this.blobs[i].position.x = q.x; this.blobs[i].position.z = q.z; f.root.rotation.y = Math.atan2(ad.x, ad.z) - sp * .12; this.poseF(f, i, tq, m ? (i === 0 ? 'wave' : i === 1 ? 'selfie' : 'cheer') : 'stand', t) }) };
    const a0 = Math.atan2(away.x, away.z);
    this.camf = t => {
      const k = t / s.dur, h = height(), gyv = gy() + deckY(S.x, S.z), R = clamp(Math.max(h * .9 + 90, (this.foot ?? 0) * .75 + 70), 110, 460);
      if (this.foot == null && this.ready && this.city.chunks.size) this.foot = this.city.footAt(L.x, L.z);
      if (this.roofs == null && this.ready && this.city.chunks.size) this.roofs = this.city.maxH(L.x, L.z, R + 30, 35);
      const alt = Math.max(clamp(h * .55 + 45, 55, 300), (this.roofs || 0) + 25);
      const ang = a0 + mix(-1.25, -.1, ease(clamp(k / .5, 0, 1)));
      const A = { p: V(L.x + Math.sin(ang) * R, gyv + alt, L.z + Math.cos(ang) * R), l: V(L.x, gyv + h * .45, L.z) };
      A.free = true; if (k < .5) return A;
      // down to the three of you, the place behind you
      fixS(); if (!this.ad && this.ready && this.city.chunks.size) this.ad = this.openDir(S, away.clone().addScaledVector(side, .3).normalize(), 11); const ad = this.ad || away;
      const B = { p: S.clone().addScaledVector(ad, 10.5).setY(gyv + 1.6), l: S.clone().setY(gyv + 1.7 + Math.min(h * .012, 2)) };
      const e = ease(clamp((k - .5) / .2, 0, 1)); return { p: A.p.lerp(B.p, e), l: A.l.lerp(B.l, e), free: e < .7 };
    };
  }
  /* ---------- buffering and the frame ---------- */
  step(dt, now) {
    const el = this.$('.nm-load');
    if (!this.ready && !this.frozen) {
      const waited = performance.now() - this.waitT, pend = this.city.want(this.startAt(), 1100);
      if ((this.city.ready && pend === 0 && waited > 200) || waited > 12000) this.ready = true; else dt = 0;
    }
    el.classList.toggle('on', !this.ready && !this.failed);
    super.step(dt, now);
    // keep the streets loaded around where the camera looks
    if (!this.wT || now - this.wT > 400) { this.wT = now; const p = this.cam.position, d = new THREE.Vector3(); this.cam.getWorldDirection(d); const k = d.y < -.05 ? Math.min(3000, p.y / -d.y) : 600; const f = p.clone().addScaledVector(d, k); this.city.want(f, clamp(p.y * 4 + 900, 1000, 5000)); if (Math.random() < .05) this.city.tidy() }
    this.placeSun(this.friends[0].root.visible ? this.friends[0].root.position.clone() : this.cam.position.clone().setY(0));
  }
  startAt() { const s = this.sh; const c = s.type === 'arrive' ? [s.stop.lng, s.stop.lat] : s.c && s.c.length ? s.c[s.type === 'homeIn' ? s.c.length - 1 : 0] : null; return c ? geo(c[0], c[1]) : V(0, 0, 0) }
  seek(i, t) { this.frozen = true; this.go(i); const n = Math.ceil(t * 30); for (let k = 0; k < n; k++) { this.ready = true; this.step(t / n, k * 33) } this.comp.render() }
  bubbles(s) {
    if (this.friends[0].root.visible) return super.bubbles(s);
    const c = this.cue(), cap = this.$('.nm-cap');
    this.root.querySelectorAll('.nm-bub').forEach(b => b.classList.remove('on'));
    const on = this.cc && c; cap.innerHTML = on ? `<b>${esc(this.D.people[c.who])}</b> ${esc(c.text)}` : ''; cap.classList.toggle('on', !!on);
  }
}

const REAL_CSS = `
.nm-load{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:none;align-items:center;gap:10px;background:#000b;color:#fff;padding:10px 16px;border-radius:999px;font-weight:700;z-index:8}
.nm-load.on{display:flex}.nm-load i{width:14px;height:14px;border-radius:50%;border:3px solid #fff4;border-top-color:#fccc0a;animation:nmspin 1s linear infinite}
@keyframes nmspin{to{transform:rotate(360deg)}}
.nm-sta{position:absolute;left:50%;top:13vh;transform:translate(-50%,-14px);opacity:0;transition:.5s;background:#111;color:#fff;border-top:6px solid #fff;padding:12px 22px 14px;min-width:min(560px,86vw);box-shadow:0 10px 30px #0008;z-index:6;font-family:Helvetica,Arial,sans-serif}
.nm-sta.on{opacity:1;transform:translate(-50%,0)}
.nm-sta b{display:block;font-size:clamp(22px,4vw,38px);letter-spacing:-.01em}
.nm-sta span{display:flex;align-items:center;gap:10px;font-size:clamp(14px,2vw,19px);margin-top:6px;color:#ddd}
.nm-sta i{display:inline-grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%;font-style:normal;font-weight:800}
.nm-attr{position:absolute;left:10px;bottom:4px;font-size:10px;color:#fffc;text-shadow:0 1px 2px #000;z-index:7;max-width:60vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.nm-err{position:absolute;inset:0;display:none;place-items:center;background:#000c;z-index:20}.nm-err.on{display:grid}
.nm-err div{max-width:440px;background:#161d33;padding:22px;border-radius:14px}.nm-err p{color:#ccd}.nm-err button{font:inherit;font-weight:700;border:0;border-radius:8px;padding:9px 14px;margin:4px 6px 0 0;cursor:pointer;background:#fccc0a}
.nm-err button+button{background:#fff2;color:#fff}
.nm-key{position:fixed;inset:0;z-index:5001;display:grid;place-items:center;background:#0b1020f0;font:15px/1.45 Helvetica,Arial,sans-serif;color:#fff}
.nm-key form{max-width:470px;background:#161d33;padding:24px;border-radius:14px;margin:16px}.nm-key h2{margin:0 0 6px}.nm-key p{color:#b9c2d8;margin:0 0 12px}
.nm-key input{width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:8px;border:1px solid #fff3;background:#0b1020;color:#fff;margin-bottom:12px}
.nm-key button{font:inherit;font-weight:700;border:0;border-radius:8px;padding:10px 14px;margin-right:8px;cursor:pointer;background:#fccc0a}.nm-key button[type=button]{background:#fff2;color:#fff}
`;
export { REAL_CSS };
