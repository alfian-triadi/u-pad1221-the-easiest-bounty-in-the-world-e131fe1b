// The Easiest Bounty in the World — entry: exactly one word.
//
// The chosen word: "petrichor" — the scent of rain on dry earth.
// Beautiful, strange, and powerful in a single breath: it names a
// feeling everyone knows but almost no one can name, and it needs
// no explanation to land. Deterministic: the same word, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "petrichor";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
