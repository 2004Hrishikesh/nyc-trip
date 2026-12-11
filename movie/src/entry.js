/* Which movie to play: the real city when there's a Google key, the claymation one otherwise. */
import { Movie, ST } from './main.js';
import { RealMovie, CFG, REAL_CSS } from './real.js';
import { SONGS, openUrl } from './songs.js';

const getKey = () => { try { const u = new URLSearchParams(location.search).get('gkey'); if (u) { localStorage.setItem('nyc-gkey', u); return u } return localStorage.getItem('nyc-gkey') || '' } catch (e) { return '' } };
function ask(D) {
  if (!document.getElementById('nm-real-css')) { const s = document.createElement('style'); s.id = 'nm-real-css'; s.textContent = REAL_CSS; document.head.appendChild(s) }
  const w = document.createElement('div'); w.className = 'nm-key';
  w.innerHTML = `<form><h2>Walk the real New York</h2><p>The movie walks your exact routes through Google's 3D scan of the city. Paste your Google Maps API key once (Map Tiles API turned on). It stays in this browser only.</p><input name="k" placeholder="AIza…" autocomplete="off" spellcheck="false" aria-label="Google Maps API key"><div><button type="submit">Play Day ${D.day + 1}</button><button type="button" data-k="clay">Claymation version</button><button type="button" data-k="x">Cancel</button></div></form>`;
  document.body.appendChild(w); const inp = w.querySelector('input'); setTimeout(() => inp.focus(), 50);
  w.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const k = inp.value.trim(); if (!k) return; try { localStorage.setItem('nyc-gkey', k) } catch (x) { } w.remove(); open(D) });
  w.addEventListener('click', e => { const k = e.target.dataset && e.target.dataset.k; if (k === 'clay') { w.remove(); open({ ...D, mode: 'clay' }) } else if (k === 'x') { w.remove(); if (D.onClose) D.onClose() } });
  return null;
}
export function open(D) {
  if (ST.M) ST.M.close();
  if (D.mode !== 'clay') {
    const k = getKey(); if (!k) return ask(D);
    CFG.key = k; if (D.draco) CFG.draco = D.draco;
    ST.M = new RealMovie(D); return ST.M;
  }
  ST.M = new Movie(D); return ST.M;
}
window.NYCMovie = { open, songs: SONGS, openUrl, current: () => ST.M, forgetKey: () => { try { localStorage.removeItem('nyc-gkey') } catch (e) { } } };
