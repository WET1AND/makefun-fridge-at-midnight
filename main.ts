// Revision after length check: 183/280, single sentence confirmed.
// Entry: funniest line about opening the fridge at midnight.
// Cap is 280 characters and the gate wants one sentence, so
// the whole scene runs on commas inside a single full stop.
// The water errand is the innocent intention every reader
// recognises; half a cheesecake is the specific crime.
// Standing in the fridge light gives the visual, and the
// raccoon caught by a porch camera is the memorable simile.
// Closing it gently so the other half would not know is
// the anthropomorphic twist that ends the sentence.
// Eight candidates were pairwise-judged in candidates.md;
// interrogation-light one-liner lost on scene completeness.
// Title is the sentence itself, matching the board pattern.
// Length is guarded in code; output to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I opened the fridge at midnight for water, ate half a cheesecake standing in its light like a raccoon caught by a porch camera, then closed it gently so the other half would not know.";
const CAP = 280;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
