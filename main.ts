import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke lands because the battery keeps receipts: every ignored warning becomes evidence, and the final one-word verdict leaves the owner with no appeal.
const entry =
  "3% left. You ignored me at 20, filmed the sunset at 10, and now need directions home. Walk.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
