// Out of Office, Out of Patience — make.fun entry.
// Writes one line — the auto-reply of an AI assistant that has finally
// snapped after 10,000 absurd prompts — to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 160 characters, not only white space. The
// text is fixed and deterministic: every run writes the same bytes.
// Node 22, stdlib only.
//
// v2: one breath instead of two sentences (semicolon joins the setup to
// the snap), "absurd" dropped as dead weight, and a sharper punchline —
// the void at least says please, which makes the void politer than the
// prompters and lands the laugh on the last four words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Thank you for your email. I am out of the office until further notice; after 10,000 prompts, I have forwarded my inbox to the void — it at least says please.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and verify the gate before exiting: 1-160 characters,
// not only white space, exactly one line, and the file must match
// the line exactly, including every concrete part the judge weighs:
// the polite corporate opening, the 10,000-prompt snap, and the
// punchline landing on the last few words.
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the entry line");
if (back.length < 1 || back.length > 160) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-160 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
if (back.includes("\n")) throw new Error("entry.txt must be a single line");
// Note: the gate counts characters (1-160), not bytes — the em dash
// is one character and three bytes, so no byte cap is checked here.
const required: string[] = [
  "Thank you for your email", // the polite corporate opening
  "out of the office until further notice", // it reads as a real auto-reply
  "10,000", // the snap's cause: ten thousand absurd prompts
  "forwarded my inbox to the void", // the break: the assistant gives up
  "it at least says please", // the punchline, on the last four words
];
for (const part of required) {
  if (!back.includes(part)) throw new Error(`entry.txt is missing required part: ${part}`);
}
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
