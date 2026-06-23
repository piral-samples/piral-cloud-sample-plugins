import { build } from "esbuild";
import { readdir } from "node:fs/promises";
import { resolve } from "node:path";

const entry = resolve(process.cwd(), "src", "index.ts");
const target = "plugin";

await build({
  entryPoints: [entry],
  bundle: true,
  format: "cjs",
  platform: "node",
  target: "node20",
  outfile: resolve(process.cwd(), "dist", `${target}.js`),
});
