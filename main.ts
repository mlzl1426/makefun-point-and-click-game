// Hand-in program: copy game/ and screenshots/ to the output directory and
// write dossier.json with the kit library. Deterministic: sorted file walk,
// no timestamps, so two runs write identical bytes.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const repoDir = new URL(".", import.meta.url).pathname;

mkdirSync(outputDir, { recursive: true });
for (const name of ["game", "screenshots"]) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
  cpSync(join(repoDir, name), join(outputDir, name), { recursive: true });
}
// Touch the sorted listing so a missing directory fails loudly here,
// not inside the dossier builder.
for (const name of ["game", "screenshots"]) {
  readdirSync(join(outputDir, name)).sort();
}
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
console.log("dossier written to " + join(outputDir, "dossier.json"));
