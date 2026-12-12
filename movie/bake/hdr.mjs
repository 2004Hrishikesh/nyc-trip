import { PMTiles } from 'pmtiles';
const U = t => `https://overturemaps-extras-us-west-2.s3.us-west-2.amazonaws.com/tiles/2026-11-18.0/${t}.pmtiles`;
for (const t of ['buildings', 'transportation', 'base']) { const p = new PMTiles(U(t)); const h = await p.getHeader(); const m = await p.getMetadata(); console.log(t, h.minZoom, h.maxZoom, JSON.stringify((m.vector_layers || []).map(l => [l.id, l.minzoom, l.maxzoom, Object.keys(l.fields || {}).slice(0, 25).join(',')]))) }
