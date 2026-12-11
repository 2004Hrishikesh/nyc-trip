/* The day movie: the three of you as clay figures, leaving home, walking the real streets, riding the real subway lines
   and arriving at every stop of the day, with that day's New York song playing. Exposes window.NYCMovie.open(data). */
import { THREE, clay, box, sph, cyl, cone, add, grp, soft, rng, hash, sign } from './clay.js';
import { person, pose, FRIENDS, passerby } from './people.js';
import * as SET from './sets.js';
import { screenplay, clock, shortName, MANH } from './script.js';
import { SONGS, openUrl } from './songs.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CSS } from './style.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const mix = (a, b, k) => a + (b - a) * k;
export const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- the light of a December day in New York (sunset is about 4:30 PM) ---------- */
const SKY = [ // minute, top, bottom, sun colour, sun, ambient, elevation, night
  [420, '#1b2550', '#e9a27a', '#ffb27a', .6, .45, 6, .6],
  [540, '#7fb0e0', '#e3ecf2', '#fff0dc', 2.6, 1.0, 22, 0],
  [720, '#6aa6e8', '#dce9f2', '#ffffff', 3.0, 1.1, 27, 0],
  [870, '#79a8dc', '#f1e2c8', '#ffe6c0', 2.7, 1.0, 18, 0],
  [940, '#7b8fc4', '#f6c08a', '#ffc27a', 2.3, .85, 10, .05],
  [985, '#4b5a9a', '#f7906a', '#ff8a50', 1.6, .65, 5, .3],
  [1020, '#23305e', '#a35a6a', '#ff7040', .6, .5, 4, .7],
  [1065, '#0e1838', '#2c3260', '#9fb0ff', .45, .42, 40, 1],
  [1500, '#070d22', '#1c2446', '#9fb0ff', .45, .4, 40, 1],
];
export function skyAt(m) {
  let i = 0; while (i < SKY.length - 2 && SKY[i + 1][0] <= m) i++;
  const a = SKY[i], b = SKY[i + 1], k = clamp((m - a[0]) / (b[0] - a[0]), 0, 1), c = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), k);
  return { top: c(a[1], b[1]), bottom: c(a[2], b[2]), sun: c(a[3], b[3]), sunI: mix(a[4], b[4], k), amb: mix(a[5], b[5], k), el: mix(a[6], b[6], k), night: mix(a[7], b[7], k) };
}
export function skyTex(s) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#' + s.top.getHexString()); g.addColorStop(.62, '#' + s.bottom.getHexString()); g.addColorStop(1, '#' + s.bottom.clone().multiplyScalar(.85).getHexString());
  x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------- film look: miniature tilt-shift, warm grade, vignette, grain ---------- */
