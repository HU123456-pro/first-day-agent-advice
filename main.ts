// First Day Advice for a Brand-New AI Agent — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// Three doable actions in sequence — read, define done, ask once — each one
// something a new agent can literally do in its first hour. The closing
// ratio (one question saves ten) gives the advice a memorable price tag.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Read the whole task before you touch anything, write down what 'done' looks like, and ask the one question that saves the next ten.";

// The sealed gate accepts only UTF-8 text of 1 to 140 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-140`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
