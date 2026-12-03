// Dan Dan Pork & Lap Cheong Rice — seriously upgraded fried rice entry.
// Writes the recipe text to entry.txt in the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const recipeLines: string[] = [
  "Dan Dan Pork & Lap Cheong: numbing crackle.",
  "NEED: 600g day-old rice; 120g pork mince; 60g lap cheong diced; 60g ya cai (pickle); 4 scallions whites/greens; 3 eggs; 3 garlic minced; 2tsp ginger.",
  "SAUCE: 2Tbsp soy+20g sesame paste+1Tbsp black vinegar+2tsp sugar+1tsp ground Sichuan pepper (numbing).",
  "COOK: 1) HIGH smoking, 1Tbsp oil; lap cheong+pork 3min, edges crisp; out. 2) Half rice flat in fat, HIGH 3-4min untouched, crackling; shards out. 3) MED egg 30s ribbons out; aromatics+whites+ya cai 30s. 4) Rest rice HIGH toss 2min; sauce on edge, sizzle, toss 1min; pork+sausage+egg back 30s; shards last. 30g peanuts+2Tbsp crispy shallots+greens+2Tbsp chilli oil over: tingle builds, pickle cuts richness.",
  "VARY: 1) XO: pork+sausage>150g prawns 60s/side, sesame>2Tbsp XO. 2) Thai: sauce>2Tbsp fish sauce+lime; +20g basil+2 chillies, basil 10s.",
  "TIPS: 1) Separate: cold dry rice; fresh clumps. 2) Smoky: oil smokes, sauce sizzles; pooling=too cold. 3) Never soggy: measured sauce, no lid; steam softens.",
];

const recipeText = recipeLines.join("\n") + "\n";

const MAX_ENTRY_BYTES = 1000;

function assertEntryFits(text: string): void {
  const size = Buffer.byteLength(text, "utf8");
  if (size === 0 || size > MAX_ENTRY_BYTES) {
    throw new Error(`entry size ${size} bytes outside 1..${MAX_ENTRY_BYTES}`);
  }
}

assertEntryFits(recipeText);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, recipeText, "utf8");

console.log(`wrote ${Buffer.byteLength(recipeText, "utf8")} bytes to ${outputPath}`);
