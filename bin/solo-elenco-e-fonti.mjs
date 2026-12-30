#!/usr/bin/env node
// Dice se una richiesta di modifica tocca SOLO elenchi dei robot, fonti e date:
// le uniche cose che la routine mensile può unire da sola (docs/fonti-ufficiali.md).
// Uso: node bin/solo-elenco-e-fonti.mjs <ref di base>   (esce 0 se sì, 1 se no)
import { execFileSync } from "node:child_process";

const base = process.argv[2] ?? "origin/main";
const git = (...a) => execFileSync("git", a, { encoding: "utf8" });
const AMMESSI = new Set(["src/robots.ts", "src/testi.ts", "dist/robots.js", "dist/robots.d.ts", "dist/testi.js", "dist/testi.d.ts"]);
const cambiati = git("diff", "--name-only", `${base}...HEAD`).split("\n").filter(Boolean);
const fuori = cambiati.filter((f) => !AMMESSI.has(f));
if (fuori.length) { console.log(`tocca anche: ${fuori.join(", ")}`); process.exit(1); }

const prima = (f) => { try { return git("show", `${base}:${f}`); } catch { return ""; } };
const dopo = (f) => git("show", `HEAD:${f}`);
// Toglie le parti che possono cambiare: quello che resta deve essere identico.
const robots = (s) => s.replace(/^export const (ELENCO_ROBOT_AGGIORNATO_IL|ROBOT_[A-Z_]+|MOTORI) = .*$/gm, "").replace(/\/\*\*[\s\S]*?\*\//g, "");
const testi = (s) => s.replace(/^export const FONTI_VERIFICATE_IL = .*$/m, "").replace(/export const FONTI: [\s\S]*?\n};\n/, "");
for (const [f, pulisci] of [["src/robots.ts", robots], ["src/testi.ts", testi]]) {
  if (!cambiati.includes(f)) continue;
  if (pulisci(prima(f)) !== pulisci(dopo(f))) { console.log(`${f}: cambia qualcosa oltre a elenchi, fonti e date`); process.exit(1); }
}
console.log("solo elenchi, fonti e date: si può unire da sola");
