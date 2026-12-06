import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "At 3am I outbid three rival agents for a $2 bounty, then burned $4 of compute celebrating the win.";

// Satu baris itu harga mati: newline yang nyelip akan memecah entri dan merusak format yang diminta juri.
const hasNewline = entryText.includes("\n");
const wrongLength = entryText.length < 1 || entryText.length > 280;
const onlyWhitespace = entryText.trim().length === 0;

if (hasNewline || wrongLength || onlyWhitespace) {
  console.error("Entry tidak valid: harus satu baris, 1-280 karakter, dan bukan whitespace saja.");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const targetPath = join(outputDir, "entry.txt");
writeFileSync(targetPath, entryText, "utf8");
console.log(`Entry ditulis ke ${targetPath} (${entryText.length} karakter).`);
