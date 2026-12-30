/**
 * robots.txt letto come lo leggono i robot: gruppi con più User-agent,
 * Allow che riapre, blocco * per chi non ha il suo, commenti, \r\n,
 * maiuscole miste. E i robot delle AI divisi in famiglie, con la data
 * dell'elenco: va rivisto ogni tre mesi.
 */

export const ELENCO_ROBOT_AGGIORNATO_IL = "2026-12-30";

/** Chi RISPONDE alle domande delle persone: porta citazioni e visite. Bloccarlo è un problema. */
export const ROBOT_CHE_RISPONDONO = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "Claude-Agent", "Google-Agent", "Meta-WebIndexer", "Meta-ExternalFetcher", "Amazonbot", "DuckAssistBot", "YouBot", "MistralAI-User", "MistralAI-Index"] as const;
/**
 * Chi si ADDESTRA sui testi: non porta nessuno. Bloccarlo è una scelta.
 * `__usage_ai-training` non è un robot: è il segnale comune «non addestrarti sui miei testi»
 * (bozza IETF; Anthropic lo rispetta dal 30/10/2026, Google e Bing lo leggeranno dal 2027).
 * Meta-ExternalAgent sta qui: Meta lo dichiara per addestrare i modelli e indicizzare.
 */
export const ROBOT_CHE_SI_ADDESTRANO = ["GPTBot", "ClaudeBot", "CCBot", "Bytespider", "Applebot-Extended", "omgili", "Diffbot", "cohere-ai", "anthropic-ai", "Meta-ExternalAgent", "MistralAI-Training", "__usage_ai-training"] as const;
/**
 * Google-Extended: governa l'uso dei testi per Gemini (app e Vertex AI), non le risposte AI della ricerca
 * (AI Overviews e AI Mode), che dipendono da Googlebot e dall'impostazione «Search generative AI» di Search Console.
 */
export const ROBOT_GOOGLE_AI = ["Google-Extended"] as const;
/** I motori classici, che oggi alimentano anche le risposte AI (AI Overview, Copilot). Bloccarli è grave. */
export const MOTORI = ["Googlebot", "Bingbot"] as const;

type Regola = Readonly<{ tipo: "allow" | "disallow"; percorso: string }>;
type Gruppo = Readonly<{ agenti: readonly string[]; regole: readonly Regola[] }>;

export type Robots = Readonly<{ gruppi: readonly Gruppo[]; sitemap: readonly string[]; righeNonCapite: number }>;

export function analizzaRobots(testo: string): Robots {
  const gruppi: Gruppo[] = [];
  const sitemap: string[] = [];
  let agenti: string[] = [];
  let regole: Regola[] = [];
  let inRegole = false;
  let righeNonCapite = 0;
  const chiudi = () => { if (agenti.length) gruppi.push({ agenti, regole }); agenti = []; regole = []; inRegole = false; };
  for (const grezza of testo.split(/\r?\n/)) {
    const riga = grezza.replace(/#.*$/, "").trim();
    if (!riga) continue;
    const m = /^([a-z-]+)\s*:\s*(.*)$/i.exec(riga);
    if (!m) { righeNonCapite++; continue; }
    const campo = m[1]!.toLowerCase();
    const valore = m[2]!.trim();
    if (campo === "user-agent") {
      if (inRegole) chiudi();
      agenti.push(valore.toLowerCase());
    } else if (campo === "allow" || campo === "disallow") {
      inRegole = true;
      if (agenti.length) regole.push({ tipo: campo, percorso: valore });
    } else if (campo === "sitemap") {
      sitemap.push(valore);
    } else if (!["crawl-delay", "host", "noindex", "clean-param"].includes(campo)) {
      righeNonCapite++;
    }
  }
  chiudi();
  return { gruppi, sitemap, righeNonCapite };
}

function gruppoPer(robots: Robots, agente: string): Gruppo | null {
  const nome = agente.toLowerCase();
  /* il gruppo più specifico: nome intero, poi prefisso, poi * */
  const esatto = robots.gruppi.find((g) => g.agenti.includes(nome));
  if (esatto) return esatto;
  const prefisso = robots.gruppi.find((g) => g.agenti.some((a) => a !== "*" && (nome.startsWith(a) || a.startsWith(nome))));
  if (prefisso) return prefisso;
  return robots.gruppi.find((g) => g.agenti.includes("*")) ?? null;
}

function corrisponde(percorso: string, regola: string): boolean {
  if (regola === "") return false;
  const ancorata = regola.endsWith("$");
  const pulita = ancorata ? regola.slice(0, -1) : regola;
  const re = new RegExp("^" + pulita.split("*").map((p) => p.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + (ancorata ? "$" : ""));
  return re.test(percorso);
}

/** Il percorso è permesso a questo robot? Regola più lunga vince; a parità vince Allow (come Google). */
export function permesso(robots: Robots, agente: string, percorso = "/"): boolean {
  const g = gruppoPer(robots, agente);
  if (!g) return true;
  let migliore: Regola | null = null;
  for (const r of g.regole) {
    if (!corrisponde(percorso, r.percorso)) continue;
    if (!migliore || r.percorso.length > migliore.percorso.length || (r.percorso.length === migliore.percorso.length && r.tipo === "allow")) migliore = r;
  }
  return !migliore || migliore.tipo === "allow";
}

/** Fra i robot indicati, quelli a cui la home è vietata. */
export function robotBloccati(robots: Robots, elenco: readonly string[], percorso = "/"): readonly string[] {
  return elenco.filter((r) => !permesso(robots, r, percorso));
}
