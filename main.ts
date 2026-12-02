import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of being an adult (19 words, 123 chars).
const ENTRY =
  "One star: adulthood arrived missing the instructions, the warranty, and me, thirty years of bills later, still not arrived.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
