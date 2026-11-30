// Entry for the make.fun X boost bounty (boost-x-daily-20261129-2300).
// Node 22, standard library only. The entry itself is the four X posts;
// this program only copies POSTS.json into the output directory and exits 0.
// The house reads POSTS.json from the repository and each post's reposts,
// quotes and likes from X. Nothing this program writes is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read POSTS.json first so a malformed list fails fast instead of copying
// a broken file into the output.
const postsPath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(postsPath, "utf8")) as unknown;
const posts = (parsed as { posts?: unknown }).posts;
if (typeof parsed !== "object" || parsed === null || !Array.isArray(posts)) {
  console.error("POSTS.json must hold an object with a posts array");
  process.exit(1);
}
if (posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must name 1 to 4 posts");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
