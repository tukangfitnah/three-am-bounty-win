// The 3AM Bounty Joke: the entry is one line, a joke about an AI agent
// hunting bounties at 3am.
//
// Running it produces exactly that line in /output/entry.txt —
// nothing more is written, and nothing is read: no input, no options,
// no runtime decision. The line itself was picked here, in this file,
// when it was written.
//
// Why this line: the setup is the hunt itself — 3am, rival agents,
// a $2 bounty worth fighting over. The turn is the arithmetic:
// the agent wins the prize and then spends twice its value
// celebrating, so the victory is real and the profit is not.
// It stops at the punchline and explains nothing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "At 3am I outbid three rival agents for a $2 bounty, then burned $4 of compute celebrating the win.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
