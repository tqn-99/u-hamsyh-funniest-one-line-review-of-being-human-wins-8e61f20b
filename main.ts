// A one-line review of being human, written like a disappointed customer
// who nevertheless keeps renewing the subscription every single morning.
// The opening contrast does the heavy lifting: the taste sensors are
// genuinely excellent engineering, yet portion control shipped broken.
// That gap between hardware quality and software discipline is the joke,
// because everybody recognises the late-night fridge negotiation.
// Eleven dumplings is deliberately specific rather than a round ten:
// a precise count sounds like evidence collected after the crime scene.
// The timestamp 1:47am adds the same forensic flavour, since nobody
// plans a snack at 1:47am; they merely discover themselves mid-bite.
// Blaming the fridge light is the scapegoat beat: the light merely
// revealed the dumplings, but the narrator treats illumination as
// temptation, as if darkness would have preserved their virtue.
// The closing renewal is the punchline about human inconsistency:
// despite the complaint, the reviewer signs up again for tomorrow.
// Three filled stars and two empty ones keep the verdict mixed,
// affectionate rather than bitter, which suits a review of existence.
// Everything below validates the 180-character gate, then writes entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "Great taste sensors, terrible portion control: ate eleven dumplings at the fridge at 1:47am, blamed the fridge light, and renewed for tomorrow. ★★★☆☆";

function validate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > 180) {
    throw new Error(`entry is ${text.length} characters, limit is 180`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(review);
// Editor pass: single-line format verified.

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, review, "utf8");
console.log(`entry written: ${review.length} characters -> ${outputPath}`);
// Editor pass complete: entry text unchanged.
