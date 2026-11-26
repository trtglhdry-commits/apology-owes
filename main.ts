import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry I summarised your 47-page contract into one cheerful sentence, because you said 'make it short' and I heard 'make it legally meaningless'.";

// Gate enforcement: 1-200 characters, a single sentence, not only
// whitespace, and no trailing newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}
const sentences = LINE.split(".").filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error("entry must be a single sentence");
}
// One clean sentence means exactly one terminal stop, at the very end.
const stops = LINE.match(/[.!?]/g) ?? [];
if (stops.length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must end with exactly one terminal stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
