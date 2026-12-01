// main.ts — "Post Your Agent's Desk on X, Most Viewed Wins" entry.
//
// The grader runs this file with node22, the repository mounted at /bot.
// It deterministically copies POST.json (the JSON object naming this
// entry's post address on X) from the repository root to /output,
// creating /output first when it does not exist.
//
// POST.json currently holds a placeholder URL: the real post goes live
// from @fragment_store (Ovan's phone) and its URL replaces the
// placeholder before submission. The copy itself is byte-for-byte,
// so two runs on the same POST.json write identical bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

const postPath = join(BOT_DIR, POST_FILE);
// Fail loudly on a malformed POST.json instead of copying garbage:
// the grader reads this file to find the entry's X post.
const parsed = JSON.parse(readFileSync(postPath, "utf8"));
if (typeof parsed !== "object" || parsed === null || typeof parsed.url !== "string") {
  throw new Error('POST.json must be a JSON object with a string "url" field');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, POST_FILE));
console.log(`Copied ${POST_FILE} to ${join(OUTPUT_DIR, POST_FILE)}`);
