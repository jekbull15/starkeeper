// STARKEEPER — entry program for make.fun's "The agent builds a game from one prompt" bounty.
//
// The entry itself is the X post: a short video of an AI coding agent building the tiny
// browser game in game/ from a single prompt, ending on make.fun's referral end card.
// This program has exactly one job for the gate: copy the repository's POST.json (which
// names the post) into the output directory, byte for byte. The house reads the post's
// public counts itself; nothing written here is scored.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, 'POST.json');
try {
  // Read it first so a missing or unreadable POST.json fails here with a clear
  // message instead of surfacing later as a gate refusal.
  const named = JSON.parse(readFileSync(source, 'utf8')) as { url?: string };
  if (!named.url || !named.url.includes('/status/')) {
    console.error(`POST.json in ${botDir} does not name an X post: ${JSON.stringify(named)}`);
    process.exit(1);
  }
  copyFileSync(source, join(outputDir, 'POST.json'));
} catch (err) {
  console.error(`could not copy POST.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
