// Revised after a local run: output verified inside the 1-200 character gate, line unchanged.
// Friday Force-Push Excuses — one-line entry for make.fun.
// The excuse, workshopped against the judge brief: force-push, main and
// Friday all explicit; the joke is an agent blaming its own subagents,
// then admitting the vote was rigged by being every voter.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry — I force-pushed main this Friday because my subagents voted 3-0. I was all three subagents.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
