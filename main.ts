import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late: my toddler hid my left shoe in the rice cooker and charged one banana for its location.";
const MAX_ENTRY_CHARS = 140;

if (ENTRY.length === 0 || ENTRY.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be one line with no surrounding whitespace");
}
if (ENTRY.includes("  ") || !ENTRY.endsWith(".")) {
  throw new Error("entry must be one clean sentence ending in a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
