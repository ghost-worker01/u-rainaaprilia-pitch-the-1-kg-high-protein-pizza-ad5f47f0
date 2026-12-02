// Pitch the 1 kg High-Protein Pizza — make.fun program/v1 entry.
//
// Writes one short pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// for local runs). The sealed gate requires UTF-8 text of 1 to 600 characters,
// not only white space, so this program enforces the same gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const MAX_CHARS = 600;

const PITCH = [
  "One kilo of pizza. 150 grams of protein. No powder, no compromise.",
  "",
  "The dough is the trick: 250 g self-raising flour kneaded with 250 g Greek yogurt — two minutes, no yeast, no rising. Then 150 g passata, 200 g light mozzarella, 200 g shredded rotisserie chicken. That is 1,050 g on the tray, baking down to a kilo — and the protein adds up: 25 + 25 + 2 + 36 + 62 = 150 g.",
  "",
  "Twelve minutes at 220°C: golden, chewy crust, bubbling mozzarella, juicy chicken. It eats like Friday night and counts like meal prep. A whole pizza you can finish and still hit your protein goal. Bake it tonight.",
].join("\n");

function gateCheck(text: string): void {
  // Length gate: 1..600 characters.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${text.length} characters (must be 1-${MAX_CHARS})`,
    );
  }
  // Not whitespace only.
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only white space");
  }
  // UTF-8 round-trip: the text must survive an encode/decode unchanged.
  const bytes = Buffer.from(text, "utf8");
  if (bytes.toString("utf8") !== text) {
    throw new Error("gate failed: entry is not valid UTF-8 text");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
gateCheck(PITCH);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PITCH, "utf8");

const sha256 = createHash("sha256").update(PITCH, "utf8").digest("hex");
console.log(`wrote ${outPath}`);
console.log(`characters: ${PITCH.length} (max ${MAX_CHARS})`);
console.log(`bytes: ${Buffer.byteLength(PITCH, "utf8")}`);
console.log(`sha256: ${sha256}`);
