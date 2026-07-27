# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `AGENTS.md` with full project documentation: commands, architecture, conventions, MDX frontmatter schema, Tailwind v4 notes, font variables, and path aliases
- `README.md` rewritten with project-specific content replacing the default `create-next-app` boilerplate
- `CHANGELOG.md` following Keep a Changelog conventions
- `.github/copilot-instructions.md` pointing to `AGENTS.md` for GitHub Copilot context
- `.github/skills/commit-changelog` skill for generating Conventional Commit messages and updating the changelog
- Tech stack section on home page displaying React, Next.js, TypeScript, Node.js, Vue.js, Angular, and SCSS with brand colors
- Two new MDX articles: "La differenza tra Graceful Degradation e Progressive Enhancement" and "I professionisti del web: le figure identificate"
- `components/particles-background.tsx` — animated canvas component with moving orange dots (`#ff6900`) scoped to the hero section, implemented with native Canvas API and `requestAnimationFrame` (no external dependencies)
- `components/section-title.tsx` to standardize section headings with shared typography and accent dot across pages
- `components/section-separator.tsx` decorative divider component reused in About introduction
- New "Corsi e Certificazioni" section in About with structured entries (issuer, dates, credential ID/link, and description)
- New "AI nel workflow" section in About with dedicated narrative and professional AI capability tags

### Changed

- Service cards on home page: icon and title now displayed inline on the same row
- Service card description text increased to `text-base` with `font-serif` (PT Serif) and `leading-relaxed`
- Service card feature list text increased to `text-base`
- "Vedi tutti gli articoli" link moved below the articles box instead of inline with the section title
- Replaced all internal `<a href>` navigation with `<Link>` from `next/link` in home page
- Added fourth experience entry (SCAI Lab Srl, 2012–2016) to the experience timeline
- Hero section restructured: full-width `relative overflow-hidden` wrapper contains the canvas, inner `max-w-6xl` div constrains the text content — particles now extend edge-to-edge across the viewport
- About page layout and content expanded: vertical reverse-chronological timeline, richer experience descriptions, stacked content flow (no side-by-side approach/CTA blocks), and updated contact copy
- Home page "Tech stack" expanded with JavaScript, GraphQL, Webpack, Web Components, Docker, Git, Nuxt.js, CSS3, and HTML5 badges with brand colors
- Home page section headings refactored to use shared `SectionTitle` component for consistency (Tech stack, Esperienza, Articoli in evidenza, Attualmente sto approfondendo)
- Typographic scale updated from `text-sm` to `text-m` in key UI surfaces (home stats/cards, footer, article metadata, and MDX code/table rendering) for improved readability
- Fixed employer typo in home experience list (`Eurokidee Srl` -> `Euroidee Srl`)

## [1.0.0] - 2026-07-24

### Added

- Personal website with Next.js 16 App Router
- Home page with hero, services, stats and experience sections
- About page with professional timeline
- Blog with MDX articles (`content/articoli/`)
- MDX rendering via `next-mdx-remote` with GFM support (`remark-gfm`)
- Tailwind CSS v4 configured via CSS variables in `app/globals.css`
- Google Fonts: Inter, PT Serif, IBM Plex Mono
- SEO metadata for all pages via `generateMetadata()`
- Static generation of article pages via `generateStaticParams()`

[Unreleased]: https://github.com/fabiomarasco/fabiomarasco.it/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/fabiomarasco/fabiomarasco.it/releases/tag/v1.0.0
