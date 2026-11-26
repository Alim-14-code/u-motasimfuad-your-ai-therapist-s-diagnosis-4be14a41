import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();

const outText = line + "\n";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, outText);
console.log(`Wrote the therapist's verdict to ${outPath} (${line.length} chars).`);
