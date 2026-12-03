// The Easiest Bounty in the World — entry: exactly one word.
//
// The chosen word: "petrichor" — the scent of rain on dry earth.
// Beautiful, strange, and powerful in a single breath: it names a
// feeling everyone knows but almost no one can name, and it needs
// no explanation to land. Deterministic: the same word, every run.
//
// Revision: validate the word before writing. The gate requires
// 1–280 characters of UTF-8 text, not only whitespace, and the
// judge compares exactly one word — so anything that is not one
// clean word must fail loudly here instead of shipping a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "petrichor";

function validateWord(word: string): void {
  if (word.length < 1 || word.length > 280) {
    throw new Error(`entry must be 1–280 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word (no whitespace)");
  }
  if (word !== "petrichor") {
    throw new Error(`unexpected entry word: ${JSON.stringify(word)}`);
  }
}

function writeEntry(word: string): void {
  validateWord(word);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", word, "utf8");
}

writeEntry(WORD);
