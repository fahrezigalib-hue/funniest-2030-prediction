import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "In 2030 your fridge will text grocery lists, your car will apologize for traffic, and you'll still say 'you too' when the waiter says enjoy your meal.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
