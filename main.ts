import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for missing the morning standup: a fire-alarm test
// traps the speaker in the car park in slippers, laptop in hand.
// Single sentence, 1-180 chars, concrete detail, twist lands in one breath.
const ENTRY =
  "Sorry I missed standup — the fire alarm test started at 9 sharp, so I spent the whole meeting in the car park in my slippers, holding my laptop like a life raft.";

if (ENTRY.length < 1 || ENTRY.length > 180 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
