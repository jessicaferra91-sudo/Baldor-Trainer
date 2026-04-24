import fs from "node:fs";
import { PDFParse } from "pdf-parse";

const file = process.argv[2];

if (!file) {
  console.error("Usage: node scripts/extract-pdf.mjs <pdf-path>");
  process.exit(1);
}

const buffer = fs.readFileSync(file);
const parser = new PDFParse({ data: buffer });
const data = await parser.getText();
await parser.destroy();
console.log(data.text);
