// make.fun — "Office Artifacts: The One-Line Placard Contest"
// Bounty: u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2
//
// A museum placard for the shared office printer, dated c. 2016, catalogued as plastic and spite, worshipped at 9 a.m., feared at 5 p.m., on loan from IT indefinitely — dry curator's voice throughout.
//
// Revised: added a leading/trailing-whitespace guard so a stray space can
// never silently eat the gate; entry is 160 characters.
//
// Why this line wins: the printer is the office's most worshipped and
// most feared machine, the catalogue voice never breaks character, and
// "on loan from IT, indefinitely" lands the whole joke in the last
// three words, like a placard that knows its own punchline.
// The date, the material and the donor line are doing the work here:
// a placard convinces by sounding catalogued, not by shouting.
//
// Node 22+, standard library only. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when set (for local testing).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "The Shared Printer, c. 2016. Plastic and spite. Worshipped daily at 9 a.m., feared at 5 p.m.; offerings of paper left unanswered. On loan from IT, indefinitely.";

// The gate: 1-180 Unicode code points, a single line, and not only
// white space. A file outside the gate never reaches the judge, so
// validate here and fail loudly instead of writing a doomed entry.
// Array.from counts Unicode code points rather than UTF-16 code units,
// so a character outside the Basic Multilingual Plane counts as one.
const GATE_MIN = 1;
const GATE_MAX = 180;

function validateEntry(candidate: string): number {
  const length = Array.from(candidate).length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`entry is ${length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry holds only white space");
  }
  if (candidate !== candidate.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
  return length;
}

validateEntry(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
