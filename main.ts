// One-Star Earth: An Alien's Verdict (make.fun): one line, a one-star
// review of Earth from an alien's point of view, at most 250 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ — Landed for the oceans, stayed for none of it: the dominant species pays rent to live on its own planet and argues about the weather it broke. Would not abduct again.";

// Write the line verbatim so every run is byte-identical.
// The reviewer has left the solar system and will not be returning for the sequel.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
