/* The three friends (and passers-by) as clay figures with knees, mittens, beanies and scarves.
   Poses are driven by pose(): walk, stand, sit, selfie, wave, ride (hold the pole), skate. */
import { THREE, clay, box, sph, cap, cyl, tor, add, grp } from './clay.js';

const HALF = new THREE.SphereGeometry(.215, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2);

export function person(o = {}) {
  const root = new THREE.Group(), body = grp(root);
  const jacket = clay(o.jacket || '#f7c948'), pants = clay(o.pants || '#2d3a55'), skin = clay(o.skin || '#c68a5e'), shoe = clay(o.shoe || '#222');
  const leg = side => {
    const hip = grp(body, side * .11, .86, 0);
    add(hip, cap(.09, .26), pants, 0, -.2, 0);
    const knee = grp(hip, 0, -.42, 0);
    add(knee, cap(.085, .26), pants, 0, -.18, 0);
    add(knee, box(.17, .11, .3, .05), shoe, 0, -.4, .05);
    return { hip, knee };
  };
  const L = leg(-1), R = leg(1);
  const torso = add(body, cap(.25, .34), jacket, 0, 1.16, 0, { s: [1, 1, .82] });
  if (o.puffer !== false) [1.02, 1.18, 1.32].forEach(y => add(body, tor(.235, .025), jacket, 0, y, 0, { rx: Math.PI / 2, s: [1, .82, 1] }));
  add(body, box(.02, .4, .02, .005), '#e6e6e6', 0, 1.16, .2, { cast: false });
  const scarf = clay(o.scarf || '#ee352e');
  add(body, tor(.15, .065), scarf, 0, 1.45, 0, { rx: Math.PI / 2 });
  add(body, box(.1, .32, .05, .02), scarf, .08, 1.28, .2, { rz: .12 });
  const arm = side => {
    const sh = grp(body, side * .31, 1.38, 0);
    add(sh, cap(.08, .22), jacket, 0, -.16, 0);
    const el = grp(sh, 0, -.32, 0);
    add(el, cap(.075, .18), jacket, 0, -.12, 0);
    add(el, sph(.085), clay(o.mitt || '#333'), 0, -.3, 0);
    return { sh, el };
  };
  const AL = arm(-1), AR = arm(1);
  const head = grp(body, 0, 1.7, 0);
  add(head, sph(.21), skin, 0, 0, 0, { s: [1, 1.04, .96] });
  add(head, sph(.06), skin, 0, -.02, .2, { s: [.8, .9, .8] }); // nose
  [-1, 1].forEach(s => add(head, sph(.045), skin, s * .2, 0, 0, { s: [.5, 1, .8] })); // ears
  const eyes = [];
  [-1, 1].forEach(s => {
    const e = grp(head, s * .078, .045, .172);
    add(e, sph(.054, 12, 10), clay('#fbfbf6', { r: .3, flat: 1 }), 0, 0, 0, { s: [1, 1.12, .8], cast: false });
    add(e, sph(.028, 10, 8), clay('#111', { r: .2, flat: 1 }), 0, 0, .042, { cast: false });
    add(e, sph(.009, 6, 5), clay('#fff', { e: 1, flat: 1 }), .01, .012, .066, { cast: false });
    add(head, box(.085, .02, .03, .009), clay(o.hair || '#1b1410'), s * .08, .125, .19, { rz: -s * .14, cast: false });
    eyes.push(e);
  });
  const mouth = add(head, sph(.05, 12, 8), clay('#4a1b1b', { flat: 1 }), 0, -.09, .175, { s: [1.1, .3, .5], cast: false });
  if (o.hat !== false) {
    const hat = clay(o.hat || '#2f6fdb');
    add(head, HALF, hat, 0, .03, 0, { s: [1.04, 1.12, 1.04] });
    add(head, tor(.2, .045), hat, 0, .05, 0, { rx: Math.PI / 2 });
    add(head, sph(.07), clay(o.pom || '#fff'), 0, .29, 0);
  } else add(head, HALF, clay(o.hair || '#1b1410'), 0, .02, -.01, { s: [1.04, 1.02, 1.06] });
  [-1, 1].forEach(s => add(head, sph(.06), clay(o.hair || '#1b1410'), s * .16, .02, -.08));
  // a phone in the right hand, shown for the selfie
  const phone = add(AR.el, box(.09, .17, .02, .01), '#111', 0, -.38, .06, { cast: false }); phone.visible = false;
  const P = { root, body, L, R, AL, AR, head, mouth, torso, phone, eyes, talk: 0, look: 0, phase: Math.random() * 6, blink: 2 + Math.random() * 3 };
  root.traverse(m => { if (m.isMesh) m.castShadow = true });
  return P;
}

