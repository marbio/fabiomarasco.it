# fabiomarasco.it

Sito web personale e blog di Fabio Marasco. Costruito con Next.js 16 App Router, Tailwind CSS v4 e MDX.

## Stack

- **Next.js 16** — App Router, Static Site Generation
- **Tailwind CSS v4** — configurazione via CSS variables in `app/globals.css` (nessun `tailwind.config.js`)
- **MDX** — articoli scritti in Markdown/MDX con `next-mdx-remote`
- **TypeScript** — strict mode abilitato
- **pnpm** — package manager

## Comandi

```bash
pnpm dev      # server di sviluppo su http://localhost:3000
pnpm build    # build di produzione
pnpm start    # avvia la build di produzione
pnpm lint     # ESLint
```

## Struttura

```
app/                        # Pagine Next.js App Router
  layout.tsx                # Layout radice (Header + Footer, Google Fonts)
  page.tsx                  # Home page
  about/page.tsx            # Pagina about/curriculum
  articoli/page.tsx         # Lista articoli
  articoli/[slug]/page.tsx  # Articolo singolo (SSG)
components/
  header.tsx                # Navigazione sticky
  footer.tsx                # Link social (LinkedIn, GitHub, Email)
content/
  articoli/                 # File MDX degli articoli
lib/
  articles.ts               # getArticles(), getArticleSlugs()
  mdx-components.tsx        # Componenti MDX per il rendering degli articoli
```

## Aggiungere un articolo

1. Crea `content/articoli/<slug>.mdx` con il frontmatter:

```mdx
---
title: "Titolo dell'articolo"
date: "YYYY-MM-DD"
excerpt: "Breve descrizione."
categories: ["Categoria"]
---

Testo dell'articolo in Markdown/MDX...
```

2. Lo slug viene derivato dal nome del file. Non serve modificare nessun altro file — `generateStaticParams()` lo rileva automaticamente.
3. Il tempo di lettura viene calcolato automaticamente (÷ 200 parole/min).

## Font

Caricati via `next/font/google` e disponibili come CSS variables:

| Variable | Font | Utilizzo |
|---|---|---|
| `--font-sans` | Inter | UI, titoli |
| `--font-serif` | PT Serif | Corpo degli articoli |
| `--font-mono` | IBM Plex Mono | Blocchi di codice |

