// The Alarm Clock's Funniest Excuse — entry program.
// Writes the clock's own one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only. No network, no secrets, writes only to
// the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I snoozed myself. Even I need five more minutes from you.";

// Gate: the scorer requires UTF-8 text of 1-100 characters, not only
// whitespace, exactly one line. Refuse to write anything invalid.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the line, byte for byte.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
