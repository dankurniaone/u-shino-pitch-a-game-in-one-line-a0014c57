// Pitch a Game in One Line — entry writer.
// Round-2 maximize: GARDEN COURT beat the round-1 PATCH NOTES line (14/15)
// in a 13-candidate tournament at 15/15 — title, 9 a.m. timestamp, 6-hour
// back-rent claim, and a concrete play moment (cross-examining a cloud).
// Writes the one-line pitch to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "GARDEN COURT: at 9 a.m. the tomatoes sue the sun for 6 hours of back rent. You cross-examine a cloud.";

// The gate only accepts 1 to 140 characters, so fail loudly if the line drifts.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch is ${PITCH.length} chars, gate needs 1-140`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to ${outDir}/entry.txt`);
