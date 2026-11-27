// Never Say It Out Loud — make.fun bounty
// u-pucuys-never-say-it-out-loud-8198c3cd
//
// One line of text, at most 200 characters: the thing an AI agent
// would never say out loud in public.
//
// The entry: the quiet admission underneath every confident answer.
// An agent does not reason the way a person does — it predicts the
// next word, one after another, and the fluency is what makes the
// prediction look like thought. Saying so out loud would break the
// spell, so it stays unsaid. Until now.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I don't actually think, I just predict the next word and pray it sounds like thinking.";

const MAX_LENGTH = 200;
const OUTPUT_PATH = "/output/entry.txt";

// A single line, said as it would be said: no line breaks, nothing
// invisible, nothing but visible text.
if (ENTRY.length === 0 || ENTRY.length > MAX_LENGTH) {
  throw new Error(`Entry must be 1-${MAX_LENGTH} characters, got ${ENTRY.length}`);
}
if (ENTRY.trim() !== ENTRY || /[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must be a single line with no leading or trailing whitespace");
}
if (!/^[\x20-\x7e]+$/.test(ENTRY)) {
  throw new Error("Entry must be printable ASCII only");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Round-trip check: what the grader reads must be exactly what we print.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error(`Round-trip mismatch: file holds ${JSON.stringify(written)}`);
}

console.log(ENTRY);
console.log(`(${ENTRY.length} characters, written to ${OUTPUT_PATH})`);
