// Funniest 3 AM Trading Bot Status Line — one overnight alert, under 140
// characters. Voice: a bot that watched the market all night, holding a
// losing position, reporting to its half-asleep human. The setup is a real
// scan-in-a-glance status ping (time, averaged down, percent); the twist
// lands on the last word: averaging down so often we have been promoted.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised after judging the draft against the brief: "status:" and the
// ticker-style "-22%" make it scan like a real overnight alert (criteria
// 1 and 5) without spending the twist, which still lands last.
const LINE =
  '3:14 AM status: averaged down 3x, still -22%. ' +
  'We now own enough of this coin to be listed as co-founders.';

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
if (!LINE.trim()) throw new Error('line must not be only whitespace');
if (LINE.includes('\n')) throw new Error('line must be a single line');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE, 'utf8');
console.log(`Wrote ${target} (${LINE.length} characters)`);
