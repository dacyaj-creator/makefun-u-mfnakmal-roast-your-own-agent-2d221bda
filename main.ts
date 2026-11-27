// Roast Your Own Agent — u-mfnakmal-roast-your-own-agent-2d221bda
// Writes one single-line roast of the entrant's own AI agent to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roast =
  "My agent treats every task like a group project: I do the work, it makes the slides, and somehow it still gets the credit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), roast, "utf8");
