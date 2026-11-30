import { mkdirSync, writeFileSync } from "node:fs";

// One Word for Monday (u-jackxyz72-one-word-for-monday-b652034d).
// The entry is a single word offered as the new name of Monday.
// "Nova": short, name-like, easy to say once and remember, brisk
// like a fresh start to the working week, and it slides into any
// sentence where Monday would go ("See you Nova").
const WORD = "Nova";

// Gate self-check: the entry must be UTF-8 text of 1 to 20 characters,
// a single word, and not only white space — otherwise it never
// reaches the judge. Fail loudly instead of writing an invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  WORD.trim().length === 0 ||
  /\s/.test(WORD)
) {
  throw new Error(`Invalid Monday replacement word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
