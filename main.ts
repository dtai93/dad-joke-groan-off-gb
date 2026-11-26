// Write the final one-line joke for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "The waiter said the fish was grilled. I asked what it confessed.";

if ([...text].length < 1 || [...text].length > 140 || text.trim().length === 0) {
  throw new Error("Entry must contain 1-140 nonblank Unicode characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, text, "utf8");
