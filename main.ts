import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: advice must be doable on day one, so three concrete moves:
// read fully, define done, ask sharply instead of guessing.
// Craft note: "guessing twice" is the memorable sting — one question is
// cheaper than two confident mistakes.
const entry =
  "Read the whole task before touching anything, write down what 'done' looks like, and ask one sharp question instead of guessing twice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n", "utf8");
console.log(entry);
