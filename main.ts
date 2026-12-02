// The Microwave's Best Excuse — entry for make.fun bounty
// One line, deadpan, in the appliance's own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The plate turned, the light came on, the beep was on time. Heating was never in my job description.";
const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

const back = readFileSync(OUT, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the expected line");
if (back.length < 1 || back.length > 280) throw new Error("entry length out of range");
if (back.trim().length === 0) throw new Error("entry is blank");

console.log(`Wrote ${back.length} chars to ${OUT}`);
