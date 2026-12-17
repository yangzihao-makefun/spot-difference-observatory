// Observatory Twins hand-in, for the spot-the-difference bounty.
// Play lives in game/index.html: two star-chart postcards side
// by side on one canvas, eight planted differences (moon rays,
// a cloud, dome stripes and lamp, a sail stripe on the lake
// boat, a buoy, an owl, the observatory cat), click either
// picture to mark one, green rings and ticks on both sides,
// a remaining counter, timer, miss count, hint on H, restart
// on R, and a win banner when all eight are found. This
// script only stages the entry for the judge: it mirrors
// game/ and screenshots/ into the output folder and asks the
// vendored helper for dossier.json.
// Try it locally with MAKEFUN_OUTPUT_DIR=out node main.ts
// Revision: staging only; the observatory is in the page.
// Second pass: caps copied from the kit starter exactly,
// so the dossier the judge rebuilds matches byte for byte.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  console.log('Observatory Twins dossier written to ' + outDir);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('Observatory Twins: no dossier written: ' + err.message);
  process.exitCode = 1;
}
