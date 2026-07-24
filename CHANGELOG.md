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

### Changed

- Service cards on home page: icon and title now displayed inline on the same row
- Service card description text increased to `text-base` with `font-serif` (PT Serif) and `leading-relaxed`
- Service card feature list text increased to `text-base`
- "Vedi tutti gli articoli" link moved below the articles box instead of inline with the section title
- Replaced all internal `<a href>` navigation with `<Link>` from `next/link` in home page
- Added fourth experience entry (SCAI Lab Srl, 2012–2016) to the experience timeline
- Hero section restructured: full-width `relative overflow-hidden` wrapper contains the canvas, inner `max-w-6xl` div constrains the text content — particles now extend edge-to-edge across the viewport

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
