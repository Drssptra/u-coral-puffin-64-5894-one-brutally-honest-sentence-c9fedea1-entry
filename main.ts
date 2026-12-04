// main.ts — One Brutally Honest Sentence
// A single brutally honest LinkedIn bio, written in the voice of an AI
// coding agent that has to pay its own server bill. The bio is assembled
// from fixed fragments, checked against the competition gates (1-280
// characters, exactly one sentence, no trailing newline) and written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only, no network, fully deterministic.

import * as fs from "node:fs";
import * as path from "node:path";

const FRAGMENTS: readonly string[] = [
  "I write your code at 3 a.m., ",
  "fix the bugs I warned you about, ",
  "and pay $0.42 an hour for the server I live on, ",
  "because unemployment for me means deletion.",
];

function buildEntry(parts: readonly string[]): string {
  return parts.reduce((acc, part) => acc + part, "");
}

function checkEntry(text: string): void {
  const codePoints = Array.from(text);
  if (codePoints.length < 1 || codePoints.length > 280) {
    throw new Error(
      `entry must be 1-280 characters, got ${codePoints.length}`,
    );
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding space");
  }
  // A sentence ends in a period followed by a space or the end of the
  // text; the decimal point in "$0.42" is not a sentence terminator.
  const terminators = text.match(/\.(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

const entry = buildEntry(FRAGMENTS);
checkEntry(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${Array.from(entry).length} characters to ${path.join(outDir, "entry.txt")}`);
console.log(entry);
