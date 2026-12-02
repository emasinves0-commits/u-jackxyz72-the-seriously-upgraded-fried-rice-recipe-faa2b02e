// Golden Shard Fried Rice — entry for the make.fun bounty
// "The Seriously Upgraded Fried Rice Recipe".
// Writes the recipe text to entry.txt in the grader's output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const lines: string[] = [
  "Golden Shard Fried Rice.",
  "Base: 600 g day-old cold rice.",
  "Sauce: 2 tbsp dark soy, 1 tbsp fish sauce, 1 tbsp oyster sauce, 1 tsp sugar, 1/2 tsp white pepper, 1 tsp sesame oil.",
  "Protein: 2 lap cheong coins, 150 g prawns; veg 100 g peas, 1 carrot, 4 scallions.",
  "Egg: 3 beaten; aromatics 3 garlic, 2 shallots, 1 tsp ginger.",
  "Cook: Wok smoking, 1 tbsp oil. Lap cheong 2 min till fat renders; prawns 1 min in it; out. Half the rice pressed flat 3-4 min to a crisp sheet; shards out. Egg ribbons 30 sec, out. Aromatics, scallion whites 30 sec; rest of rice, toss 2 min. Sauce round wok edge, toss 1 min. All back, shards last; scallion greens over. Smoky caramel edges, glossy grains, crackling shards.",
  "Vary: 1) Miso butter: 1 tbsp miso, brown butter, nori. 2) Kimchi butter: 200 g kimchi, 1 tbsp gochujang, butter.",
  "Tips: 1) Separate: cold day-old rice, clumps broken; fresh clumps. 2) Smoky: smoking wok, sauce on edge, small batches. 3) Never soggy: measured sauce, shards last, no lid, steam softens.",
];

const recipe: string = lines.join("\n") + "\n";
const ENTRY_NAME = "entry.txt";

const here: string = fileURLToPath(new URL(".", import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, ENTRY_NAME), recipe, "utf8");
