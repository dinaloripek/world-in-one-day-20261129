import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });

const source = "entry.png";
if (!existsSync(source)) {
  throw new Error(`missing ${source}: the entry image must sit beside main.ts`);
}
const size = statSync(source).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry.png is ${size} bytes; it must be non-empty and at most 1 MiB`);
}
copyFileSync(source, join(outDir, "entry.png"));
console.log(`wrote ${join(outDir, "entry.png")} (${size} bytes)`);
