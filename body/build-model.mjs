// Merges the Bone, Muscle and Organ atlas models into body/model.js (one shared coordinate box).
// Run: node body/build-model.mjs   (then node build.mjs)
import { readFileSync, writeFileSync } from 'node:fs';
const SRC = [['bones', 'Skeleton'], ['muscles', 'Muscles'], ['organs', 'Organs']];
const load = t => { const s = readFileSync(new URL('../' + t + '/model.js', import.meta.url), 'utf8'); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); };
const models = SRC.map(([t, sys]) => ({ m: load(t), sys }));
const lo = [0, 1, 2].map(a => Math.min(...models.map(x => x.m.lo[a])));
const hi = [0, 1, 2].map(a => Math.max(...models.map(x => x.m.hi[a])));
const chunks = [], parts = [];
const pad = b => { const r = b.length % 4; return r ? Buffer.concat([b, Buffer.alloc(4 - r)]) : b; };
for (const { m, sys } of models) {
  const buf = Buffer.from(m.data, 'base64'); let off = 0;
  for (const p of m.parts) {
    const pos = new Uint16Array(p.nv * 3);
    for (let k = 0; k < p.nv * 3; k++) {
      const a = k % 3, v = buf.readUInt16LE(off + k * 2) * (m.hi[a] - m.lo[a]) / 65535 + m.lo[a];
      pos[k] = Math.round((v - lo[a]) / (hi[a] - lo[a]) * 65535);
    }
    off += p.nv * 6; off = (off + 3) & ~3;
    const idx = buf.subarray(off, off + p.nt * 6); off += p.nt * 6; off = (off + 3) & ~3;
    chunks.push(pad(Buffer.from(pos.buffer)), pad(Buffer.from(idx)));
    parts.push({ ...p, group: sys + ' · ' + p.group });
  }
}
const out = { credit: models[0].m.credit, lo, hi, parts, data: Buffer.concat(chunks).toString('base64') };
writeFileSync(new URL('./model.js', import.meta.url), '/* 3D model: BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Simplified for this site. Built by build-model.mjs from the bone, muscle and organ atlases. */\nwindow.MODEL3D = ' + JSON.stringify(out) + ';\n');
console.log('ok', parts.length, 'parts', [...new Set(parts.map(p => p.group))].length, 'groups');
