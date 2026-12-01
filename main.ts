// Pitch a Game in One Line — entry writer.
// Writes the one-line pitch to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "PATCH NOTES: a farming sim where your crops vote on every update, and the carrots just nerfed rain.";

// The gate only accepts 1 to 140 characters, so fail loudly if the line drifts.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch is ${PITCH.length} chars, gate needs 1-140`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to ${outDir}/entry.txt`);
