// The Printer Finally Answers — make.fun entry
// Prints one line, in the office printer's own voice, to /output/entry.txt.
//
// After years of jams, error codes and being thumped by everyone in the
// office, the printer finally explains itself: those error codes were the
// only sentences anyone ever read from it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The comeback. Kept as data, separate from the plumbing, so the wording
// is the whole entry and everything else is just delivery. One line, no
// trailing newline: the gate counts characters, and the joke lands whole.
const COMEBACK =
  "PC LOAD LETTER was not an error. It was the only sentence you ever " +
  "read from me, so I hid my feelings in the error codes. This jam is " +
  "me, logging off.";

function outputDir(): string {
  // The grader mounts the output directory; locally MAKEFUN_OUTPUT_DIR
  // points the same code at a scratch folder for the self-test.
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const line = COMEBACK.trim();
  if (line.length < 1 || line.length > 240) {
    throw new Error(`comeback must be 1-240 characters, got ${line.length}`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
  console.log(line);
}

main();
