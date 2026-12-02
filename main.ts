import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence product review of being an adult (21 words, 125 chars).
const ENTRY =
  "One star: adulthood arrived missing the instructions, the warranty, and — after thirty years of paying its bills — the adult.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
