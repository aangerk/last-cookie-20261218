// Last Cookie Excuse: A One-Line Comedy Bout — one funny excuse for
// eating the last Christmas cookie, at most 120 characters. Writes the
// entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when
// set, for local checks). Deterministic: no network, no randomness,
// no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The last Christmas cookie was under the mistletoe, so I kissed it. One bite led to another.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-120 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 120) throw new Error(`gate: ${chars} chars, need 1-119`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("brief: must be one line");
  // The excuse must name the offence and land its turn: the mistletoe
  // rule forces the kiss, and "bite" puts the eating beyond doubt.
  const required = [
    "last Christmas cookie",
    "under the mistletoe",
    "I kissed it",
    "One bite led to another.",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
  if (!text.endsWith("One bite led to another.")) {
    throw new Error("punchline must arrive last, with nothing after it");
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
