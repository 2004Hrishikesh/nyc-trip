/* One New York song per day, played through Spotify's own player (nothing is copied into the site).
   uri: a Spotify track or playlist. Three songs only came back from Spotify's search inside a one-song playlist
   named after them (marked list:1); "search" opens the song in Spotify directly. "switch" changes the song at a stop. */
export const SONGS = [
  { title: 'Empire State of Mind', artist: 'JAY-Z, Alicia Keys', uri: 'spotify:playlist:5Fn66eOFWSHy3vUfhWO22w', list: 1, why: 'Christmas in Midtown, ending on top of the Empire State Building.' },
  { title: "No Sleep Till Brooklyn", artist: 'Beastie Boys', uri: 'spotify:playlist:1w9U8IiU74ABk6GtudJwqG', list: 1, why: 'Over the Brooklyn Bridge to DUMBO.',
    switch: [{ at: /staten island ferry/i, title: 'C.R.E.A.M.', artist: 'Wu-Tang Clan', uri: 'spotify:track:119c93MHjrDLJTApCVGpvx', why: 'Staten Island’s own, for the ferry.' }] },
  { title: 'N.Y. State of Mind', artist: 'Nas', uri: 'spotify:track:0trHOzAhNpGCsGBEu7dOJo', why: 'Queens on the 7 train. Nas grew up in Queensbridge.' },
  { title: 'Theme From New York, New York', artist: 'Frank Sinatra', uri: 'spotify:playlist:4ZZiB0Jc1PJLiq4GQBlvMZ', list: 1, why: 'Broadway and Times Square.' },
  { title: 'The Message', artist: 'Grandmaster Flash & The Furious Five', uri: 'spotify:track:5DuTNKFEjJIySAyJH1yNDU', why: 'The Bronx, where hip-hop was born.' },
  { title: 'New York State of Mind', artist: 'Billy Joel', uri: 'spotify:track:6yjKlmm7vOszkXEUku1EM1', why: 'A Broadway matinee and the Rockefeller lights.' },
  { title: 'Take the “A” Train', artist: 'Duke Ellington', uri: 'spotify:track:2BuIAKijtji4xpab2QCTBv', why: 'New Year’s Eve uptown in Harlem.' },
  { title: 'I’ll Be There for You', artist: 'The Rembrandts', uri: 'spotify:track:15tHagkk8z306XkyOHqiip', why: 'A Village day past the Friends building.' },
  { title: 'Empire State of Mind (Part II) Broken Down', artist: 'Alicia Keys', uri: 'spotify:track:5sra5UY6sD658OabHL3QtI', why: 'The last night, in Times Square.' },
];
export const openUrl = s => {
  const [, kind, id] = s.uri.split(':');
  return s.list ? `https://open.spotify.com/search/${encodeURIComponent(s.title + ' ' + s.artist.split(',')[0])}` : `https://open.spotify.com/${kind}/${id}`;
};
