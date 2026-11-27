// StatAtlas hand-in program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser
// opens at app/index.html — ES modules, one stylesheet, no build step,
// nothing fetched from the network. This program copies app/ and
// screenshots/ into the output directory and writes dossier.json there,
// the summary the judge reads (screenshots, first-load bytes, source).
// It uses the kit's vendored library, vendor/makefun-frontend.ts, which
// must stay byte for byte as the kit shipped it.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root: the directory this file sits in, never the
// process working directory, so the program works from any cwd.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The caps mirror the gate's own limits: at most 4 screenshots, each at
// most 256 KiB; app/ at most 993 files and directories and 16 MiB; the
// dossier text at most 160 KiB. An entry past any of them is refused by
// buildDossier before it is written, so a bad build fails loudly here.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`StatAtlas handed in: ${dossier.length} bytes of dossier in ${outputDir}`);