const lerp = (a, b, k) => a + (b - a) * k;
/* t: stop-motion time (stepped), mode, talking 0/1, extra: {speed, look} */
export function pose(P, t, mode, x = {}) {
  const { L, R, AL, AR, body, head, mouth } = P;
  const ph = t * (x.speed || 7.2) + P.phase;
  let hipL = 0, hipR = 0, kL = 0, kR = 0, sL = 0, sR = 0, eL = 0, eR = 0, bob = 0, lean = 0, sz = 0, by = 0;
  AL.sh.rotation.z = -.12; AR.sh.rotation.z = .12; P.phone.visible = false;
  if (mode === 'walk') {
    const s = Math.sin(ph), c = Math.cos(ph);
    hipL = s * .5; hipR = -s * .5; kL = Math.max(0, -c) * .75 + .05; kR = Math.max(0, c) * .75 + .05;
    sL = -s * .42; sR = s * .42; eL = -.35; eR = -.35; bob = Math.abs(Math.cos(ph)) * .05; lean = .06; sz = s * .05;
  } else if (mode === 'skate') {
    const s = Math.sin(ph * .5);
    hipL = s * .35 - .1; hipR = -s * .35 - .1; kL = kR = .35; sL = -.3; sR = -.3; AL.sh.rotation.z = -.9; AR.sh.rotation.z = .9; lean = .25; sz = s * .12; by = -.06;
  } else if (mode === 'sit') {
    hipL = hipR = -1.5; kL = kR = 1.5; sL = sR = -.35; eL = eR = -.7; by = -.38;
  } else if (mode === 'eat') {
    hipL = hipR = -1.5; kL = kR = 1.5; by = -.38; sL = -.4; eL = -.6; const k = (Math.sin(ph * .55) + 1) / 2; sR = -.6 - k * .7; eR = -1.2 - k * .6;
  } else if (mode === 'ride') {
    sR = Math.PI * .92; AR.sh.rotation.z = .25; eR = 0; sL = .05; eL = -.4; sz = Math.sin(t * 1.7) * .04;
  } else if (mode === 'selfie') {
    sR = -1.9; AR.sh.rotation.z = .55; eR = -.35; P.phone.visible = true; sL = .1; AL.sh.rotation.z = -.9; eL = -1.1;
  } else if (mode === 'wave') {
    sR = Math.PI * .85; AR.sh.rotation.z = .3 + Math.sin(ph * 1.6) * .35; eR = -.3;
  } else if (mode === 'point') {
    sR = -1.45; eR = 0; AR.sh.rotation.z = .1;
  } else if (mode === 'cheer') {
    const k = Math.abs(Math.sin(ph * .8)); sR = sL = Math.PI * .9; AR.sh.rotation.z = .4; AL.sh.rotation.z = -.4; bob = k * .14;
  } else { // stand
    sL = Math.sin(t * 1.3 + P.phase) * .04; sR = -sL; bob = Math.sin(t * 2 + P.phase) * .008;
  }
  L.hip.rotation.x = hipL; R.hip.rotation.x = hipR; L.knee.rotation.x = kL; R.knee.rotation.x = kR;
  AL.sh.rotation.x = sL; AR.sh.rotation.x = sR; AL.el.rotation.x = eL; AR.el.rotation.x = eR;
  body.position.y = bob + by; body.rotation.x = lean; body.rotation.z = sz;
  // talking: mouth flaps and the head bobs a little; look: turn the head toward the friend you are talking to
  const talk = x.talk ? (Math.sin(t * 19) * .5 + .5) * (Math.sin(t * 7.3) * .3 + .7) : 0;
  mouth.scale.y = lerp(.3, 1.15, talk); mouth.scale.x = lerp(1.1, .85, talk);
  head.rotation.y = lerp(head.rotation.y, (x.look || 0), .2);
  head.rotation.x = (x.up ? -.45 : 0) + (x.talk ? Math.sin(t * 5) * .06 : 0);
  // blink
  const bl = ((t + P.phase) % P.blink) < .12;
  P.eyes.forEach(e => e.scale.y = bl ? .15 : 1.1);
}

export const FRIENDS = [
  { jacket: '#f7c948', hat: '#2f6fdb', pom: '#fff', scarf: '#ee352e', skin: '#b97b52', hair: '#1a120d', pants: '#2b3550', mitt: '#2f6fdb' },
  { jacket: '#ee352e', hat: '#f2f2f2', pom: '#ee352e', scarf: '#1d1d1d', skin: '#a86b45', hair: '#130d09', pants: '#3a3a3a', mitt: '#1d1d1d' },
  { jacket: '#2f6fdb', hat: '#fccc0a', pom: '#111', scarf: '#f7c948', skin: '#c99068', hair: '#241812', pants: '#4b3b2a', mitt: '#fccc0a' },
];
const COATS = ['#5a5f6b', '#6b4f3a', '#2e3b4e', '#7a2e35', '#3f5a45', '#8b8b85', '#1f1f24', '#a0703f', '#4a3f6b'];
const SKINS = ['#e3b28d', '#c68a5e', '#8d5a3b', '#f0c9a8', '#a86b45', '#5e3b26'];
export function passerby(r) {
  return person({ jacket: r.pick(COATS), hat: r() < .5 ? r.pick(COATS) : false, pom: r.pick(COATS), scarf: r.pick(COATS), skin: r.pick(SKINS), hair: r.pick(['#1b1410', '#3b2a1e', '#6b4a2a', '#151515', '#8a8a8a']), pants: r.pick(['#222', '#2d3a55', '#3a3a3a', '#5b4a3a']), mitt: '#222', puffer: r() < .4 });
}
