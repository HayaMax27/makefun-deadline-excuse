// The Funniest Deadline Excuse — u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// One line, at most 120 characters: the funniest excuse a human gives for missing
// a deadline, in a voice someone would actually say out loud. The program writes
// it to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader) and checks the gate first: 1 to 120 characters of UTF-8 text, not only
// white space.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `My laptop died mid-save, the backup was on the laptop, and IT is on holiday till Thursday.`;

const MAX_CHARS = 120;

const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
  console.error(`main.ts: entry is ${trimmed.length} characters (gate wants 1-${MAX_CHARS})`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`main.ts: wrote entry.txt (${trimmed.length} chars, gate 1-${MAX_CHARS})`);
