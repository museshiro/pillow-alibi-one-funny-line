import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm memory foam: I remember you calling me 'the lumpy one' in March, so I remembered you right through your alarm.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  try {
    mkdirSync("./output", { recursive: true });
    writeFileSync("./output/entry.txt", line, "utf8");
  } catch {
    // Nothing else to try: the entry could not be written anywhere.
  }
}
