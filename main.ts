import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const src = join(import.meta.dirname, "entry.png");
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
// Fail loudly instead of shipping a truncated or empty image.
if (statSync(dest).size !== statSync(src).size || statSync(dest).size === 0) {
  throw new Error("entry.png copy failed verification");
}
