/** Le parole del controllo: perché conta (per chi non è tecnico), cosa fare (per chi cura il sito), quanto pesa. */
import type { Peso } from "./tipi.js";

export const SPIEGAZIONI: Record<string, string> = {
  raggiungibile: "Se la pagina principale non risponde, nessuno legge niente: né le persone né le AI.",
  antibot: "Il sito chiede di «dimostrare di essere umani»: le AI non superano quella porta e non ti citano.",
  redirect: "Un indirizzo che rimbalza fra www e non-www confonde chi legge e fa perdere pezzi.",
  robots: "Se il sito chiude la porta ai programmi che rispondono alle domande, ChatGPT e simili non possono leggerlo e non ti citano.",
  motori: "Google e Bing alimentano anche le risposte AI: chiuderli è sparire ovunque.",
  googleai: "Google-Extended decide se Gemini può usare i testi del sito: chiuderlo toglie visibilità su Gemini, non nelle risposte AI della ricerca Google.",
  noindex: "Un «noindex» dice a tutti: non mettermi nei risultati. Va bene sulle pagine di servizio, non sulla principale.",
  titolo: "Il titolo della pagina è la prima cosa che le AI e Google leggono: deve dire cosa fai, non solo come ti chiami.",
  descrizione: "Due righe che dicono cosa fai: senza, le AI devono indovinare.",
  h1: "Un titolo principale chiaro dice subito di cosa parla la pagina.",
  lingua: "Dichiarare la lingua del sito evita risposte in lingue sbagliate.",
  testo: "Le AI leggono il testo: se ce n'è poco, o si vede solo dopo che il browser esegue dei programmi, non hanno niente da citare.",
  contatti: "Chi chiede a un'AI «chi fa questo vicino a me» ottiene nome, città e telefono: se non sono scritti, non ci sei.",
  canonical: "L'indirizzo ufficiale evita che la stessa pagina conti due volte o venga attribuita a un altro sito.",
  og: "Quando il sito viene condiviso o citato da un assistente, l'anteprima con titolo, descrizione e immagine è il tuo biglietto da visita.",
  refresh: "Un rinvio automatico fa fermare i programmi prima di leggere qualcosa.",
  llms: "Un file che riassume alle AI chi sei e cosa fai. È una proposta: Google ha dichiarato che la sua ricerca non lo usa, le altre grandi AI non si sono espresse. Facoltativo.",
  schema: "Una scheda invisibile con nome, indirizzo e attività, scritta nel modo che le AI capiscono.",
  schemaCampi: "La scheda c'è ma è incompleta: le AI trovano il nome, non dove sei o come chiamarti.",
  faq: "Le domande e risposte sono un formato comodo da leggere. Google non mostra più i risultati FAQ da maggio 2026: facoltativo.",
  sitemap: "La mappa del sito dice ai programmi quali pagine esistono: senza, ne trovano meno.",
  chisiamo: "Chi legge il sito, persona o AI, deve capire chi c'è dietro: chi siete, dove siete, come contattarvi. Non conta il nome della pagina, conta che l'informazione ci sia e sia raggiungibile dalla pagina principale.",
  pagine: "Le altre pagine importanti devono avere titolo e descrizione come la principale.",
};

export const SOLUZIONI: Record<string, string> = {
  raggiungibile: "Verificare hosting, DNS e certificato: la home deve rispondere 200 in meno di 8 secondi.",
  antibot: "Nel firewall/Cloudflare: abbassare il livello di sfida per la home o creare regole che lascino passare i bot verificati (OAI-SearchBot, PerplexityBot, Claude, Googlebot).",
  redirect: "Un solo redirect 301 da http e da www (o non-www) verso l'indirizzo canonico; niente catene.",
  robots: "Nel robots.txt togliere i Disallow per i bot che rispondono (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User). Bloccare GPTBot/ClaudeBot/CCBot resta una scelta legittima.",
  motori: "Nel robots.txt non bloccare mai Googlebot e Bingbot sulla home e sulle pagine pubbliche.",
  googleai: "Se si vuole comparire su Gemini, togliere il Disallow a Google-Extended. Per le risposte AI della ricerca Google conta l'impostazione «Search generative AI» in Search Console.",
  noindex: "Rimuovere il meta robots noindex (o l'intestazione X-Robots-Tag) dalla home e dalle pagine che devono comparire.",
  titolo: "<title> di 30-65 caratteri: cosa fai + dove + nome, es. «Serramenti in PVC e alluminio a Ragusa · Rossi».",
  descrizione: "<meta name=\"description\"> di 90-160 caratteri, specifica, diversa dal titolo.",
  h1: "Un solo <h1> testuale per pagina, con il tema della pagina; il logo non va nell'h1.",
  lingua: "<html lang=\"it\"> (o la lingua reale del testo).",
  testo: "Almeno 150-300 parole di testo reale nell'HTML della home; se il sito è solo JavaScript, attivare il rendering lato server o una versione pre-renderizzata.",
  contatti: "Scrivere in chiaro nella home (o nel footer, ma nell'HTML) nome dell'attività, indirizzo con città, telefono e email; usare href=\"tel:\" e \"mailto:\".",
  canonical: "<link rel=\"canonical\" href=\"https://dominio/pagina/\"> che punta all'indirizzo definitivo dello stesso dominio.",
  og: "Aggiungere og:title, og:description e og:image (1200×630).",
  refresh: "Sostituire il meta refresh con un redirect 301 lato server, o toglierlo.",
  llms: "Creare /llms.txt in Markdown: titolo, una frase su chi siete e cosa fate, elenco delle pagine principali con link assoluti.",
  schema: "Aggiungere nel <head> un JSON-LD di tipo LocalBusiness/ProfessionalService (o Organization) con name, url, telephone, address (streetAddress, addressLocality, postalCode), sameAs.",
  schemaCampi: "Completare il JSON-LD dell'attività con i campi mancanti indicati.",
  faq: "Una pagina o sezione di domande e risposte reali (qualunque nome abbia) con markup FAQPage, raggiungibile dalla home o dalla sitemap.",
  sitemap: "Generare /sitemap.xml e dichiararla nel robots.txt.",
  chisiamo: "Rendere raggiungibile dalla home chi siete e dove siete: una pagina che lo racconti (qualunque nome abbia), oppure i dati dell'attività nella home o nel piede di pagina, meglio se anche nei dati strutturati.",
  pagine: "Dare a ogni pagina importante un <title> e una description propri.",
};