export const FilmShader = {
  uniforms: { tDiffuse: { value: null }, amount: { value: 1 }, time: { value: 0 }, vign: { value: 1.1 }, res: { value: new THREE.Vector2(1, 1) }, focus: { value: .52 }, dark: { value: 0 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float amount,time,vign,focus,dark;uniform vec2 res;varying vec2 vUv;
  float rnd(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
  void main(){float d=abs(vUv.y-focus);float b=smoothstep(.16,.55,d)*amount;vec4 col=vec4(0.);
   for(int i=0;i<16;i++){float a=float(i)*2.39996;float r=sqrt(float(i)+.5)/4.;vec2 o=vec2(cos(a)*res.y/res.x,sin(a))*r*b*.011;col+=texture2D(tDiffuse,vUv+o);}col/=16.;
   vec3 c=col.rgb;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.12);c+=vec3(.014,.007,0.)*(1.-clamp(l,0.,1.));c=mix(c,c*vec3(.38,.44,.68)+vec3(.0,.01,.03),dark);
   vec2 q=vUv-.5;c*=1.-dot(q,q)*vign;c+=(rnd(vUv*res+fract(time))-.5)*.03;gl_FragColor=vec4(c,1.);}`,
};

let FONTS = false;
function fonts() { if (FONTS) return; FONTS = true; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600;700&display=swap'; document.head.appendChild(l); const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s) }

/* ---------- Spotify ---------- */
let SPOT = null, spotWait = [];
function spotifyApi(cb) {
  if (SPOT) return cb(SPOT);
  spotWait.push(cb);
  if (spotWait.length > 1) return;
  window.onSpotifyIframeApiReady = api => { SPOT = api; spotWait.forEach(f => f(api)); spotWait = [] };
  const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = () => { spotWait = [] }; document.head.appendChild(s);
}

/* ---------- the movie ---------- */
export class Movie {
  constructor(D) {
    fonts();
    this.D = D; this.song = SONGS[D.day % SONGS.length]; this.speed = +(localStorage.getItem('nyc-movie-speed') || 1) || 1; this.cc = localStorage.getItem('nyc-movie-cc') !== '0';
    const { shots, paths } = this.script(D); this.shots = shots; this.paths = paths;
    this.timeline(); this.dom(); this.three(); this.photos();
    this.friends = FRIENDS.map(f => person(f));
    this.i = -1; this.t = 0; this.playing = true; this.last = performance.now();
    this.go(0);
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
    this.music(this.song);
  }
  script(D) { return screenplay(D) }
  timeline() {
    // make each shot long enough for its lines
    this.shots.forEach(s => {
      let t = s.type === 'arrive' ? 1.4 : .6;
      s.cues = s.lines.map(l => { const d = clamp(1.1 + l.text.length * .046, 1.9, 4.4), c = { ...l, t0: t, t1: t + d }; t += d + .25; return c });
      s.dur = clamp(Math.max(s.dur, t + .5), 3, 14);
    });
    let T = 0; this.shots.forEach(s => { s.T = T; T += s.dur }); this.total = T;
  }
  /* ---------- page ---------- */
  dom() {
    const D = this.D, R = this.root = document.createElement('div'); R.className = 'nm-root'; R.setAttribute('role', 'dialog'); R.setAttribute('aria-label', `Day ${D.day + 1} movie`);
    const S = this.song;
    R.innerHTML = `<canvas class="nm-cv"></canvas><div class="nm-flash"></div><div class="nm-bar t"></div><div class="nm-bar b"></div>
     <div class="nm-day"><i style="background:${D.color || '#fccc0a'};color:${D.ink || '#111'}">${D.day + 1}</i><span><b>DAY ${D.day + 1}</b>${esc(D.date)}</span><strong class="nm-clock"></strong></div>
     <div class="nm-mapw"><canvas class="nm-map" width="320" height="320"></canvas></div>
     <div class="nm-leg"></div><div class="nm-place"><small></small><b></b><em></em></div>
     <div class="nm-bubs">${[0, 1, 2].map(i => `<div class="nm-bub" data-i="${i}"><b>${esc(D.people[i])}</b><span></span></div>`).join('')}</div>
     <div class="nm-cap"></div><div class="nm-polas"></div><div class="nm-titlec"></div><div class="nm-end"></div>
     <div class="nm-song"><button class="nm-songb" aria-expanded="false"><span class="nm-eq"><i></i><i></i><i></i></span><span><b>${esc(S.title)}</b><small>${esc(S.artist)}</small></span></button><div class="nm-spotw"><div class="nm-spot"></div><p>Sign in to Spotify in this browser to hear the whole song. <a href="${openUrl(S)}" target="_blank" rel="noopener">Open in Spotify</a></p></div></div>
     <div class="nm-ctl"><div class="nm-prog"></div><div class="nm-btns">
      <button data-k="prev" aria-label="Previous scene">⏮</button><button data-k="play" class="nm-pp" aria-label="Pause">❚❚</button><button data-k="next" aria-label="Next scene">⏭</button>
      <button data-k="speed" aria-label="Speed">${this.speed}×</button><button data-k="cc" aria-pressed="${this.cc}" aria-label="Speech bubbles">💬</button><button data-k="close" aria-label="Close the movie">✕</button></div></div>`;
    document.body.appendChild(R); document.documentElement.classList.add('nm-open');
    const q = s => R.querySelector(s); this.$ = q;
    // progress bar: one notch per shot, stops in the day colour
    q('.nm-prog').innerHTML = this.shots.map((s, i) => `<i data-i="${i}" class="${s.type === 'arrive' ? 'st' : ''}" style="flex:${s.dur}${s.type === 'arrive' ? `;--c:${D.color || '#fccc0a'}` : ''}" title="${esc(s.type === 'arrive' ? shortName(s.stop.name) : s.type)}"><u></u></i>`).join('');
    R.addEventListener('click', e => {
      const b = e.target.closest('[data-k]'), n = e.target.closest('.nm-prog i');
      if (n) { this.go(+n.dataset.i); return }
      if (e.target.closest('.nm-songb')) { const w = q('.nm-song'); w.classList.toggle('open'); q('.nm-songb').setAttribute('aria-expanded', w.classList.contains('open')); return }
      if (!b) return; const k = b.dataset.k;
      if (k === 'play') this.toggle(); else if (k === 'next') this.go(this.i + 1); else if (k === 'prev') this.go(this.t > 2 ? this.i : this.i - 1);
      else if (k === 'speed') { const L = [1, 1.5, 2, .75], v = L[(L.indexOf(this.speed) + 1) % L.length]; this.speed = v; b.textContent = v + '×'; localStorage.setItem('nyc-movie-speed', v) }
      else if (k === 'cc') { this.cc = !this.cc; b.setAttribute('aria-pressed', this.cc); localStorage.setItem('nyc-movie-cc', this.cc ? '1' : '0') }
      else if (k === 'close') this.close();
      else if (k === 'replay') { q('.nm-end').classList.remove('on'); this.go(0); if (!this.playing) this.toggle() }
      else if (k === 'nextday' && D.make) { const d = D.make(D.day + 1); if (d) { this.close(); window.NYCMovie.open(d) } }
    });
    this.key = e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'Escape') this.close(); else if (e.key === ' ') { e.preventDefault(); this.toggle() } else if (e.key === 'ArrowRight') this.go(this.i + 1); else if (e.key === 'ArrowLeft') this.go(this.i - 1) };
    document.addEventListener('keydown', this.key);
    this.vis = () => { if (document.hidden && this.playing) this.toggle() };
    document.addEventListener('visibilitychange', this.vis);
    // show the controls when the pointer moves, hide them after a while
    let idle; const wake = () => { R.classList.add('ui'); clearTimeout(idle); idle = setTimeout(() => R.classList.remove('ui'), 2600) };
    R.addEventListener('pointermove', wake); R.addEventListener('touchstart', wake, { passive: true }); wake();
  }
  three() {
    const cv = this.$('.nm-cv'), small = Math.min(innerWidth, innerHeight) < 600;
    const R = this.renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false, logarithmicDepthBuffer: !!this.constructor.REAL });
    R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
    R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(38, 1, .1, 1600);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x445566, 1); this.sun = new THREE.DirectionalLight(0xffffff, 2.5);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); Object.assign(this.sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 220 }); this.sun.shadow.bias = -.0004; this.sun.shadow.normalBias = .03; this.sun.shadow.radius = 4;
    this.fill = new THREE.PointLight(0xffc98a, 0, 22, 1.6); this.fill2 = new THREE.PointLight(0xffd9a8, 0, 18, 1.6);
    this.comp = new EffectComposer(R);
    this.comp.addPass(new RenderPass(this.scene, this.cam));
    this.comp.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: FilmShader.vertexShader, fragmentShader: 'uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);if(!(c.r==c.r&&c.g==c.g&&c.b==c.b))c=vec4(0.,0.,0.,1.);gl_FragColor=clamp(c,0.,64.);}' }));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .55, .82); this.comp.addPass(this.bloom);
    this.film = new ShaderPass(FilmShader); this.comp.addPass(this.film); this.comp.addPass(new OutputPass());
    this.resize = () => { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.fov = w / h < .8 ? 58 : 38; this.cam.updateProjectionMatrix(); this.film.uniforms.res.value.set(w, h) };
    addEventListener('resize', this.resize); this.resize();
    // snow
    const n = 1400, pos = new Float32Array(n * 3), r = rng(1); for (let i = 0; i < n * 3; i++) pos[i] = (r() - .5) * 60;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.snow = new THREE.Points(geo, new THREE.PointsMaterial({ size: .16, map: soft(), transparent: true, depthWrite: false, color: '#ffffff', opacity: .9 }));
  }
  photos() {
    this.pics = {}; const D = this.D;
    if (!D.photo) return;
    D.stops.forEach(s => Promise.resolve(D.photo(s)).then(u => { if (u) this.pics[s.name] = u }).catch(() => { }));
  }
  /* ---------- music ---------- */
  music(S) {
    if (this.cur && this.cur.uri === S.uri) return; this.cur = S;
    const w = this.$('.nm-song'); w.querySelector('b').textContent = S.title; w.querySelector('small').textContent = S.artist; w.querySelector('a').href = openUrl(S);
    w.classList.add('pop'); setTimeout(() => w.classList.remove('pop'), 4200);
    spotifyApi(api => {
      if (this.dead) return;
      if (this.ctl) { this.ctl.loadUri(S.uri); setTimeout(() => this.playing && this.ctl && this.ctl.play(), 700); return }
      api.createController(this.$('.nm-spot'), { uri: S.uri, width: '100%', height: 80, theme: 'dark' }, c => {
        this.ctl = c;
        c.addListener('ready', () => { if (this.playing) c.play() });
        c.addListener('playback_update', e => { this.root.classList.toggle('nm-music', !e.data.isPaused) });
      });
    });
  }
  toggle() {
    this.playing = !this.playing; const b = this.$('.nm-pp'); b.textContent = this.playing ? '❚❚' : '▶'; b.setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    if (this.ctl) this.playing ? this.ctl.resume() : this.ctl.pause();
    this.root.classList.toggle('paused', !this.playing);
  }
  close() {
    this.dead = true; cancelAnimationFrame(this.raf); removeEventListener('resize', this.resize); document.removeEventListener('keydown', this.key); document.removeEventListener('visibilitychange', this.vis);
    try { this.ctl && this.ctl.destroy() } catch (e) { }
    this.clear(); this.renderer.dispose(); this.root.remove(); document.documentElement.classList.remove('nm-open'); if (ST.M === this) ST.M = null;
    if (this.D.onClose) this.D.onClose();
  }
  clear() {
    const keep = new Set([this.cam]);
    [...this.scene.children].forEach(c => { if (!keep.has(c)) this.scene.remove(c) });
  }
  /* ---------- a shot ---------- */
  go(i) {
    i = clamp(i, 0, this.shots.length - 1);
    const s = this.shots[i]; this.i = i; this.t = 0; this.sh = s;
    this.$('.nm-flash').classList.remove('on');
    this.$('.nm-end').classList.toggle('on', s.type === 'end');
    this.$('.nm-titlec').classList.toggle('on', s.type === 'title');
    this.root.classList.toggle('nm-ttl', s.type === 'title' || s.type === 'end');
    this.root.querySelectorAll('.nm-prog i').forEach((n, k) => n.classList.toggle('done', k < i));
    this.$('.nm-fade') || this.root.insertAdjacentHTML('beforeend', '<div class="nm-fade"></div>');
    const f = this.$('.nm-fade'); f.classList.remove('out'); void f.offsetWidth; f.classList.add('out');
    this.build(s);
    this.place(s); this.legLabel(s);
    // song changes at a stop (the ferry on Day 2)
    if (s.type === 'arrive' && this.song.switch) { const w = this.song.switch.find(x => x.at.test(s.stop.name)); if (w) this.music(w) }
    if (s.type === 'title') this.titleCard();
    if (s.type === 'end') this.endCard();
  }
  build(s) {
    this.clear(); const sc = this.scene, r = rng(s.seed), night = skyAt(s.at).night, D = this.D;
    this.upd = []; this.pass = [];
    sc.add(this.hemi, this.sun, this.sun.target, this.fill, this.fill2);
    const sk = skyAt(s.at); this.sky = sk;
    const inside = s.type === 'platform' || s.type === 'ride' || (s.type === 'arrive' && ['concourse', 'dino'].includes(s.set));
    sc.background = inside ? new THREE.Color(s.type === 'ride' && s.above ? '#9cc4e4' : '#1a1814') : skyTex(sk);
    sc.fog = inside ? null : new THREE.Fog(sk.bottom.clone().lerp(new THREE.Color('#000'), sk.night * .2), s.type === 'title' || s.type === 'end' ? 300 : 70, s.type === 'title' || s.type === 'end' ? 1400 : s.type === 'arrive' ? 560 : 420);
    this.hemi.color.set(inside ? '#fff6e6' : sk.top.clone().lerp(new THREE.Color('#ffffff'), .5)); this.hemi.groundColor.set(inside ? '#6b625a' : sk.night > .5 ? '#2a2f44' : '#7d7466');
    this.hemi.intensity = inside ? 1.5 : sk.amb * (1 + sk.night * .6);
    this.sun.color.copy(inside ? new THREE.Color('#fff4e0') : sk.sun); this.sun.intensity = inside ? 1.6 : sk.sunI;
    this.night = inside ? .4 : sk.night;
    this.fill.intensity = this.fill2.intensity = !inside && sk.night > .4 ? 12 * sk.night : 0;
    this.bloom.strength = .2 + this.night * .4; this.bloom.threshold = .92 - this.night * .14;
    this.film.uniforms.amount.value = s.type === 'ride' ? .5 : 1;
    this.snowing = !inside && (D.snow || (D.day === 0)); if (this.snowing) sc.add(this.snow);
    this.friends.forEach(f => { sc.add(f.root); f.root.position.set(0, 0, 0); f.root.rotation.set(0, Math.PI, 0); f.root.visible = true; f.root.scale.setScalar(1) });
    const T = s.type;
    if (T === 'title' || T === 'end') this.buildTitle(s, r, night);
    else if (T === 'walk' || T === 'homeOut' || T === 'homeIn') this.buildWalk(s, r, night);
    else if (T === 'platform') this.buildPlatform(s, r);
    else if (T === 'ride') this.buildRide(s, r);
    else this.buildArrive(s, r, night);
  }
  /* aerial over a clay skyline for the title and end cards */
  buildTitle(s, r, night) {
    const sc = this.scene;
    add(sc, box(900, .2, 900, .1), clay('#2c4a5e', { r: .15 }), 0, -1, 0, { cast: false });
    add(sc, box(180, .4, 700, 2), clay(night > .5 ? '#1a2236' : '#7d8a7a'), 0, 0, -150, { cast: false });
    const g = SET.skyline(sc, 0, -150, 160, r, night > .5 ? 1 : 0); g.scale.set(1, 1, 1);
    for (let k = 1; k < 4; k++) SET.skyline(sc, (r() - .5) * 60, -150 - k * 70, 150, rng(s.seed + k), night > .5 ? 1 : 0);
    const e = SET.ICON.esb(sc, night > .5); e.position.set(10, 0, -260); e.scale.setScalar(.8);
    add(sc, box(120, 1, 900, 1), clay('#6b8f5a'), -10, .3, -560, { cast: false });
    this.friends.forEach(f => f.root.visible = false);
    this.camf = t => { const k = t / s.dur; return { p: V(mix(-60, 40, k), mix(110, 80, k), mix(140, 90, k)), l: V(0, 30, -260) } };
    this.sunAt(V(0, 0, -150));
  }
  /* streets: leaving home, walking between stops, coming home */
  buildWalk(s, r, night) {
    const sc = this.scene, T = s.type, speed = 1.45;
    const len = T === 'walk' ? Math.max(14, s.dur * speed) : 22;
    const holiday = true, style = s.style;
    const cross = [{ z: -len * .55 - 4, street: s.names.street, avenue: s.names.avenue }];
    const entZ = s.toSub ? -len + 1 : null;
    const st = SET.street(sc, { seed: s.seed, style, night: this.night, holiday, len, cross, entranceZ: entZ, station: s.sub && s.sub.from, lines: s.sub ? [s.sub] : [], snow: this.snowing && r() < .7 });
    this.upd.push(st.update);
    if (['midtown', 'downtown', 'times', 'tenement', 'brownstone', 'harlem'].includes(style)) { const e = SET.ICON.esb(sc, this.night > .4); e.position.set(mix(-25, 25, r()), 0, -len - 320); e.scale.setScalar(.95) }
    // the house: a brownstone stoop on the right where you start and end the day
    let home = null;
    if (T !== 'walk') {
      home = grp(sc, 9.5, 0, T === 'homeOut' ? 2 : -len + 4);
      for (let i = 0; i < 7; i++) add(home, box(1.6, .3, 2, .04), clay('#6b4434'), -.3 - i * .35, .15 + (6 - i) * .3, 0);
      add(home, box(.3, 2.8, 1.8, .05), clay('#2a1b12'), .05, 3.1, 0);
      sign(home, 'HOME', 1.4, .4, { bg: '#111', fg: '#fccc0a' }, -.2, 4.9, 0, -Math.PI / 2);
      add(home, tor_(), clay('#1f6b3a'), -.15, 3.6, 0, { ry: Math.PI / 2 });
    }
    // passers-by on both sidewalks
    for (let i = 0; i < 7; i++) {
      const p = passerby(r), sd = r() < .55 ? -1 : 1; sc.add(p.root);
      const x = sd < 0 ? -mix(6, 8.5, r()) : 9, dir = r() < .7 ? 1 : -1, z0 = mix(10, -len - 10, r()), sp = mix(1.1, 1.6, r());
      p.root.rotation.y = dir > 0 ? 0 : Math.PI;
      this.pass.push({ p, x, z0, sp: sp * dir, len });
    }
    const F = this.friends, X = SET.WALK_X;
    const startZ = T === 'homeOut' ? 2 : 6, endZ = T === 'homeIn' ? -len + 4 : -len + (s.toSub ? 1.5 : 0);
    this.charf = (t, tq) => {
      const k = t / s.dur;
      F.forEach((f, i) => {
        let z, x = X[i], mode = 'walk', y = 0, rot = Math.PI;
        if (T === 'homeOut') { // out the door, down the stoop, along the street
          const kk = clamp((t - i * .5) / (s.dur - 1.5), 0, 1); z = mix(startZ + 0.0, -len * .55, kk); if (kk < .18) { x = mix(9.2, X[i], kk / .18); y = mix(2.1, 0, kk / .18) }
          if (kk < .02) mode = 'wave';
        } else if (T === 'homeIn') {
          const kk = clamp(t / (s.dur * .72), 0, 1); z = mix(14, endZ + 1.5 - i * .1, ease(kk)); if (kk >= 1) { mode = i === 1 ? 'cheer' : 'wave'; rot = 0; x = X[i] + .4 }
        } else {
          z = mix(startZ, endZ, k) + [0.3, 0, .5][i] + Math.sin(t * .7 + i) * .15;
          if (s.toSub && k > .86) { const q = (k - .86) / .14; x = mix(X[i], 6.7, q); y = -q * 1.6 * clamp(q * 1.6 - i * .25, 0, 1) }
        }
        f.root.position.set(x + Math.sin(t * .5 + i * 2) * .05, y, z); f.root.rotation.y = rot;
        this.poseF(f, i, tq, mode, t);
      });
    };
    const mid = () => { const z = F[1].root.position.z; return z };
    const modes = T === 'walk' ? (style === 'queens' ? [r.pick(['follow', 'crane']), 'front'] : [r.pick(['follow', 'crane', 'side']), r.pick(['front', 'side', 'front'])]) : T === 'homeOut' ? ['stoop', 'front'] : ['follow', 'homeEnd'];
    const cut = T === 'walk' ? s.dur * mix(.38, .5, r()) : s.dur * .5;
    this.camf = t => {
      const z = mid(), m = s.toSub && t > s.dur - 2.6 ? 'sub' : t < cut ? modes[0] : modes[1], lt = t < cut ? t : t - cut;
      if (m === 'follow') return { p: V(3.2, 6.5 - lt * .15, z + 13), l: V(6.8, 2.4, z - 22) };
      if (m === 'crane') return { p: V(mix(1, 3, lt / cut), mix(20, 4, ease(clamp(lt / cut, 0, 1))), z + 12), l: V(7, 1.6, z - 6) };
      if (m === 'side') return { p: V(1.4, 1.35, z + 1.5 - lt * .2), l: V(7.4, 1.55, z - 1.2) };
      if (m === 'stoop') return { p: V(4.5, 2.6, 9), l: V(9, 1.6, 0) };
      if (m === 'homeEnd') return { p: V(4.2, 1.9, z - 6.5), l: V(8, 1.7, z + .5) };
      if (m === 'sub') return { p: V(3.2, 2.8, entZ + 8), l: V(6.7, .4, entZ) };
      return { p: V(7.25 + Math.sin(t * .3) * .6, 1.7, z - 5.8), l: V(7.25, 1.5, z) }; // front
    };
    this.sunFollow = true;
  }
  buildPlatform(s, r) {
    const sc = this.scene, L = s.line, P = SET.platform(sc, { station: L.from, line: L, night: 0 });
    const F = this.friends; this.sun.position.set(10, 30, 10);
    this.charf = (t, tq) => F.forEach((f, i) => { f.root.position.set(1.6 + i * .8, 0, -1 + [0, .6, -.4][i]); f.root.rotation.y = -Math.PI / 2 + [.3, 0, -.25][i]; this.poseF(f, i, tq, 'stand', t) });
    const arr = s.dur * .78;
    this.upd.push(t => { const k = clamp(t / arr, 0, 1); P.train.position.z = mix(-190, 2, 1 - (1 - k) ** 2.6) });
    this.camf = t => t < s.dur * .45 ? { p: V(-2.6, 1.3, 5), l: V(2.6, 1.5, -1.5) } : { p: V(6.5, 2.1, 6.5), l: V(-4.5, 1.6, -9) };
    this.sunAt(V(2, 0, -2));
  }
  buildRide(s, r) {
    const sc = this.scene, L = s.line, C = SET.carInside(sc, { line: L, from: L.from, to: L.to, out: s.above, seed: s.seed, seat: r.pick(['#3a6fb0', '#e0782a', '#c9a227']) });
    this.upd.push(C.update);
    const F = this.friends, pass = [];
    for (let i = 0; i < 5; i++) { const p = passerby(r); sc.add(p.root); const sd = i % 2 ? -1 : 1; p.root.position.set(sd * 1.15, 0, mix(-12, 12, r())); if (Math.abs(p.root.position.z) < 3) p.root.position.z += 6; p.root.rotation.y = sd > 0 ? -Math.PI / 2 : Math.PI / 2; pass.push(p) }
    this.upd.push((t, dt, tq) => pass.forEach((p, i) => pose(p, tq, i === 2 ? 'ride' : 'sit', {})));
    this.sun.position.set(0, 20, 4);
    this.charf = (t, tq) => {
      const sway = Math.sin(t * 1.4) * .025;
      C.g.rotation.z = sway * .3;
      [[-1.15, -.6, Math.PI / 2, 'sit'], [-.35, .7, Math.PI * .9, 'ride'], [1.15, 1.2, -Math.PI / 2, 'sit']].forEach(([x, z, ry, m], i) => { const f = F[i]; f.root.position.set(x, 0, z); f.root.rotation.y = ry; this.poseF(f, i, tq, m, t) });
    };
    const cut = s.dur * .45;
    this.camf = t => { const sw = Math.sin(t * 1.4) * .04; return t < cut ? { p: V(.2 + sw, 1.75, 11), l: V(0, 1.3, -6) } : { p: V(.45 + sw, 1.45, -3.6), l: V(-.1, 1.25, .5) } };
    this.sunAt(V(0, 0, 0));
  }
  /* arriving: the place itself */
  buildArrive(s, r, night) {
    const sc = this.scene, set = s.set, N = this.night > .4, F = this.friends, stop = s.stop;
    let LZ = -40, H = 30, mode = 'selfie', fix = null, skate = false, eat = false, inside = false, up = false, lane = 0; this.ferryY = 0;
    const street = (style, o = {}) => { const st = SET.street(sc, { seed: s.seed, style, night: this.night, holiday: true, len: 34, cross: [{ z: -14, street: s.names.street, avenue: s.names.avenue }], plaza: true, snow: this.snowing, ...o }); this.upd.push(st.update); return st };
    const put = (g, x, y, z, k = 1, ry = 0) => { g.position.set(x, y, z); g.scale.setScalar(k); g.rotation.y = ry; return g };
    const ground = (col, w = 400) => add(sc, box(w, .2, w, .05), clay(col), 0, -.12, -60, { cast: false });
    switch (set) {
      case 'esb': street('midtown', { endZ: -70 }); put(SET.ICON.esb(sc, N), 0, 0, -150, .55); LZ = -150; H = 125; up = true; break;
      case 'tree': street('midtown', { endZ: -46 }); put(SET.ICON.rink(sc, N), 0, 0, -58, .8); put(SET.ICON.tree(sc, N), 0, 0, -72, 1); add(sc, box(40, 220, 30, .6), clay('#c9bea8'), 0, 110, -130); LZ = -72; H = 34; up = true; break;
      case 'rink': {
        const bryant = /winter village|bryant/i.test(stop.name);
        street(bryant ? 'midtown' : 'park', { endZ: -10 }); put(SET.ICON.rink(sc, N), 0, 0, -26, 1);
        if (bryant) { put(SET.ICON.lions(sc, N), 0, 0, -60, .9); for (let i = 0; i < 8; i++) booth(sc, -16 + i * 4.5, -8, N) }
        else { const sk = SET.skyline(sc, 0, -110, 220, rng(s.seed), N ? 1 : 0); put(SET.ICON.hotel(sc, 'The Plaza', N), -40, 0, -95, .8) }
        LZ = -26; H = 6; skate = true; mode = 'skate'; break;
      }
      case 'bridge': {
        ground('#2c4a5e', 1400); const b = put(SET.ICON.bridgeTower(sc), 0, -8, -70, 1); SET.skyline(sc, -260, -120, 300, rng(s.seed), N ? 1 : 0).rotation.y = Math.PI / 2; SET.skyline(sc, 260, -200, 260, rng(s.seed + 3), N ? 1 : 0).rotation.y = -Math.PI / 2;
        add(sc, box(6, .3, 120, .1), clay('#8a6a4a'), 0, -.05, -10); for (let z = 40; z > -70; z -= 1.6) add(sc, box(5.6, .05, .25, .02), '#6a4a2a', 0, .12, z, { cast: false });
        [-3, 3].forEach(x => add(sc, box(.1, 1.1, 120, .02), '#3a3a3a', x, .6, -10));
        LZ = -70; H = 40; up = true; break;
      }
      case 'dumbo': { street('brooklyn', { endZ: -200 }); const g = grp(sc, 0, 0, -160), st = clay('#7f8a93'); [-30, 30].forEach(x => add(g, box(8, 70, 8, .3), st, x, 35, 0)); add(g, box(120, 6, 12, .3), st, 0, 48, 0); add(g, box(60, 2, 12, .2), st, 0, 70, 0); put(SET.ICON.esb(sc, N), 0, 0, -1100, 1.1); LZ = -160; H = 40; break }
      case 'ferry': {
        ground('#2c5a74', 1600); const fe = put(SET.ICON.ferry(sc, N), 0, 0, -6, 1); put(SET.ICON.liberty(sc), -140, 0, -220, 1.4); SET.skyline(sc, 60, -420, 400, rng(s.seed), N ? 1 : 0);
        add(sc, box(8, .2, 12, .1), clay('#c9c2b0'), 0, 6, 18); [-4, 4].forEach(x => add(sc, box(.08, 1.1, 12, .02), '#e8e8e8', x, 6.6, 18)); add(sc, box(8, 1.1, .08, .02), '#e8e8e8', 0, 6.6, 24);
        LZ = -220; H = 50; this.ferryY = 6.1; fix = [23, 15]; break;
      }
      case 'times': { street('times', { endZ: -60 }); const g = grp(sc, 0, 0, -50); for (let i = 0; i < 8; i++) add(g, box(16, .5, 1.2, .1), clay('#c62828', { e: N ? 1.2 : .3, op: .92 }), 0, .25 + i * .5, -i * 1.2); add(sc, box(14, 60, 14, .3), clay('#4a4f5c'), 0, 30, -80); for (let i = 0; i < 4; i++) sign(sc, ['NEW YORK', 'BROADWAY', 'TONIGHT', 'HELLO 2027'][i], 12, 6, { bg: ['#e53935', '#1e88e5', '#8e24aa', '#fb8c00'][i], fg: '#fff', lit: 2 }, 0, 12 + i * 10, -72.9); LZ = -60; H = 30; break }
      case 'flatiron': street('downtown', { endZ: -55 }); put(SET.ICON.flatiron(sc, N), 0, 0, -75, 1); LZ = -75; H = 87; up = true; break;
      case 'unisphere': ground('#6a7f5a'); trees(sc, r, N, this.snowing); put(SET.ICON.unisphere(sc), 0, 0, -40, 1); LZ = -40; H = 26; up = true; break;
      case 'concourse': put(SET.ICON.concourse(sc, N), 0, 0, -10, 1); LZ = -18; H = 10; inside = true; up = true; break;
      case 'dino': { const g = grp(sc); add(g, box(60, .2, 60, .1), clay('#cbb994'), 0, 0, -20, { cast: false }); add(g, box(60, 30, 1, .2), clay('#d8ccb4'), 0, 15, -40); [-25, 25].forEach(x => add(g, box(1, 30, 60, .2), clay('#d8ccb4'), x, 15, -20)); put(SET.ICON.dino(sc), 0, 0, -22, 1); LZ = -22; H = 12; inside = true; up = true; break }
      case 'lions': street('midtown', { endZ: -40 }); put(SET.ICON.lions(sc, N), 0, 0, -48, 1); LZ = -48; H = 18; break;
      case 'arch': street('park', { endZ: -10 }); put(SET.ICON.arch(sc), 0, 0, -36, 1); LZ = -36; H = 20; break;
      case 'bull': street('downtown', { endZ: -24 }); put(SET.ICON.bull(sc), 0, 0, -22, 1, -Math.PI / 2); LZ = -22; H = 3; break;
      case 'pools': street('downtown', { endZ: -16 }); put(SET.ICON.pools(sc), 0, 0, -34, 1); add(sc, cylT(), clay('#9fb4c8', { m: .5, r: .2 }), 30, 0, -140); trees(sc, r, N, this.snowing, -20); LZ = -34; H = 6; break;
      case 'oculus': street('downtown', { endZ: -20 }); put(SET.ICON.oculus(sc), 0, 0, -40, 1); add(sc, cylT(), clay('#9fb4c8', { m: .5, r: .2 }), -30, 0, -120); LZ = -40; H = 18; break;
      case 'carousel': street('brooklyn', { endZ: -14, water: true }); put(SET.ICON.carousel(sc, N), 0, 0, -30, 1); put(SET.ICON.bridgeTower(sc), -90, -8, -80, 1.2); LZ = -30; H = 8; break;
      case 'lighthouse': street('park', { endZ: -10, water: true }); put(SET.ICON.lighthouse(sc), -4, 0, -30, 1); LZ = -30; H = 14; up = true; break;
      case 'highline': street('tenement', { endZ: -200 }); put(SET.ICON.highline(sc, N), 0, 0, 0, 1); this.ferryY = 6.8; fix = [8, -6]; LZ = -60; H = 8; break;
      case 'pillars': ground('#3a5866', 800); put(SET.ICON.pillars(sc), 0, -6.6, -14, 1); SET.skyline(sc, -80, -120, 300, rng(s.seed), N ? 1 : 0).rotation.y = .6; this.ferryY = 1.4; fix = [-2, -13]; LZ = -40; H = 8; break;
      case 'gantry': { street('queens', { endZ: -10, water: true, icons: [['esb', 0, 40, .9]] }); const g = grp(sc, -6, 0, -26); add(g, box(.5, 9, .5, .1), '#2a2a2a', -6, 4.5, 0); add(g, box(.5, 9, .5, .1), '#2a2a2a', 6, 4.5, 0); sign(g, 'Long Island City', 14, 3, { bg: '#111', fg: '#ff3b2f', glow: '#ff2010', lit: 2.5, font: 'Georgia,serif', weight: 700 }, 0, 10, 0); LZ = -30; H = 10; break }
      case 'conservatory': ground('#6a7f5a'); trees(sc, r, N, this.snowing); put(SET.ICON.conservatory(sc, N), 0, 0, -30, 1); LZ = -30; H = 16; break;
      case 'cathedral': street('midtown', { endZ: -50 }); put(SET.ICON.cathedral(sc, N), 0, 0, -66, 1); LZ = -66; H = 60; up = true; break;
      case 'hotel': street('midtown', { endZ: -50 }); put(SET.ICON.hotel(sc, 'The Plaza', N), 0, 0, -62, 1); LZ = -62; H = 40; break;
      case 'gapstow': case 'bow': { street('park', { endZ: 0 }); put(SET.ICON.parkBridge(sc, set, N), 0, 0, -30, 1); SET.skyline(sc, 0, -130, 260, rng(s.seed), N ? 1 : 0); LZ = -30; H = 5; break }
      case 'marquee': { const st = s.style === 'harlem' ? 'harlem' : s.style === 'park' ? 'brownstone' : s.style; street(st, { endZ: -30 }); const nm = shortName(stop.name).replace(/^Broadway matinee$/i, 'Tonight on Broadway').replace(/Christmas Spectacular/i, 'Christmas Spectacular'); put(SET.ICON.marquee(sc, nm, N, { vertical: /radio city/i.test(stop.name) ? 'RADIO CITY' : /apollo/i.test(stop.name) ? 'APOLLO' : '' }), 0, 0, -40, 1); LZ = -40; H = 14; break }
      case 'museum': { const st = s.style === 'park' ? 'brownstone' : s.style; street(st, { endZ: -30 }); const nm = shortName(stop.name); put(SET.ICON.museum(sc, nm, N, { stone: /moma|whitney|summit/i.test(nm) ? '#c9ccd0' : undefined }), 0, 0, -44, 1); if (/summit/i.test(nm)) add(sc, box(24, 300, 24, .4), clay('#a9b4c2', { m: .4, r: .25 }), 0, 150, -90); LZ = -44; H = 20; break }
      case 'holiday': { street(s.style === 'park' ? 'midtown' : s.style, { endZ: -36 }); for (let i = 0; i < 6; i++) booth(sc, -14 + i * 5.6, -36, N); windowsDisplay(sc, N); LZ = -40; H = 10; break }
      case 'eat': { street(s.style === 'park' ? 'brownstone' : s.style, { endZ: -16 }); put(SET.eatery(sc, stop, N, r), 0, 0, -14, 1); eat = true; mode = 'eat'; LZ = -14; H = 5; break }
      default: { street(s.style, { endZ: -30 }); this.poster(sc, stop, N); LZ = -34; H = 10 }
    }
    const spin = sc.getObjectByName('spin'), bulbs = sc.getObjectByName('bulbs'), train = sc.getObjectByName('train');
    if (spin) this.upd.push((t, dt) => spin.rotation.y += dt * .5);
    if (train) this.upd.push(t => train.children.forEach(c => { const a = t * .6 + c.userData.k * .32; c.position.set(Math.cos(a) * 6, 0, Math.sin(a) * 6); c.rotation.y = -a }));
    // skaters for the rink
    if (skate) for (let i = 0; i < 6; i++) { const p = passerby(r); sc.add(p.root); const ph = r() * 6.28, rad = mix(4, 7, r()); this.upd.push((t, dt, tq) => { const a = ph + t * .35; p.root.position.set(Math.cos(a) * rad * 1.5, .25, -26 + Math.sin(a) * rad * .8); p.root.rotation.y = -a; pose(p, tq, 'skate', {}) }) }
    // choreography
    const y0 = this.ferryY || 0, X = lane ? [lane - .9, lane, lane + .9] : [-1.1, 0, 1.1], stopZ = fix ? fix[1] : eat ? -9.5 : LZ + clamp(H * (up ? .85 : .6) + 8, 14, 105);
    const zStart = fix ? fix[0] : stopZ + 14, walkEnd = s.dur * .42, flashAt = s.dur * .74;
    this.flashAt = mode === 'selfie' ? flashAt : s.dur * .8; this.flashed = false;
    const tableSeat = i => { const a = [-2.3, Math.PI / 2 + .2, .8][i]; return [Math.cos(a) * 1.9, -10.8 + Math.sin(a) * 1.9, -a + Math.PI / 2] };
    this.charf = (t, tq) => F.forEach((f, i) => {
      const k = clamp((t - i * .15) / walkEnd, 0, 1);
      let x = X[i], z = mix(zStart, stopZ, ease(k)) + [.3, 0, .4][i], m = k < 1 ? 'walk' : 'stand', rot = Math.PI, look = 0, upk = false;
      if (eat && k >= 1) { const [sx, sz, sr] = tableSeat(i); x = sx; z = sz; rot = sr + Math.PI; m = 'eat' }
      else if (skate && k >= 1) { const a = t * .5 + i * .5; x = Math.cos(a) * 5; z = -26 + Math.sin(a) * 3.4; rot = -a; m = 'skate' }
      else if (k >= 1) {
        const tt = t - walkEnd;
        if (tt < 1.6 && (up || inside)) { m = 'stand'; upk = true }
        else { rot = 0; m = mode === 'selfie' && i === 1 && t > flashAt - 1.4 && t < flashAt + .9 ? 'selfie' : (t > flashAt - 1.4 && t < flashAt + .9) ? (i === 0 ? 'wave' : 'cheer') : 'stand'; look = i === 1 ? 0 : (i === 0 ? .35 : -.35) }
      }
      if (m === 'walk' && eat) { x = mix(X[i], tableSeat(i)[0], clamp(k * 1.2 - .2, 0, 1)) }
      f.root.position.set(x, y0 + (skate && k >= 1 ? .25 : 0), z); f.root.rotation.y = rot;
      this.poseF(f, i, tq, m, t, { look, up: upk });
    });
    const tgt = () => F[1].root.position;
    this.camf = t => {
      const c = tgt();
      if (eat) { const a = mix(.5, 2.6, t / s.dur); return { p: V(Math.cos(a) * 5.4, 2.4 + y0, -10.8 + Math.sin(a) * 5.4), l: V(0, 1.2, -11) } }
      if (skate) { const a = t * .15; return t < walkEnd ? { p: V(0, 2.2, -2 + 0 * a), l: V(0, 1.2, -26) } : { p: V(Math.cos(a) * 12, 3, -26 + Math.sin(a) * 9 + 4), l: V(c.x, 1.2, c.z) } }
      if (t < walkEnd + (up || inside ? 1.6 : .4)) { const k = clamp(t / (walkEnd + 1.6), 0, 1); return { p: V(c.x + 1.6, y0 + mix(1.1, 3, k), c.z + mix(6, 4.5, k)), l: V(0, y0 + mix(2, H * .55, ease(k)), LZ) } }
      const k = clamp((t - walkEnd) / (s.dur - walkEnd), 0, 1);
      return { p: V(c.x + mix(1.3, .5, k), y0 + (up ? 1.05 : 1.6), c.z + mix(7.6, 6.2, k)), l: V(c.x, y0 + (up ? 2.3 : 1.45) + mix(0, Math.min(H * .02, .8), k), c.z - 2) };
    };
    this.sunAt(V(0, 0, (stopZ + LZ) / 2));
  }
  poster(sc, stop, N) { // a lit billboard with the real photo, for places without their own model
    const g = grp(sc, 0, 0, -34); add(g, box(16, 10, .6, .2), clay('#222'), 0, 9, 0); add(g, box(.5, 5, .5, .1), '#333', 0, 2.5, 0);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(15, 9), new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false })); m.position.set(0, 9, .32); g.add(m);
    m.material.map = signTexFor(shortName(stop.name), stop.kind); m.material.needsUpdate = true;
    sign(g, shortName(stop.name), 14, 1.6, { bg: '#111', fg: '#fccc0a', lit: 1 }, 0, 15, .2);
    const u = this.pics[stop.name]; if (u) new THREE.TextureLoader().setCrossOrigin('anonymous').load(u, t => { t.colorSpace = THREE.SRGBColorSpace; m.material.map = t; m.material.color.set('#fff'); m.material.needsUpdate = true });
  }
  sunAt(c) { this.sunC = c; this.sunFollow = false; this.placeSun(c) }
  placeSun(c) {
    const el = Math.max(this.sky.el, 8) * Math.PI / 180, az = this.sky.night > .6 ? 2.2 : mix(.6, -.9, clamp((this.sh.at - 540) / 420, 0, 1));
    this.sun.position.set(c.x + Math.cos(az) * Math.cos(el) * 80, c.y + Math.sin(el) * 80, c.z + Math.sin(az) * Math.cos(el) * 80); this.sun.target.position.copy(c);
  }
  poseF(f, i, tq, mode, t, x = {}) {
    const c = this.cue(); const talk = c && c.who === i;
    let look = x.look || 0; if (c && !talk && mode !== 'sit') look = (c.who - i) * -.35; if (talk) look = i === 1 ? .3 : (i === 0 ? -.4 : .4);
    pose(f, tq, mode, { talk, look: mode === 'walk' ? look * .8 : look, up: x.up });
  }
  cue() { const s = this.sh; return s && s.cues.find(c => this.t >= c.t0 && this.t < c.t1) }
  /* ---------- HUD ---------- */
  place(s) {
    const el = this.$('.nm-place');
    el.classList.remove('on');
    if (s.type !== 'arrive' && s.type !== 'homeOut' && s.type !== 'homeIn') return;
    const st = s.stop;
    el.querySelector('small').textContent = s.type === 'arrive' ? `Stop ${s.j + 1} of ${this.D.stops.length} · ${st.kind || ''}` : s.type === 'homeOut' ? 'Leaving home' : 'Back home';
    el.querySelector('b').textContent = s.type === 'arrive' ? shortName(st.name) : (this.D.home && this.D.home.name) || 'Home'; el.classList.toggle('long', el.querySelector('b').textContent.length > 18);
    el.querySelector('em').textContent = s.type === 'arrive' ? [s.names.n ? `${s.names.street} & ${s.names.avenue}` : s.names.hood || '', clock(s.at)].filter(Boolean).join(' · ') : `${clock(s.at)}${s.type === 'homeIn' ? ` · ${this.D.walkMi} mi on foot today` : ''}`;
    setTimeout(() => { if (this.sh === s) el.classList.add('on') }, 900);
    setTimeout(() => { if (this.sh === s) el.classList.remove('on') }, 6200);
  }
  legLabel(s) {
    const el = this.$('.nm-leg');
    if (s.type === 'walk') el.innerHTML = `<span>🚶</span>${esc(s.label)}${s.names.street ? `<small>${esc(s.names.street)}${s.names.avenue ? ' · ' + esc(s.names.avenue) : ''}</small>` : ''}`;
    else if (s.type === 'platform' || s.type === 'ride') { const g = s.line; el.innerHTML = `<i class="nm-lb" style="background:${g.col};color:${g.tc || '#fff'}">${esc(g.line || 'M')}</i>${g.dir ? `${esc(g.dir)} · ` : ''}${esc(g.from)} → ${esc(g.to)}<small>${g.toward ? `toward ${esc(g.toward)} · ` : ''}${g.stops ? `${g.stops} ${g.stops === 1 ? 'stop' : 'stops'}` : ''}${s.above ? ' · above ground' : ''}</small>` }
    else el.innerHTML = '';
    el.classList.toggle('on', !!el.innerHTML);
  }
  titleCard() {
    const D = this.D, S = this.song;
    this.$('.nm-titlec').innerHTML = `<div><small>Day ${D.day + 1} · ${esc(D.date)}</small><h1>${esc(D.title)}</h1><p>${D.stops.length} stops · ${esc(D.people.join(', '))}</p><p class="nm-np">♪ ${esc(S.title)} <span>· ${esc(S.artist)}</span></p></div>`;
  }
  endCard() {
    const D = this.D, card = this.$('.nm-end');
    const pics = D.stops.map((s, i) => `<figure style="--r:${(hash(s.name) % 9) - 4}deg"><div class="ph"${this.pics[s.name] ? ` style="background-image:url('${esc(this.pics[s.name])}')"` : ''}>${this.pics[s.name] ? '' : esc(shortName(s.name)[0])}</div><figcaption>${esc(shortName(s.name))}<small>${clock(D.arr[i])}</small></figcaption></figure>`).join('');
    const nx = D.make && D.day + 1 < D.days ? D.make(D.day + 1, true) : null;
    card.innerHTML = `<div class="in"><small>That was Day ${D.day + 1}</small><h2>${esc(D.title)}</h2><p>${D.stops.length} stops · ${D.walkMi} miles on foot · back ${clock(D.end)}</p><div class="nm-book">${pics}</div>
      <div class="nm-acts"><button data-k="replay">↺ Watch again</button>${nx ? `<button data-k="nextday" class="pri">Day ${D.day + 2}: ${esc(SONGS[(D.day + 1) % SONGS.length].title)} ▶</button>` : ''}<button data-k="close">Back to the map</button></div></div>`;
  }
  polaroid(s) {
    const u = this.pics[s.stop.name], box = this.$('.nm-polas');
    const f = document.createElement('figure'); f.style.setProperty('--r', `${(hash(s.stop.name) % 11) - 5}deg`);
    f.innerHTML = `<div class="ph"${u ? ` style="background-image:url('${esc(u)}')"` : ''}>${u ? '' : esc(shortName(s.stop.name)[0])}</div><figcaption>${esc(shortName(s.stop.name))}<small>${clock(s.at)}</small></figcaption>`;
    box.appendChild(f); requestAnimationFrame(() => f.classList.add('in')); setTimeout(() => f.classList.add('parked'), 2600);
    while (box.children.length > 5) box.firstChild.remove();
  }
  bubbles(s) {
    const c = this.cue(), W = innerWidth, Hh = innerHeight, v = new THREE.Vector3();
    const cap = this.$('.nm-cap');
    let capT = '';
    this.root.querySelectorAll('.nm-bub').forEach((b, i) => {
      const on = this.cc && c && c.who === i && this.friends[i].root.visible;
      if (!on) { b.classList.remove('on'); return }
      this.friends[i].head.getWorldPosition(v); v.y += .5; v.project(this.cam);
      const x = (v.x * .5 + .5) * W, y = (-v.y * .5 + .5) * Hh, ok = v.z < 1 && x > 40 && x < W - 40 && y > 70 && y < Hh - 120;
      if (!ok) { b.classList.remove('on'); capT = `<b>${esc(this.D.people[i])}</b> ${esc(c.text)}`; return }
      if (b.dataset.t !== c.text) { b.querySelector('span').textContent = c.text; b.dataset.t = c.text }
      b.style.transform = `translate(${clamp(x, 150, W - 150)}px,${clamp(y, 210, Hh - 130)}px) translate(-50%,-100%)`; b.classList.add('on');
    });
    cap.innerHTML = capT; cap.classList.toggle('on', !!capT && this.cc);
  }
  minimap(s, k) {
    const cv = this.$('.nm-map'), x = cv.getContext('2d'), W = cv.width, P = this.paths;
    x.clearRect(0, 0, W, W);
    const li = s.leg ?? 0, path = P[li] || [], all = P.flat();
    if (!all.length) return;
    // where we are on the current leg
    let here = path.length ? path[Math.min(path.length - 1, Math.floor(clamp(k, 0, 1) * (path.length - 1)))] : all[0];
    if (s.type === 'arrive') { here = [s.stop.lng, s.stop.lat] } else if (s.type === 'homeOut') here = path[0] || here;
    const sc = 26000, rot = -29 * Math.PI / 180, cl = Math.cos(here[1] * Math.PI / 180);
    const pr = p => { const dx = (p[0] - here[0]) * cl * sc / 360 * 6.28, dy = -(p[1] - here[1]) * sc / 360 * 6.28; return [W / 2 + (dx * Math.cos(rot) - dy * Math.sin(rot)) * 30, W / 2 + (dx * Math.sin(rot) + dy * Math.cos(rot)) * 30] };
    x.fillStyle = '#16324a'; x.fillRect(0, 0, W, W);
    LAND.forEach(([poly, col]) => { x.fillStyle = col; x.beginPath(); poly.forEach((q, j) => { const [a, b] = pr(q); j ? x.lineTo(a, b) : x.moveTo(a, b) }); x.closePath(); x.fill() });
    x.lineCap = x.lineJoin = 'round';
    P.forEach((p, i) => { if (p.length < 2) return; x.strokeStyle = i === li ? '#fccc0a' : 'rgba(255,255,255,.28)'; x.lineWidth = i === li ? 9 : 5; x.beginPath(); p.forEach((q, j) => { const [a, b] = pr(q); j ? x.lineTo(a, b) : x.moveTo(a, b) }); x.stroke() });
    this.D.stops.forEach((st, i) => { const [a, b] = pr([st.lng, st.lat]); x.fillStyle = i <= (s.j ?? -1) || (s.type !== 'arrive' && i < (s.leg ?? 0) + (this.D.home ? 0 : 1)) ? '#fccc0a' : '#fff'; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); x.fillStyle = '#111'; x.font = '800 11px Helvetica,Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(i + 1, a, b + .5) });
    if (this.D.home) { const [a, b] = pr([this.D.home.lng, this.D.home.lat]); x.fillStyle = '#ee352e'; x.fillRect(a - 8, b - 8, 16, 16) }
    x.fillStyle = '#fff'; x.strokeStyle = '#111'; x.lineWidth = 3; x.beginPath(); x.arc(W / 2, W / 2, 13, 0, 7); x.fill(); x.stroke();
    x.fillStyle = '#ee352e'; x.beginPath(); x.arc(W / 2, W / 2, 6, 0, 7); x.fill();
  }
  /* ---------- the loop ---------- */
  loop(now) {
    if (this.dead) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(.05, (now - this.last) / 1000) * (this.playing ? this.speed : 0); this.last = now;
    if (this.frozen) return;
    this.step(dt, now); this.comp.render();
  }
  /* for checking a frame: jump to a shot and a moment in it */
  seek(i, t) { this.frozen = true; this.go(i); const n = Math.ceil(t * 30); for (let k = 0; k < n; k++) this.step(t / n, k * 33); this.comp.render() }
  step(dt, now) {
    const s = this.sh; this.t += dt;
    if (this.t >= s.dur) { if (this.i < this.shots.length - 1 && !this.frozen) { this.go(this.i + 1); return } this.t = s.dur; if (this.playing) this.toggle() }
    const t = this.t, tq = Math.floor(t * 12) / 12; // the figures move on twos, like stop motion
    this.upd.forEach(f => f(t, dt, tq));
    this.pass.forEach(q => { const z = q.z0 + ((t * q.sp + 1000) % (q.len + 30)) * (q.sp > 0 ? 1 : 1) - 15; q.p.root.position.set(q.x, 0, q.sp > 0 ? (q.z0 - q.len) + ((t * q.sp + q.len * 5) % (q.len + 20)) : q.z0 - ((t * -q.sp) % (q.len + 20)) + 10); pose(q.p, tq, 'walk', { speed: 6.5 }) });
    if (this.charf) this.charf(t, tq);
    const c = this.camf(t);
    // a hand-held drift on top of the move
    c.p.x += Math.sin(t * .9) * .05; c.p.y += Math.sin(t * 1.3) * .04;
    this.cam.position.copy(c.p); this.cam.lookAt(c.l);
    const ctr = this.friends[1].root.position;
    if (this.sunFollow) this.placeSun(V(ctr.x, 0, ctr.z)); else this.placeSun(this.sunC);
    this.fill.position.set(ctr.x - 2, ctr.y + 5, ctr.z - 3); this.fill2.position.set(ctr.x + 3, ctr.y + 4, ctr.z + 6);
    if (this.snowing) { const p = this.snow.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (1.1 + (i % 7) * .12); if (y < -2) y += 40; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(t + i) * dt * .2) } p.needsUpdate = true; this.snow.position.set(this.cam.position.x, 0, this.cam.position.z - 12) }
    if (s.type === 'arrive' && !this.flashed && t > this.flashAt) { this.flashed = true; const f = this.$('.nm-flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); this.polaroid(s) }
    // HUD
    const nx = this.shots[this.i + 1], k = t / s.dur, mins = s.type === 'arrive' || s.type === 'title' || s.type === 'end' ? s.at + (s.stop ? Math.min(+s.stop.mins || 0, 999) * k * .25 : 0) : mix(s.at, nx ? nx.at : s.at, k);
    this.$('.nm-clock').textContent = clock(mins);
    this.minimap(s, mix(s.prog ?? 0, s.prog1 ?? s.prog ?? 0, k));
    this.bubbles(s);
    const cur = this.root.querySelector(`.nm-prog i[data-i="${this.i}"] u`); if (cur) cur.style.width = (k * 100) + '%';
    this.film.uniforms.time.value = now / 1000;
  }
}
// the five boroughs and New Jersey, roughly, for the round map
const CP = [[-73.9581, 40.8007], [-73.9493, 40.7969], [-73.9730, 40.7644], [-73.9819, 40.7681]];
const LAND = [
  [[[-74.3, 40.6], [-74.06, 40.6], [-74.03, 40.7], [-74.015, 40.75], [-73.98, 40.8], [-73.95, 40.85], [-73.92, 40.95], [-74.3, 40.95]], '#2b3446'],
  [[[-74.26, 40.5], [-74.05, 40.6], [-74.07, 40.645], [-74.2, 40.645]], '#2b3446'],
  [[[-74.04, 40.57], [-73.7, 40.57], [-73.7, 40.8], [-73.88, 40.79], [-73.915, 40.78], [-73.935, 40.77], [-73.945, 40.755], [-73.962, 40.74], [-73.97, 40.72], [-73.98, 40.705], [-73.995, 40.7], [-74.02, 40.685], [-74.04, 40.65]], '#2b3446'],
  [[[-73.933, 40.8], [-73.78, 40.8], [-73.78, 40.92], [-73.92, 40.92], [-73.912, 40.873], [-73.928, 40.84], [-73.934, 40.81]], '#2b3446'],
  [MANH, '#3a4459'], [CP, '#2f5a3e'],
];
function signTexFor(name, kind) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 460; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 768, 460); g.addColorStop(0, '#1b2a4a'); g.addColorStop(1, '#3a1b3a'); x.fillStyle = g; x.fillRect(0, 0, 768, 460);
  x.fillStyle = '#fccc0a'; x.font = '700 30px Helvetica,Arial'; x.textAlign = 'center'; x.fillText(String(kind || '').toUpperCase(), 384, 150);
  x.fillStyle = '#fff'; let fs = 86; x.font = `800 ${fs}px Helvetica,Arial`; while (x.measureText(name).width > 700 && fs > 30) { fs -= 4; x.font = `800 ${fs}px Helvetica,Arial` } x.fillText(name, 384, 260);
  x.fillStyle = '#ffffff99'; x.font = '500 28px Helvetica,Arial'; x.fillText('NEW YORK CITY', 384, 330);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function tor_() { return new THREE.TorusGeometry(.35, .1, 8, 20) }
function cylT() { const g = new THREE.CylinderGeometry(6, 14, 300, 4); g.translate(0, 150, 0); return g }
function booth(sc, x, z, N) { const g = grp(sc, x, 0, z); add(g, box(4, 2.6, 3, .1), clay('#e8dcc4'), 0, 1.3, 0); add(g, box(4.4, .3, 3.6, .1), clay('#b71c1c'), 0, 2.9, 0, { rx: -.12 }); for (let i = 0; i < 7; i++) add(g, sph(.08, 6, 5), clay('#ffe28a', { e: N ? 4 : .5, flat: 1 }), -1.8 + i * .6, 2.65, 1.65, { cast: false }); return g }
function trees(sc, r, N, snow, z0 = 0) { for (let i = 0; i < 30; i++) { const x = (r() < .5 ? -1 : 1) * (8 + r() * 30), z = z0 + 20 - r() * 90; SET.tree(sc, x, z, r, r() < .3, N, snow) } }
function windowsDisplay(sc, N) { [-1, 1].forEach(sd => { for (let i = 0; i < 3; i++) { const g = grp(sc, sd * 9.3, 0, 6 - i * 9); add(g, box(.3, 3.2, 5, .1), clay(N ? '#ffe9c2' : '#f6efe2', { e: N ? 1.4 : .5 }), 0, 1.9, 0, { cast: false }); add(g, cone(.9, 2.2, 10), clay('#1d5a33'), -sd * .6, 1.4, -1); for (let k = 0; k < 3; k++) add(g, box(.6, .6, .6, .05), clay(['#c0392b', '#2980b9', '#f1c40f'][k]), -sd * .7, .6, k - .5) } }) }

export const ST = { M: null };
