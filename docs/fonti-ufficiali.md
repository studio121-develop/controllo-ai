# Fonti ufficiali del controllo AI

Le sole pagine da cui la routine mensile prende robot, segnali e date.
Niente blog di agenzie o di SEO: servono al massimo per scoprire una pista,
mai come fonte. Ultimo giro completo: 30/12/2026.

| Produttore | Pagina | Dominio per la ricerca |
|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/bots | developers.openai.com, openai.com |
| Anthropic | https://support.claude.com/en/articles/8896518 | support.claude.com, anthropic.com |
| Google, robot | https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers | developers.google.com |
| Google, Google-Extended | https://developers.google.com/crawling/docs/google-extended | developers.google.com |
| Google, funzioni AI | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | developers.google.com |
| Google, controlli AI | https://developers.google.com/search/docs/fundamentals/gen-ai-controls | developers.google.com |
| Google, novità | https://developers.google.com/search/updates | developers.google.com, support.google.com |
| Microsoft Bing | https://blogs.bing.com/search/ | blogs.bing.com, learn.microsoft.com |
| Meta | https://developers.facebook.com/docs/sharing/webmasters/web-crawlers | developers.facebook.com |
| Perplexity | https://docs.perplexity.ai/guides/bots | docs.perplexity.ai |
| Apple | https://support.apple.com/en-us/119829 | support.apple.com |
| Mistral | https://docs.mistral.ai/robots | docs.mistral.ai |
| DuckDuckGo | https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot | duckduckgo.com |
| Amazon | https://developer.amazon.com/amazonbot | developer.amazon.com |
| Segnale comune di addestramento | https://datatracker.ietf.org/ | datatracker.ietf.org |

## Cosa cambia da solo e cosa no

- **Si unisce da solo** (prove verdi e niente altro toccato): gli elenchi dei robot in `src/robots.ts`,
  la data `ELENCO_ROBOT_AGGIORNATO_IL`, i testi `FONTI` e la data `FONTI_VERIFICATE_IL` in `src/testi.ts`.
- **Arriva a Emanuele prima**: pesi (`PESI`), controlli nuovi o tolti, testi che leggono i clienti
  (`SPIEGAZIONI`, `SOLUZIONI`), il modo di calcolare il voto. La routine li propone nell'email, non li scrive.
