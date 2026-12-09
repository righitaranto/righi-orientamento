# Scegli la tua strada · Orientamento Righi

Sito di orientamento dell'I.I.S.S. «Augusto Righi» di Taranto: indirizzi di studio, quiz per scegliere, video, esperienze, sedi e open day.

È un sito statico generato con [Eleventy](https://www.11ty.dev/) e pubblicato su GitHub Pages. I contenuti stanno in file di testo semplici (Markdown e YAML), quindi si possono modificare anche direttamente dal sito di GitHub, senza installare nulla.

## Pagine

| Pagina | URL | File |
|---|---|---|
| Home | `/` | `src/index.njk` |
| Elenco indirizzi | `/indirizzi/` | `src/indirizzi.njk` |
| Un indirizzo | `/indirizzi/<nome-file>/` | `src/indirizzi/*.md` |
| Quiz | `/quiz/` | `src/quiz.njk` + `src/assets/js/quiz.js` |
| Video | `/video/` | `src/video.njk` |
| Esperienze | `/esperienze/` | `src/esperienze.njk` |
| Sedi | `/sedi/` | `src/sedi.njk` |
| Open day e contatti | `/contatti/` | `src/contatti.njk` |

## Dove si modificano i contenuti

| Cosa | File |
|---|---|
| Nome della scuola, contatti, social, **date dell'open day** | `src/_data/site.yml` |
| Voci del menu | `src/_data/menu.yml` |
| Gruppi (quadriennali, tecnico, licei) | `src/_data/gruppi.yml` |
| Quadri orari | `src/_data/piani.yml` |
| Video non legati a un indirizzo | `src/_data/videoteca.yml` |
| Esperienze, viaggi all'estero | `src/_data/esperienze.yml` |
| Foto | `src/assets/img/` |
| Grafica (colori, font, impaginazione) | `src/assets/css/style.css` |

Le date dell'open day già passate vengono nascoste automaticamente.

Nei testi, `**parole**` diventano **grassetto** evidenziato in blu.

## Aggiungere un indirizzo

1. Copia un file in `src/indirizzi/`, per esempio `informatica-telecomunicazioni.md`, e rinominalo (il nome del file diventa l'indirizzo web della pagina).
2. Modifica i campi in alto (tra le righe `---`) e il testo sotto, che è la descrizione "In breve".
3. Metti le foto in `src/assets/img/` e scrivi i nomi nel campo `foto`.

Il nuovo indirizzo compare da solo nella home (alveare), nell'elenco, nella pagina Video (se ha un `video`) e nel quiz.

Campi principali:

```yaml
titolo: Nome completo
breve: Nome corto (menu, pulsanti)
gruppo: q            # q = quadriennale, t = tecnico 5 anni, l = liceo (vedi gruppi.yml)
ordine: 7            # posizione negli elenchi
slogan: Una frase che invoglia
foto: [foto1.jpg, foto2.jpg]
video: https://www.youtube.com/watch?v=...   # facoltativo
etichetta: Posti limitati                    # facoltativo
tag: [Parola chiave, ...]
partner: Aziende ed enti                     # facoltativo
impari: [...]                                # "Cosa imparerai"
profilo: { saprai: [...], lavoro: [...], studi: [...] }
piano:
  tipo: tecnico      # quadriennale | tecnico | liceo
  quadro: info       # chiave in piani.yml (non serve per i quadriennali)
  temi: [...]        # aree di indirizzo (quadriennali) o materie del triennio
quiz:
  aree: { dig: 3, cyb: 1 }   # quanto l'indirizzo è legato a ogni area di interesse (0-3)
  pratica: 2                 # da -3 (teorico) a 3 (molto pratico)
  rapidita: 1                # da -3 (università lunga) a 3 (lavoro presto)
```

Le aree del quiz sono: `mec` meccanica e robot, `ele` elettricità ed elettronica, `dig` programmazione e IA, `cyb` sicurezza informatica, `vol` aerei e volo, `org` logistica e organizzazione, `amb` energia e ambiente, `sci` scienze e laboratorio, `spo` sport e benessere. Domande e profili del quiz sono in `src/assets/js/quiz.js`.

## Aggiungere una pagina

Crea un file `src/nome-pagina.njk` partendo da uno esistente (per esempio `src/esperienze.njk`), cambia `title`, `description` e `permalink`, poi aggiungi la voce in `src/_data/menu.yml`.

## Provare il sito sul proprio computer

Serve [Node.js](https://nodejs.org/) 20 o più recente.

```bash
npm install      # solo la prima volta
npm start        # apre il sito su http://localhost:8080 e lo ricarica a ogni modifica
npm run build    # genera il sito nella cartella _site
```

## Pubblicare su GitHub Pages

1. Crea un repository su GitHub e carica questi file sul ramo `main`.
2. Su GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. A ogni modifica sul ramo `main` il sito si ripubblica da solo (scheda **Actions**). L'indirizzo sarà `https://<utente>.github.io/<nome-repo>/`.

Il prefisso `/<nome-repo>/` nei link viene impostato in automatico dal workflow (`.github/workflows/deploy.yml`). Funziona anche con un dominio personalizzato.
