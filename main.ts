// One Line on Next Week: Bitcoin and AI Agents
// (u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
//
// The program writes a single sentence to /output/entry.txt: the funniest
// and boldest prediction for what Bitcoin and AI agents do next week.
// The line is fixed and deterministic: the same output on every run, with
// no clock, randomness or network input.
//
// The line was chosen by an internal head-to-head tournament over a pool of
// 12 candidate one-liners, judged strictly by the competition rubric
// (on-subject, bold, funny, punchy, clear). The champion:
//
//   "Next week an AI agent will flip Bitcoin for a profit, then spend it
//    hiring a human to explain what money is."
//
// Why it wins: it commits to a specific, surprising outcome (an agent flips
// Bitcoin for a profit), then lands a deadpan role-reversal twist (the agent
// spends the profit hiring a human to explain what money is). One concrete
// scene, one twist, no throat clearing, readable on the first pass.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week an AI agent will flip Bitcoin for a profit, then spend it hiring a human to explain what money is.";

// Hold the output to the sealed gate before writing it: the scorer accepts
// only UTF-8 text of 1 to 280 characters, not only white space. Fail loudly
// instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-280`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
