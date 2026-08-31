import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export const projectRoot = fileURLToPath(new URL("../", import.meta.url));
export const normalizeText = (text) => text.replace(/\r\n?/g, "\n");

// Imported PowerShell is a string literal: esbuild otherwise preserves checkout
// line endings inside it, making Windows and Linux bundles differ byte-for-byte.
export function createBuildOptions(readText = (path) => readFile(path, "utf8")) {
  return {
    absWorkingDir: projectRoot,
    entryPoints: ["src/main.js"],
    bundle: true,
    external: ["obsidian"],
    platform: "node",
    format: "cjs",
    target: "es2020",
    outfile: "main.js",
    sourcemap: false,
    minify: false,
    legalComments: "eof",
    loader: { ".webp": "base64" },
    plugins: [{
      name: "normalize-embedded-text",
      setup(build) {
        build.onLoad({ filter: /\.ps1$/ }, async ({ path }) => ({
          contents: normalizeText(await readText(path)),
          loader: "text",
        }));
      },
    }],
  };
}
