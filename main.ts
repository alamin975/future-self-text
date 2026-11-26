import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "Future you here. I cancelled that gym membership in 2027 — the treadmill is a clothes rack now. Also, stop texting your ex. You marry the barista.";

function writeEntry(text: string): void {
  // Write the entry as UTF-8 text to /output/entry.txt (single line).
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  writeEntry(entry);
}

main();
