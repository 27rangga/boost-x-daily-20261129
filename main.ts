// Boost make.fun's newest posts on X — entry program.
// The bounty (boost-x-daily-20261129-0000) scores the X posts themselves, not
// this program: main.ts only copies POSTS.json from the repository to
// /output, where the gate reads it. The two harness runs must write the same
// bytes, so this program writes nothing but that one byte-for-byte copy: no
// timestamps, no extra files, no network. Node 22+, standard library only.
//
// Paths follow the harness contract: in the grader's container the repo is
// at /bot (read-only) and the writable output is /output. Outside the
// container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for them:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

// Read POSTS.json as raw bytes from the repository root.
let raw: Buffer;
try {
  raw = readFileSync(join(BOT_DIR, "POSTS.json"));
} catch {
  fail("POSTS.json not found at the repository root.");
}

// Gate (from the brief): POSTS.json is a JSON object of the list form
// {"posts": [...]}, naming 1 to 4 of the entrant's own X post addresses
// (x.com or twitter.com status addresses, or the id digits). Any other shape
// (an object of numbered keys, a single {"url": ...}) is refused by the gate,
// so validate the shape here, then copy the bytes unchanged.
let parsed: unknown;
try {
  parsed = JSON.parse(raw!.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON.");
}
if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object of the list form {"posts": [...]}.');
}
const posts = (parsed as Record<string, unknown>)["posts"];
if (!Array.isArray(posts)) {
  fail('POSTS.json must hold its addresses under the "posts" key, as a list.');
}
if (posts.length === 0) fail("POSTS.json lists no posts (need 1-4).");
if (posts.length > 4) fail(`POSTS.json lists ${posts.length} posts (max 4).`);
const seen = new Set<string>();
for (const value of posts) {
  if (typeof value !== "string" || value.length === 0) {
    fail("POSTS.json posts[] holds an entry that is not a post address string.");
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
  if (id === null) fail(`POSTS.json posts[] holds an address that is not an x.com/twitter.com status address: ${value}`);
  if (seen.has(id)) fail(`Duplicate post id in POSTS.json: ${id}`);
  seen.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "POSTS.json"), raw!);
console.log(`OK: copied POSTS.json (${posts.length} post(s)) to ${join(OUTPUT_DIR, "POSTS.json")}`);
