// Drop It Like It's Prod — make.fun bounty
// u-cukimbekk-drop-it-like-it-s-prod-97590611.
//
// The entry is a single line, at most 140 characters: the most
// drop-it-like-it's-prod deploy confession. The line is built as a
// two-act tragedy in one breath — the innocent changelog phrase every
// engineer has typed ("no user impact expected") and then the same
// document returning as evidence ("Exhibit A in the postmortem"). It
// lands because the joke is not the failure; it is the paperwork. The
// deploy is the crime, the changelog is the confession, and Friday at
// 5pm is the timestamp nobody can argue with.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I deployed on a Friday at 5pm with 'no user impact expected' in the changelog — the changelog is now Exhibit A in the postmortem.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error('entry refusal: the line must not carry leading or trailing padding');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
