// The 3AM Commit Message — a one-line entry for make.fun.
// The program's whole job: drop the entry text into entry.txt so the
// sealed scorer can gate it (1–139 characters, UTF-8, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "fix: it works now, I do not know why, and I am afraid to find out";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

function emitEntry(): void {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY_LINE, "utf8");
  console.log(`wrote ${target} (${[...ENTRY_LINE].length} characters)`);
}

// Gate-length guard: the scorer accepts 1–139 UTF-8 characters that are
// not only white space. Refuse to write anything outside that window.
function assertGateLength(line: string): void {
  const count = [...line].length;
  if (count < 1 || count > 139 || line.trim() === "") {
    throw new Error(`entry length ${count} is outside the 1–139 gate`);
  }
}

assertGateLength(ENTRY_LINE);
emitEntry();
