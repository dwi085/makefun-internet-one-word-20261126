import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The Internet in One Word: a single word for the whole internet.
// "Doomscroll" — one word, instantly funny, true about the endless
// negative feed-scrolling the whole internet runs on.
const WORD = "Doomscroll";

// Gate self-check (RULES.txt): 1-30 chars, UTF-8, not whitespace-only.
if (WORD.length < 1 || WORD.length > 30 || WORD.trim().length === 0) {
  console.error("invalid entry: word must be 1-30 non-whitespace chars");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
