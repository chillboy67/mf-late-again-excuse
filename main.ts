import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse for turning up late to work, under 160 characters:
// a real excuse for the boss, with a premise the rest of the field won't
// be using — the car disagreed about which "work" the GPS meant.
// The line lands under the limit at 135 characters.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "My GPS got me to work, but my car and I had a philosophical disagreement about which 'work' it meant. We compromised: here, eventually."
);
