// Entry for make.fun bounty u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// "The Funniest Excuse for Skipping a Meeting"
// The program writes one line — the funniest excuse for skipping a meeting —
// to /output/entry.txt. Node standard library only: fs and path.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I booked an escape room to avoid this meeting and now I'm locked in it for real.";

const outputDir = "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

// Verify what was written: read it back and check the kit gate —
// 1 to 140 UTF-8 characters, not only white space, byte-identical to ENTRY.
const written = readFileSync(outputPath, "utf8");
const charCount = [...written].length;
const isValid =
  written === ENTRY && charCount >= 1 && charCount <= 140 && written.trim().length > 0;

if (!isValid) {
  throw new Error(
    `Verification failed: entry.txt is ${charCount} characters, valid=${isValid}`,
  );
}

console.log(`Wrote ${charCount} characters to ${outputPath}`);
console.log(`Verified: content matches entry exactly, 1-140 characters, not blank.`);
