import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text from your future self: reassurance plus the one debt that matters.
const message =
  "Hey, it's you from ten years ahead: stop rehearsing that apology, the friendship survived, and yes, you still owe yourself one proper nap.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, message + "\n", "utf8");

// Round-trip guard: the file on disk must be exactly one line within the gate.
const written = readFileSync(entryPath, "utf8");
const line = written.replace(/\n$/, "");
if (line !== message || line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry.txt failed validation");
}
console.log(`entry.txt written (${line.length} chars)`);
