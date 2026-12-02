import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "Video doorbell, c. 2026: its camera transmitting to the owner's telephone, at 02:14, 03:47, and 04:20, three short recordings of a moth, each filed by the device under the heading Visitor.";

// The gate accepts 1..280 UTF-8 characters; refuse to write anything outside it.
if (placard.length < 1 || placard.length > 280) {
  throw new Error(`placard length ${placard.length} outside gate 1..280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard, "utf8");
