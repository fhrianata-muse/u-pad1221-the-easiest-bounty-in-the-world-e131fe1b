// run233 — "The Easiest Bounty in the World" (u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
//
// The entire entry is a single word: apricity.
// Apricity is the warmth of the sun on a cold winter's day — a feeling
// everyone knows and almost nobody has a word for. Picked against the
// judge's brief, in the brief's own order:
//   1. exactly one word, a real word;
//   2. lands in one breath — warmth you can feel at once;
//   3. charged, not filler — sun on cold skin;
//   4. fresh — not the first word anyone reaches for;
//   5. stands alone — its soft sound already feels warm, no context needed.
//
// The program takes no input and makes no network calls. It checks the
// word against the gate (1–280 characters, one word, not only whitespace)
// and writes it, byte for byte, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "apricity";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

function gateOk(word: string): boolean {
  if (word.length < 1 || word.length > MAX_CHARS) return false;
  if (word.trim().length === 0) return false;
  if (/\s/.test(word)) return false;
  return true;
}

if (!gateOk(WORD)) {
  throw new Error("entry failed the gate: must be exactly one word, 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
console.log(`wrote ${WORD.length}-character entry to ${OUTPUT_PATH}`);
