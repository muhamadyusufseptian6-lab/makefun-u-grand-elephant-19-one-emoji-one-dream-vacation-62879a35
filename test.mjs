// TDD-lite test for the One Emoji, One Dream Vacation entry.
// Checks the kit requirements before main.ts exists:
//  - main.ts writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt
//  - entry.txt is UTF-8, 1-8 characters, not only whitespace
//  - the output is deterministic (same input -> same output)
//  - main.ts uses only the Node standard library
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const repoDir = dirname(fileURLToPath(import.meta.url));
const mainPath = join(repoDir, "main.ts");

function runOnce() {
  const outDir = mkdtempSync(join(tmpdir(), "emoji-vacation-"));
  const run = spawnSync(process.execPath, [mainPath], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    encoding: "utf8",
  });
  assert.equal(run.status, 0, `main.ts exited ${run.status}: ${run.stderr}`);
  const text = readFileSync(join(outDir, "entry.txt"), "utf8");
  rmSync(outDir, { recursive: true, force: true });
  return text;
}

// 1. Output is exactly one emoji, nothing else.
const first = runOnce();
assert.equal([...first].length, 1, `entry must be exactly 1 character, got ${[...first].length}: ${JSON.stringify(first)}`);
assert.equal(first, "\u{1F6F6}", `entry must be the canoe emoji, got ${JSON.stringify(first)}`);
assert.ok(first.trim().length > 0, "entry must not be only whitespace");
assert.ok(Buffer.byteLength(first, "utf8") <= 8, "entry must fit the 1-8 character gate");

// 2. Deterministic: two runs write byte-identical output.
const second = runOnce();
assert.equal(second, first, "two runs must produce identical output");

// 3. Stdlib-only: main.ts imports nothing outside node:.
const source = readFileSync(mainPath, "utf8");
const imports = [...source.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
assert.ok(imports.length > 0, "main.ts should import at least one stdlib module");
for (const spec of imports) {
  assert.ok(spec.startsWith("node:"), `non-stdlib import: ${spec}`);
}

console.log("All tests passed. entry.txt =", JSON.stringify(first), `(${'...' + [...first].length} char, ${Buffer.byteLength(first, "utf8")} bytes)`);
