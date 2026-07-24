---
name: commit-changelog
description: 'Generate Conventional Commit messages and update CHANGELOG.md. Use for: commit message, changelog update, feat/bugfix branches, Keep a Changelog, release notes.'
argument-hint: 'Optional: describe the change focus'
---

# Commit Message & Changelog Generator

Generate Conventional Commit messages from Git changes and update CHANGELOG.md following "Keep a Changelog" format.

## When to Use

- After completing work on a feature or bugfix branch
- When ready to commit changes and update the changelog
- To ensure consistent commit message formatting with VABB ticket numbers

## Prerequisites

- Working in a Git repository with staged or unstaged changes
- CHANGELOG.md exists at repository root
- Branch follows naming convention: `feat/FEATURE_NAME`, `bugfix/BUGFIX_NAME`, or is a base branch

---

## Procedure

### Step 1: Get Current Branch Name

```bash
git branch --show-current
```

Extract the branch type and branch name. Use this to determine the commit message prefix and changelog section:
- `feat/FEATURE_NAME` → Feature FEATURE_NAME
- `bugfix/BUGFIX_NAME` → Bug fix BUGFIX_NAME
- `develop`, `master` → Base branch for this use chore prefixes, or standard commit types (feat, fix, refactor, chore, docs, test, style).

### Step 2: Analyze Changes

Get all staged and unstaged changes:

```bash
git diff --stat
git diff --cached --stat
git status --short
```

For detailed change analysis:

```bash
git diff
git diff --cached
```

Identify:
- Files added, modified, or deleted
- Functional areas affected (infer AREA from file paths - see below)
- Nature of changes (new feature, bug fix, refactor)
- **Triviality check:** Is this formatting, comments, renames with no functional impact?

#### Inferring AREA from File Paths

Derive the AREA label from the primary files changed:

| File Path | AREA |
|-----------|------|  
| `app/` | UI | 
| `lib/` | API | 
| `components/` | UI |


If multiple areas are affected, use the most significant one or combine (e.g., `API/UI`).

### Step 3: Generate Commit Message

#### Title Rules

| Branch Pattern | Commit Prefix |
|----------------|---------------|
| `feat/FEATURE_NAME` | `feat(FEATURE_NAME): ` |
| `bugfix/BUGFIX_NAME` | `fix(BUGFIX_NAME): ` |
| Base branches | Use standard prefix: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`, `style:` |

**Title format:** `<prefix><concise description of main change>`

**Trivial changes:** If changes are only formatting, comments, or renames with no functional impact, acknowledge this in the summary (e.g., `style(FEATURE_NAME): format measurement components`).

#### Body Rules

The description must:
- Explain the **intent** of the change
- Describe the **impact** for users or developers
- Mention breaking changes (if any)
- Note new patterns or architectural decisions (if introduced)
- Be concise and factual (bullet points allowed)

**Do NOT** invent changes not visible in the diff.

### Step 4: Read CHANGELOG.md

Use `read_file` to read the existing CHANGELOG.md and identify:
- The latest release section (e.g., `## [2.7.4] - 2026/03/20`)
- Current structure and entries
- Existing VABB numbers to avoid duplicates

### Step 5: Update CHANGELOG.md

**SKIP THIS STEP** if changes are trivial (formatting, comments, renames with no functional impact). Trivial changes get a commit message but no changelog entry.

For non-trivial changes, use `replace_string_in_file` to add new entries:

**CRITICAL RULES:**
- DO NOT change the release version number
- DO NOT change the release date
- Add entries under appropriate section:
  - Features → **Change Requests:**
  - Bug fixes → **Bug Fixes:**

#### Entry Format

```markdown
**Change Requests:**

- CR | FEATURE_NAME - AREA | Detailed description of the change, what it does, why it was needed, and its impact on users or developers

**Bug Fixes:**

- FIX | BUGFIX_NAME - AREA | Detailed description of what was fixed, the root cause, and how it prevents the issue
```

**AREA** should be a short label: API, UI, AUTH, FORMS, MEASUREMENTS, OFFERS, etc.

### Step 6: Output Results

Return in this exact format:

```
### COMMIT MESSAGE TITLE

<summary line>

### COMMIT MESSAGE DESCRIPTION

<description body>

✅ **CHANGELOG.md updated** - Added entry under [VERSION] - DATE / **Section Name**
```

**For trivial changes** (no changelog update):

```
### COMMIT MESSAGE TITLE

<summary line>

### COMMIT MESSAGE DESCRIPTION

<description body>

ℹ️ **CHANGELOG.md not updated** - Trivial change (formatting/comments/renames only)
```

---

## Branch Type Quick Reference

| Branch | Commit Prefix | Changelog Section |
|--------|---------------|-------------------|
| `feat/FEATURE_NAME` | `feat(FEATURE_NAME):` | Change Requests |
| `bugfix/BUGFIX_NAME` | `fix(BUGFIX_NAME):` | Bug Fixes |
| `develop` | Based on change type | Based on change type |
| `master` | Based on change type | Based on change type |

## Standard Commit Types (for base branches)

| Type | When to Use |
|------|-------------|
| `feat:` | New functionality |
| `fix:` | Bug fixes |
| `refactor:` | Code restructuring without behavior change |
| `chore:` | Tooling, dependencies, configuration |
| `docs:` | Documentation only |
| `test:` | Test-only changes |
| `style:` | Formatting or linting only |

---

## Example: Feature Branch

**Branch:** `feat/article-opengraph`

**Changes:** Added Open Graph metadata to article pages

**Commit Message:**
```
feat(article-opengraph): add Open Graph metadata to article pages

- Adds og:title, og:description and og:type to generateMetadata() in [slug]/page.tsx
- Uses frontmatter title and excerpt as OG content
- Improves link previews when sharing articles on social media
```

**Changelog Entry:**
```markdown
### Added

- Open Graph metadata (`og:title`, `og:description`, `og:type`) generated from MDX frontmatter for all article pages, improving social media link previews
```

## Example: Bugfix Branch

**Branch:** `bugfix/reading-time`

**Changes:** Fixed incorrect reading time calculation for short articles

**Commit Message:**
```
fix(reading-time): handle edge case for articles with fewer than 200 words

- Returns a minimum of 1 min read instead of 0 for very short articles
- Fixes display issue in article listing and article detail pages
```

**Changelog Entry:**
```markdown
### Fixed

- Reading time calculation now returns a minimum of "1 min read" for articles shorter than 200 words, preventing a "0 min read" display in the article listing and detail pages
```

---

## Content Rules

**Include in changelog:**
- Changes relevant to users or developers
- Functional impact descriptions
- Technical details that aid understanding

**Exclude from changelog (commit message only):**
- Merge commits
- Trivial changes: formatting, comments, renames with no functional impact
- Mechanical or noise-only changes
- Speculative or invented features/fixes

**Style:**
- Use detailed, technical descriptions matching existing entries
- Be specific about what changed, why, and the impact
- Maintain consistency with the existing changelog voice
