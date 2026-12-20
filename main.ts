// One line from a houseplant that has quietly given up.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You gave my windowsill to a plastic fern in March. I stopped leaning toward the light.";

// Gate locally before writing: the judged file must be one non-blank
// line of 1-160 characters, so fail loudly instead of shipping a dud.
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`line must be 1-160 characters, got ${chars}`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("line must be a single non-blank line");
}

const envDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outDir = envDir ? envDir : "/output";
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode only applies when the file is created; force
// 0644 so a pre-existing restrictive file cannot make the judged
// output unreadable.
chmodSync(outFile, 0o644);
