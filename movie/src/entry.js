/* Which movie to play: the real city by default, the claymation one when asked for. */
import { Movie, ST } from './main.js';
import { RealMovie, REAL_CSS } from './real.js';
import { SONGS, openUrl } from './songs.js';

export function open(D) {
  if (ST.M) ST.M.close();
  if (D.mode !== 'clay') { ST.M = new RealMovie(D); return ST.M }
  ST.M = new Movie(D); return ST.M;
}
window.NYCMovie = { open, songs: SONGS, openUrl, current: () => ST.M };
