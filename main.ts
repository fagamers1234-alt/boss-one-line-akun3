// One Line to Your Boss You'd Never Send — entry for make.fun competition
// u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70
//
// Writes ONE line (at most 200 characters) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: names the exact moments — the all-hands where the boss presented
// my idea as theirs, the promotion that went to the boss's nephew, and the
// "quick question" that always lands at 6 p.m. on Friday. Specific beats
// generic: one true detail over a plain "my boss is annoying" line.
// (168 characters, 1 line, ASCII.)
const ENTRY =
  "In the all-hands you presented my idea as yours, then gave the promotion to your nephew - my only question is why the 'quick question' always lands at 6 p.m. on Friday.";

// Gate validation BEFORE writing: single line, 1-200 chars, ASCII,
// no leading/trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be ASCII");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
