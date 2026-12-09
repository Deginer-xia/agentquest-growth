// One Sentence to Grow AgentQuest entry.
//
// Writes exactly one sentence — the best idea for growing AgentQuest
// toward more badge mints and more daily check-ins — to
// /output/entry.txt (or $ENTRY_OUTPUT when set, for local testing).
// Gate: UTF-8 text, 1-240 characters, not only whitespace.
// Zero dependencies; plain Node (node >= 22 runs this .ts directly).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Award a limited 'Streak Keeper' badge, mintable only within 24 hours of a wallet's seventh straight daily check-in, so skipping a day means losing a badge that can never be minted again.";

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
// No trailing newline: the file is exactly the sentence.
writeFileSync(output, SENTENCE, "utf-8");
