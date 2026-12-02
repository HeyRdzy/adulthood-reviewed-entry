import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of being an adult (16 words, 105 chars).
const ENTRY =
  "One star: adulthood arrived missing the instructions, the warranty, and, thirty years of bills later, me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
