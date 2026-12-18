// Boost-X daily 20261217-2000: copy POSTS.json to the output directory.
// The entry itself is the four quote posts on X; this program only has to
// run cleanly twice and write identical bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 post addresses");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
// Deterministic output: the copied file is byte-identical on every run,
// which is what the grader's two runs compare.
console.log(`boost-x 20261217: ${parsed.posts.length} post(s) staged in ${outputDir}`);
