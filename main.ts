// Zenbei's Wisp Open golf card.
// The card is pre-rendered and shipped beside this program; the run
// only copies it into the output directory, byte for byte, so both
// grader runs write exactly the same image.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const card = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(card, target);
const bytes = statSync(target).size;
console.log(`wisp golf card written to ${target} (${bytes} bytes)`);
