import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createBuildOptions, normalizeText, projectRoot } from "./scripts/build-options.mjs";

await build(createBuildOptions());

// Release assets always come from this build, with canonical LF line endings.
const releaseDir = join(projectRoot, "dist", "release");
await mkdir(releaseDir, { recursive: true });
for (const name of ["main.js", "manifest.json", "styles.css"]) {
  const content = await readFile(join(projectRoot, name), "utf8");
  await writeFile(join(releaseDir, name), normalizeText(content));
}
