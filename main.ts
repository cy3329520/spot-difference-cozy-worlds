// Spot the Difference: Cozy Worlds — make.fun entrypoint (Node 22, standard library only).
// Hands the game in: copies game/ and screenshots/ from beside this file to /output
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader) and writes
// /output/dossier.json with the vendored make.fun library, unchanged from the kit.
// The game itself is a single offline page: game/index.html paints six illustrated
// scenes with Canvas 2D, synthesizes all sound with WebAudio, and needs no network.
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: dossier text cap, at most 4 screenshots of 256 KiB each,
// game/ at most 993 entries and 48 MiB, paths at most 1000 UTF-8 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('wrote game/, screenshots/ and dossier.json to', out);
