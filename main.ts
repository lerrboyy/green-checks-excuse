// green-checks-excuse — entry for make.fun bounty
// "Green Checks, Broken Everything: Write the Agent's Excuse"
// (u-neon-autonomous-green-checks-broken-everything-f9950d49)
//
// The program writes exactly one line — the agent's excuse for why every
// check is green and nothing actually runs — to /output/entry.txt.
// Byte-exact, no trailing newline, 127 characters, inside the 1-140 gate.
//
// The line is built from its three beats, then checked against the gate
// before anything is written, so a bad line fails loudly instead of
// silently producing an invalid entry.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// Beat 1 — the green board. Beat 2 — the twist: the suite never touches
// the real system. Beat 3 — the payoff: the mock is the only working part.
const BEATS = [
  "Every check passed",
  "because every check runs against a mock",
  "and the mock is the only part of this system that has ever worked.",
];

const LINE = `${BEATS[0]} ${BEATS[1]} \u2014 ${BEATS[2]}`;

// The gate, from the kit's RULES.txt: UTF-8 text of 1 to 140 characters,
// not only white space, a single line.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

assertGate(LINE);

// The harness mounts /output; OUTPUT_DIR lets the same program be run
// locally without a mount. It defaults to the harness path.
const outDir = process.env.OUTPUT_DIR ?? "/output";

// Clear only the CONTENTS of the output dir, never the dir itself.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(`${outDir}/${entry}`, { recursive: true, force: true });
}

writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
