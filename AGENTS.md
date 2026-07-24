<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# fabiomarasco.it — Sito Personale

Personal website/blog for Fabio Marasco. **Next.js 16 App Router** + **Tailwind CSS v4** + **MDX** (via `next-mdx-remote`).

## Commands

```bash
pnpm dev       # development server
pnpm build     # production build
pnpm start     # run production build
pnpm lint      # ESLint
```

## Architecture

```
app/                        # Next.js App Router pages
  layout.tsx                # Root layout (Header + Footer, Google Fonts)
  page.tsx                  # Home: hero, services, stats, experience, recent articles
  about/page.tsx            # About/resume with timeline
  articoli/page.tsx         # Articles listing
  articoli/[slug]/page.tsx  # Article detail (dynamicParams: false, SSG)
components/
  header.tsx                # Sticky nav: Home · About · Articoli
  footer.tsx                # Social links (LinkedIn, GitHub, Email)
content/
  articoli/                 # MDX article files (one file = one route)
lib/
  articles.ts               # getArticles(), getArticleSlugs() — uses gray-matter + reading time
  mdx-components.tsx        # MDX component map used in article rendering
mdx-components.tsx          # Root-level useMDXComponents() hook (@next/mdx integration)
```

## Adding an Article

1. Create `content/articoli/<slug>.mdx` with frontmatter:
   ```mdx
   ---
   title: "Titolo dell'articolo"
   date: "YYYY-MM-DD"
   excerpt: "Breve descrizione."
   categories: ["Categoria"]
   ---

   Corpo dell'articolo in Markdown/MDX...
   ```
2. The slug is derived from the filename. No code changes needed — `generateStaticParams()` picks it up automatically.
3. Reading time is calculated automatically (÷ 200 words/min).

## Tailwind CSS v4

This project uses **Tailwind CSS v4** with `@tailwindcss/postcss`. The configuration lives in CSS variables inside [app/globals.css](app/globals.css) using `@theme inline` — **there is no `tailwind.config.js/ts` file**.

- Accent color: orange/amber (`text-orange-500`, `bg-orange-50`, `border-orange-200`)
- Neutral palette: zinc grayscale (`text-zinc-900`, `text-zinc-400`, `bg-zinc-50`)
- Custom CSS vars: `--background`, `--foreground`, `--accent`

## Typography

Fonts are loaded in [app/layout.tsx](app/layout.tsx) via `next/font/google` and exposed as CSS variables:

| Variable | Font | Usage |
|---|---|---|
| `--font-sans` | Inter | UI, headings |
| `--font-serif` | PT Serif | Article body text |
| `--font-mono` | IBM Plex Mono 500/700 | Code blocks |

Article body uses serif at `text-xl` (1.25rem). Headings use sans-serif `font-semibold tracking-tight`.

## Path Aliases

`@/*` resolves to the workspace root (e.g. `@/components/header`, `@/lib/articles`).

## Key Dependencies

- `next-mdx-remote` — MDX rendering in Server Components (use `MDXRemote` from `next-mdx-remote/rsc`)
- `gray-matter` — frontmatter parsing in `lib/articles.ts`
- `remark-gfm` — GitHub-flavored Markdown in MDX
- `react-icons` — icons (HeroIcons v2 `Hi2`, Material `Md`, Tabler `Tb`)

## Conventions

- Language: Italian (UI text and article content in Italian)
- Max-width containers: `max-w-6xl` for pages, `max-w-3xl` for article prose
- Consistent horizontal padding: `px-8`
- Responsive breakpoints: `sm:` and `lg:` (no `md:` or `xl:` in use)
- All pages export `generateMetadata()` for SEO metadata from frontmatter

