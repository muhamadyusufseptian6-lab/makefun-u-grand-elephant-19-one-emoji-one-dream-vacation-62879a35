// One Emoji, One Dream Vacation — make.fun entry.
//
// The dream: a canoe gliding across a still turquoise lagoon at dawn,
// the quiet hour before the island wakes. Paddle in hand, nowhere to be,
// the whole faraway sea ahead. One emoji, nothing else — a wordless
// postcard of the trip.
//
// Writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+, standard library only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's own location, never from the
// working directory.
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

// U+1F6F6 CANOE — a single code point, one character, four UTF-8 bytes.
const ENTRY = "\u{1F6F6}";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Create the output directory only if it is missing; never delete or
// recreate it, and never copy dotfiles into it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ENTRY, "utf8");