/** Data dell'ultima verifica delle fonti. */
export const FONTI_VERIFICATE_IL = "2026-12-30";

/** Su cosa poggia ogni controllo. «documentato» = fonte pubblica del produttore; «dedotto» = buona pratica, nessuna AI dichiara di usarla. */
export const FONTI: Record<string, { base: "documentato" | "dedotto"; fonte: string }> = {
  raggiungibile: { base: "documentato", fonte: "Ogni robot legge solo pagine che rispondono: documentazione dei crawler OpenAI, Anthropic, Google." },
  antibot: { base: "documentato", fonte: "OpenAI e Anthropic: i loro robot non superano le sfide anti-bot; Google Search Central (11/11/2026): i crawler non passano le verifiche generiche di CDN e firewall." },
  redirect: { base: "documentato", fonte: "Google Search Central: reindirizzamenti e catene." },
  robots: { base: "documentato", fonte: "Rispettano robots.txt: OpenAI (OAI-SearchBot, GPTBot), Anthropic (ClaudeBot, Claude-SearchBot), Perplexity (PerplexityBot), Meta (Meta-ExternalAgent, Meta-WebIndexer), Mistral (MistralAI-Index, MistralAI-Training), DuckDuckGo (DuckAssistBot). Chi agisce su richiesta di una persona (ChatGPT-User, Perplexity-User, Meta-ExternalFetcher) può non rispettarlo. Pagine dei produttori lette il 30/12/2026." },
  motori: { base: "documentato", fonte: "Le risposte AI di Google e Copilot di Bing attingono ai rispettivi indici (documentazione Google AI Overviews e Bing)." },
  googleai: { base: "documentato", fonte: "Google, pagina Google-Extended (24/11/2026): governa Gemini e Vertex AI, non AI Overviews e AI Mode, che dipendono dall'impostazione «Search generative AI» di Search Console." },
  noindex: { base: "documentato", fonte: "Google Search Central: noindex esclude dall'indice, e le risposte AI di Google nascono dall'indice." },
  titolo: { base: "documentato", fonte: "Google Search Central: titoli descrittivi; le risposte AI di Google usano gli stessi segnali della ricerca." },
  descrizione: { base: "documentato", fonte: "Google Search Central: meta description." },
  h1: { base: "dedotto", fonte: "Buona pratica di struttura; Google non lo documenta come segnale per le risposte AI." },
  lingua: { base: "documentato", fonte: "Google Search Central: dichiarazione della lingua e versioni linguistiche." },
  testo: { base: "documentato", fonte: "OpenAI e Anthropic: i robot leggono l'HTML servito, non eseguono JavaScript; Google: contenuti nell'HTML iniziale." },
  contatti: { base: "documentato", fonte: "Google, «creare contenuti utili»: chi c'è dietro il sito, come contattarlo; linee guida sulla qualità (E-E-A-T)." },
  canonical: { base: "documentato", fonte: "Google Search Central: URL canonico." },
  og: { base: "dedotto", fonte: "Open Graph è usato da chat e social per le anteprime; nessuna AI documenta di usarlo per citare." },
  refresh: { base: "documentato", fonte: "Google Search Central: meta refresh sconsigliato, usare redirect lato server." },
  llms: { base: "dedotto", fonte: "llms.txt è una proposta (llmstxt.org). Google, guida all'ottimizzazione per le AI: la ricerca Google non lo usa. Nessuna dichiarazione da OpenAI, Anthropic, Perplexity, Microsoft." },
  schema: { base: "documentato", fonte: "Google, guida all'ottimizzazione per le AI: i dati strutturati non sono richiesti e non serve un markup speciale, ma restano utili per la ricerca; Bing: lo schema aiuta a capire i contenuti." },
  schemaCampi: { base: "documentato", fonte: "Google: proprietà consigliate di LocalBusiness/Organization." },
  faq: { base: "dedotto", fonte: "Google ha tolto i risultati FAQ (7/5/2026) e la loro documentazione (15/6/2026). Nessuna AI dichiara di preferire le FAQ." },
  sitemap: { base: "documentato", fonte: "Google e Bing: la sitemap aiuta a scoprire le pagine." },
  chisiamo: { base: "documentato", fonte: "Google, «creare contenuti utili» e linee guida sulla qualità: informazioni chiare su chi gestisce il sito. Il nome della pagina è indifferente." },
  pagine: { base: "documentato", fonte: "Google Search Central: titolo e descrizione per ogni pagina." },
};

export const PESI: Record<string, Peso> = {
  raggiungibile: 3, antibot: 3, motori: 3, noindex: 3, robots: 3, testo: 3,
  titolo: 2, descrizione: 2, contatti: 2, schema: 2, redirect: 2, canonical: 1, googleai: 1,
  h1: 1, lingua: 1, og: 1, refresh: 2, llms: 1, schemaCampi: 1, faq: 1, sitemap: 1, chisiamo: 1, pagine: 1,
};
