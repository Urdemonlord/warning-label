// The Most Honest Warning Label for Humans
// Writes the single warning label to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-180 UTF-8 characters, one line, at most 25 words. Fails loudly otherwise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Contents will say 'I'm fine' while visibly falling apart. Do not shake. Do not ask twice.";

const words = ENTRY.trim().split(/\s+/).length;
const chars = [...ENTRY].length;
if (ENTRY !== ENTRY.trim() || /\s{2,}/.test(ENTRY)) {
  throw new Error("entry must not have leading/trailing or consecutive whitespace");
}
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} characters, gate needs 1-180`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, limit is 25`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
