import { mkdirSync, writeFileSync } from "node:fs";

// One Word for Monday (u-jackxyz72-one-word-for-monday-b652034d).
// The entry is a single word offered as the new name of Monday.
// "Nova": short, name-like, easy to say once and remember, brisk
// like a fresh start to the working week, and it slides into any
// sentence where Monday would go ("See you Nova").
const WORD = "Nova";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
