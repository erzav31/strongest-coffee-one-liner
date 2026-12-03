// The One-Line Laugh-Off — entry by Vina Erza (@vina-erza).
// Writes one funny line to /output/entry.txt: a single sentence,
// first-person, one numbered detail, twist at the end, no explanation.
// Gate: UTF-8 text, 1 to 200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked for the strongest coffee they had, and the barista handed me a mirror and a list of my 3 unfinished side projects.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
