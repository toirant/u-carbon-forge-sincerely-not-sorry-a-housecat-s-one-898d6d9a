// Sincerely Not Sorry: A Housecat's One-Line Apology
// A program that writes the one sentence a housecat says after knocking
// a full cup of coffee onto a keyboard: an apology with no genuine regret
// anywhere in it. The cat blames the cup for sitting in the sunbeam,
// claims the warm keys, and treats the spill as a necessary experiment
// in whether coffee can swim.
//
// Usage: node main.ts  (Node 22+; writes /output/entry.txt)
import { mkdirSync, writeFileSync } from "node:fs";

// The apology. One sentence, 150 characters, and the joke lands in the
// last few words: the cat was only finding out if coffee could swim.
const APOLOGY =
  "Sorry about the coffee on your keyboard, but the cup was sitting in my sunbeam, the keys were warm, and somebody had to find out if coffee could swim.";

// The gate in RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. The brief also wants exactly one
// sentence, so check that too before writing.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters; gate needs 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // Exactly one sentence: one sentence-ending mark, at the very end.
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  const text = APOLOGY.trim();
  checkGate(text);
  // Never delete /output: the grader mounts it and runs this program as an
  // unprivileged user, so removing it fails the run. Create it if missing.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`Wrote ${text.length} characters to /output/entry.txt`);
}

main();
