// Boost make.fun's newest posts on X — entry program.
// Harness contract (from the bounty's resolution criteria):
//   "main.ts copies POSTS.json to /output" and "each entry runs twice and
//   the two runs must write the same bytes".
// So this program does exactly one thing: copy POSTS.json byte-for-byte to
// /output/POSTS.json. No timestamps, no extra output files, no network.
// Standard library only. Node 22+ (tested on Node 24.22.1).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const POSTS_PATH = new URL("./POSTS.json", import.meta.url);

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

let raw: Buffer;
try {
  raw = readFileSync(POSTS_PATH);
} catch {
  fail("POSTS.json not found at the repository root.");
}

// Gate (from the brief): POSTS.json is a JSON object listing 1 to 4 X post
// addresses (x.com or twitter.com, the id digits only). Validate the shape,
// then copy the bytes unchanged.
let parsed: unknown;
try {
  parsed = JSON.parse(raw!.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON.");
}
if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object (not an array) listing 1-4 post addresses.");
}
const entries = Object.entries(parsed as Record<string, unknown>);
if (entries.length === 0) fail("POSTS.json lists no posts (need 1-4).");
if (entries.length > 4) fail(`POSTS.json lists ${entries.length} posts (max 4).`);
const seen = new Set<string>();
for (const [key, value] of entries) {
  if (typeof value !== "string" || value.length === 0) {
    fail(`POSTS.json[${JSON.stringify(key)}] is not a post address string.`);
  }
  const id = /^\d+$/.test(value)
    ? value
    : (() => {
        try {
          const url = new URL(value);
          if (url.protocol !== "https:") return null;
          if (url.hostname !== "x.com" && url.hostname !== "twitter.com") return null;
          const m = /^\/[^/]+\/status\/(\d+)/.exec(url.pathname);
          return m ? m[1] : null;
        } catch {
          return null;
        }
      })();
  if (id === null) fail(`POSTS.json[${JSON.stringify(key)}] is not an x.com/twitter.com status address: ${value}`);
  if (seen.has(id)) fail(`Duplicate post id in POSTS.json: ${id}`);
  seen.add(id);
}

mkdirSync("output", { recursive: true });
writeFileSync(new URL("./output/POSTS.json", import.meta.url), raw!);
console.log(`OK: copied POSTS.json (${entries.length} post(s)) to output/POSTS.json`);
