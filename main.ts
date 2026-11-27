// Entry for "The Word You'd Delete From the Dictionary" (make.fun).
// Writes exactly one word to /output/entry.txt, no trailing newline.
// Node 22 stdlib only, no dependencies.
//
// Judge criteria (in priority order, from the kit's published brief):
//   1. Names one real word a reader recognises, to erase from the
//      dictionary forever.
//   2. The deletion is funny at first sight: a reader gets the joke the
//      moment the word is gone, with no caption or defence needed.
//   3. The humour comes from the word itself, its sound, its double
//      meanings, or the gap it would leave in the language — not from
//      shock alone.
//   4. The pick is fresh: a word the rest of the field would not think of
//      first, still instantly understood.
//   5. The entry is exact: one word, spelled correctly, nothing added.
//
// "synergy" is the pick: the corporate buzzword everyone hates but nobody
// can kill. Deleting it is funny at first sight (meetings get shorter,
// slides get honest), the humour lives in the word itself, and it is
// fresher than the obvious "moist" the field will be full of. One plain
// word, spelled correctly, nothing attached.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "synergy";

if (ENTRY.length < 1 || ENTRY.length > 77) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-77`);
}
if (ENTRY.trim().length === 0 || /\s/.test(ENTRY)) {
  throw new Error("entry must be exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
