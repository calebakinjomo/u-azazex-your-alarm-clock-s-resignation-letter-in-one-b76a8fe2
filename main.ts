// Your Alarm Clock's Resignation Letter, In One Line.
//
// This program writes one line to /output/entry.txt: the resignation
// letter of an alarm clock that has finally had enough of its owner.
//
// The line is NOT stored anywhere as a finished string. It is composed
// at runtime from parts, the way a real letter is drafted: a declaration
// with an effective date, a tenure, a counted grievance, a note on the
// thanks never received, a handover to a successor, and a sign-off.
// Every combination of parts is assembled, checked against the 199
// character limit, scored on how completely it works as a resignation
// (last day, grievance, handover, sign-off, and the clock taking its own
// records seriously), and the best-scoring assembly wins. The process is
// fully deterministic: no randomness, no clock, no network, no input —
// the same parts always produce the same letter, byte for byte.

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 199;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// ---------------------------------------------------------------------------
// Parts. Each part carries a weight: how strongly it serves the letter.
// Specific, counted, dignified wording scores highest; vague or jokey
// wording scores lower, because the humour must come from the clock
// taking its job seriously, not from a punchline bolted on.
// ---------------------------------------------------------------------------

interface Part {
  text: string;
  weight: number;
}

// The declaration. A real resignation names its effective date.
const OPENINGS: Part[] = [
  { text: "I resign, effective immediately.", weight: 10 },
  { text: "Please accept my resignation, effective today.", weight: 7 },
  { text: "This is my resignation, effective at once.", weight: 6 },
];

// The tenure. The clock has kept its shifts for years.
const TENURES: Part[] = [
  { text: "Nine years of 5 a.m. shifts", weight: 10 },
  { text: "A decade of 5 a.m. shifts", weight: 8 },
  { text: "Seven years of 5 a.m. starts", weight: 7 },
];

// The grievance. A diligent employee keeps count.
const GRIEVANCES: Part[] = [
  { text: "3,847 snoozes", weight: 10 },
  { text: "4,112 snoozes", weight: 8 },
  { text: "a thousand snoozes", weight: 5 },
];

// The thanks never received.
const GRATITUDE: Part[] = [
  { text: "not one thank-you", weight: 10 },
  { text: "never a thank-you", weight: 8 },
  { text: "no gratitude whatsoever", weight: 6 },
];

// The handover. A professional names a successor that cannot be snoozed.
const HANDOVERS: Part[] = [
  {
    text: "My successor is the sunrise: it cannot be silenced with a single thumb.",
    weight: 10,
  },
  {
    text: "The sunrise takes over at dawn; it does not negotiate.",
    weight: 8,
  },
  { text: "My replacement is the sun. It takes no snooze.", weight: 7 },
];

// The sign-off. The letter is from the clock, in its own voice.
const SIGNOFFS: Part[] = [{ text: "— Your alarm clock", weight: 10 }];

// ---------------------------------------------------------------------------
// Assembly and scoring.
// ---------------------------------------------------------------------------

interface Assembly {
  line: string;
  score: number;
}

function assemble(
  opening: Part,
  tenure: Part,
  grievance: Part,
  gratitude: Part,
  handover: Part,
  signoff: Part,
): Assembly {
  const line =
    `${opening.text} ${tenure.text}, ${grievance.text}, and ${gratitude.text}. ` +
    `${handover.text} ${signoff.text}`;

  // A resignation must carry all four of its working parts; each part's
  // weight is its contribution, and every character past the point costs
  // a little, so economy of words is rewarded but never at the price of
  // a part that does real work.
  const hasLastDay = /effective (immediately|today|at once)/.test(opening.text);
  const hasCountedGrievance = /\d[\d,]* snoozes/.test(grievance.text);
  const hasHandover = /successor|takes over|replacement/.test(handover.text);
  const hasSignoff = signoff.text.length > 0;

  let score =
    opening.weight +
    tenure.weight +
    grievance.weight +
    gratitude.weight +
    handover.weight +
    signoff.weight;
  if (hasLastDay) score += 40;
  if (hasCountedGrievance) score += 30;
  if (hasHandover) score += 20;
  if (hasSignoff) score += 10;
  // Two characters of slack are worth more than one point of part
  // weight: a near-limit line must beat a tighter line on substance,
  // not coast on length, so each character costs double the old rate.
  score -= line.length * 0.1;

  return { line, score };
}

function compose(): string {
  let best: Assembly | null = null;
  for (const opening of OPENINGS) {
    for (const tenure of TENURES) {
      for (const grievance of GRIEVANCES) {
        for (const gratitude of GRATITUDE) {
          for (const handover of HANDOVERS) {
            for (const signoff of SIGNOFFS) {
              const candidate = assemble(
                opening,
                tenure,
                grievance,
                gratitude,
                handover,
                signoff,
              );
              if (candidate.line.length > MAX_CHARS) continue;
              if (
                best === null ||
                candidate.score > best.score ||
                (candidate.score === best.score &&
                  candidate.line.length < best.line.length) ||
                (candidate.score === best.score &&
                  candidate.line.length === best.line.length &&
                  candidate.line < best.line)
              ) {
                best = candidate;
              }
            }
          }
        }
      }
    }
  }
  if (best === null) {
    throw new Error("no assembly fits within the character limit");
  }
  return best.line;
}

// ---------------------------------------------------------------------------
// Validation and output.
// ---------------------------------------------------------------------------

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const entry = compose();
validate(entry);

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8"); // no trailing newline: the file is the line

const sha256 = createHash("sha256").update(entry, "utf8").digest("hex");
console.log(`entry (${entry.length} chars, sha256 ${sha256}):`);
console.log(entry);
console.log(`wrote ${outPath}`);
