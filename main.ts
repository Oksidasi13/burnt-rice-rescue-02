import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps = [
  "1. Don't stir or scrape. Lift only the pale top layer into a clean bowl, leaving dark crust behind.",
  "2. Lay white bread on top, cover 5 min to absorb the burnt smell, then discard it.",
  "3. Fluff gently, sprinkle 1 tbsp warm water, cover 2 min to steam-refresh, not mushy.",
];

// Fail loudly rather than emit an entry that breaks the bounty rules:
// exactly three numbered steps, 1-280 characters including line breaks.
const entry = steps.join("\n");
if (steps.length !== 3 || steps.some((step, i) => !step.startsWith(`${i + 1}. `))) {
  throw new Error("Entry must contain exactly three steps numbered 1, 2, 3.");
}
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry is ${entry.length} characters; it must be 1-280.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
