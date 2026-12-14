import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const indir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outdir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(indir).find((f) => f.endsWith(".in"));
const text = readFileSync(join(indir, name), "utf8");
const counts = new Map();
for (const w of text.match(/[a-z]+/g) || []) {
  counts.set(w, (counts.get(w) || 0) + 1);
}
const top = [...counts.entries()]
  .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
  .slice(0, 10);
mkdirSync(outdir, { recursive: true });
writeFileSync(join(outdir, name.slice(0, -3) + ".out"),
  top.map(([w, c]) => `${w} ${c}`).join("\n") + (top.length ? "\n" : ""));
