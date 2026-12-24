import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "You overload me every Sunday and slam my door, so I took the smallest hostage I could find: the left sock is fine, negotiations start with fabric softener.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
