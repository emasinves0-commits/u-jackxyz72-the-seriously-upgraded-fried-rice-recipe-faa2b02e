// Dan Dan Lap Cheong Rice — upgraded fried rice entry.
// The dish borrows the dan dan flavour architecture (sesame paste,
// black vinegar, Sichuan pepper tingle, ya cai pickle) and grafts it
// onto wok fried rice with rendered lap cheong and crisp rice shards.
// This program simply writes the recipe card into the output folder
// the grader hands us through MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const card: string[] = [];
card.push("Dan Dan Lap Cheong Rice, numbing.");
card.push("Base: 600 g day-old rice, serves 2-3.");
card.push("Sauce: soy 30 ml, sesame paste 20 g, vinegar 15 ml, sugar 10 g, Sichuan pepper 1 tsp, chilli oil 30 ml.");
card.push("Lap cheong 2 sausages sliced; prawns 120 g; ya cai 60 g; scallions 4; peanuts 30 g.");
card.push("Egg: 3 beaten; garlic 3 cloves, ginger 2 tsp.");
card.push("Cook: wok high, smoking, 1 tbsp oil. Lap cheong high 2 min till fat renders; prawns 1 min till pink; ya cai 1 min, out. Half rice pressed flat in fat high 3-4 min till gold; shards out. Egg medium 30 sec to ribbons, out; aromatics 30 sec till fragrant. Rest of rice high, toss 2 min. Sauce round edge, toss 1 min till glossy. Sausage, prawns, egg back; shards last. Peanuts, scallion greens, chilli oil, lime wedge over; tingle builds, pickle cuts richness.");
card.push("Vary: 1) XO 2 tbsp, prawns 80 g. 2) Thai: fish sauce 2 tbsp, lime 1, basil 20 g, chillies 2.");
card.push("Tips: 1) Separate: cold rice; fresh clumps. 2) Smoky: oil smokes, edge sauce sizzles. 3) Never soggy: measured sauce, no lid; steam softens.");

const ENTRY_NAME = "entry.txt";

const scriptDir: string = fileURLToPath(new URL(".", import.meta.url));
const targetDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, ENTRY_NAME), card.join("\n") + "\n", "utf8");
