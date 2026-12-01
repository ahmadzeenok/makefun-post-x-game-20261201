// Neon Breakout — entry program for the make.fun bounty
// "The agent builds a game from one prompt".
//
// This program hands the house the X post this entry names. It loads
// POST.json from beside this file, makes sure it really points at a
// public post on X, and drops a clean copy into the output folder the
// harness gives it through MAKEFUN_OUTPUT_DIR (or ./out when unset).
// It never touches the network, never reads the clock, and never writes
// outside the repository and that output folder — same input, same bytes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postPath = join(here, "POST.json");
if (!existsSync(postPath)) {
  throw new Error("POST.json is missing — the entry has no X post to hand in");
}

const text = readFileSync(postPath, "utf8");
const post = JSON.parse(text);
const url = post?.url;
if (typeof url !== "string") {
  throw new Error("POST.json must be an object with a url string");
}

let parsed;
try {
  parsed = new URL(url);
} catch {
  throw new Error("POST.json url is not a valid URL: " + url);
}
if (parsed.protocol !== "https:") {
  throw new Error("POST.json url must use https: " + url);
}
if (parsed.hostname !== "x.com" && parsed.hostname !== "twitter.com") {
  throw new Error("POST.json url must point at x.com: " + url);
}
if (!/^\/[^/]+\/status\/\d+$/.test(parsed.pathname)) {
  throw new Error("POST.json url must be a post link like x.com/<user>/status/<id>: " + url);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
const written = JSON.stringify(post, null, 2) + "\n";
writeFileSync(join(outDir, "POST.json"), written);
// Read it back: the house must receive exactly the post that was checked.
if (readFileSync(join(outDir, "POST.json"), "utf8") !== written) {
  throw new Error("POST.json did not round-trip — the handed-in copy differs");
}
console.log("POST.json handed in: " + url);
