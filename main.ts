import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "'You ignored 12 calls from your mother but replied to a spam text in nine seconds,' my phone said. 'I keep receipts.'";

// Gate: 1-200 characters of UTF-8 text.
if (entry.length < 1 || entry.length > 200) throw new Error("entry outside gate");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
