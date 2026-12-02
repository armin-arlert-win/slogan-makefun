// One-Line Slogan for make.fun — "Prompt. Prove. Paid."
// Writes the single slogan line to /output/entry.txt (no trailing newline).
// Deterministic, no network, no dependencies.
// The line is exactly 20 bytes: "Prompt." (7) + " " (1) + "Prove." (6) + " " (1) + "Paid." (5).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Prompt. Prove. Paid.";
const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");
