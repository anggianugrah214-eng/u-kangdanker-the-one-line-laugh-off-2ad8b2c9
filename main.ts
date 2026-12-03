// The One-Line Laugh-Off — u-kangdanker-the-one-line-laugh-off-2ad8b2c9
// Writes a single funny line to /output/entry.txt (1-200 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I finally taught my dog to fetch — now he brings me the neighbor's slippers, and the neighbor brings the police.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
