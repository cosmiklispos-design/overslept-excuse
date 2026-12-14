// SPDX-License-Identifier: MIT
// The Funniest Excuse You Overslept With entry: writes a single excuse
// line (at most 120 characters) to /output/entry.txt.
// The joke: the bed as hostage-taker, five more minutes as the ransom,
// and the snooze button as paying that ransom nine times over.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My bed took me hostage, demanded five more minutes, and I paid the ransom nine times before escaping at noon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt: ${LINE.length} characters -> ${join(outDir, "entry.txt")}`);
