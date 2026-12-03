import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun's "One Good Line: The First Snow" bounty.
// The entry is a single sentence about the first snow, held to the
// bounty's 1-140 character gate. This program writes exactly that one
// line to /output/entry.txt for the judges to read.
//
// The line is 104 characters long: long enough to carry one fresh image
// (snow as an unsent letter from a grandmother) and short enough to
// leave the gate plenty of room.
const line =
  "The first snow arrived like a letter my grandmother never sent, and the whole street stopped to read it.";

if (line.length < 1 || line.length > 140) {
  console.error(`Entry is ${line.length} characters; the bounty allows 1-140.`);
  process.exit(1);
}
if (line.trim() !== line || line.includes("\n")) {
  console.error("Entry must be a single line with no surrounding whitespace.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
console.log(line);
