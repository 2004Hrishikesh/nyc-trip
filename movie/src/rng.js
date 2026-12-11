export function rng(seed) {
  let s = (Math.abs(seed | 0) % 2147483646) + 1;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  r.pick = a => a[Math.floor(r() * a.length) % a.length];
  r.range = (a, b) => a + (b - a) * r();
  return r;
}
export const hash = str => { let h = 2166136261; for (const c of String(str)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 };
