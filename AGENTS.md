# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## What this is

`Space` — a single-author technical blog UI built from the Claude Design project
"Technical blog UI mockups" (`Space Blog.dc.html`). The design's own handoff screen is
implemented at `/system` and lists the intended component inventory; keep it in sync when
components are added or renamed.

Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict), Tailwind CSS v4,
shadcn/ui (radix base), zod, pnpm.

## Commands

```bash
pnpm dev          # dev server (Turbopack) on :3000
pnpm build        # production build — also runs the TypeScript check
pnpm start        # serve the production build
pnpm lint         # eslint (flat config, eslint-config-next)
pnpm typecheck    # tsc --noEmit
pnpm format       # prettier --write . (tailwind class sorting via plugin)
pnpm format:check # prettier --check .
pnpm comments     # moderate held comments: list / approve <id> / approve --all / reject <id>
pnpm reviews      # moderate reader reviews: list / --all / approve|feature|hide|reject <id>
pnpm embeddings   # rebuild public/embeddings.json — run after editing article bodies
```

Tests use Node's built-in runner through tsx: `pnpm test` runs `tests/*.test.ts`; one file with
`node --import tsx --test tests/<file>.test.ts`, one test with `--test-name-pattern "<name>"`.

## Architecture

### Content layer (`src/lib/content/`)

All copy and post data lives here, not in components.

- `schemas.ts` — zod schemas plus the inferred types (`Post`, `Topic`, `Series`, `ArticleBlock`, …).
  `PostSummary` is `Post` minus `body`; list surfaces and client components take summaries so the
  RSC payload stays small (`toSummary` / `toSummaries` in `queries.ts`).
- `posts.ts`, `site.ts` — the data, parsed through the schemas at module load, so bad content
  fails fast at build time.
- `article-body.ts` — an unused sample body from the original mock dataset. Every published post
  carries its own `body` in `posts.ts`, rendered by `components/article/article-body.tsx`.
- `queries.ts` — every read goes through these selectors (`listPosts`, `getPostBySlug`,
  `getRelatedPosts`, `searchPosts`, …). Components never filter or sort raw arrays themselves.

### Routing

`src/app/(site)/` carries the public chrome (header + footer). The studio is parked in `src/app/_studio/`
(the leading underscore keeps it out of routing) and is not part of the live site. `src/app/not-found.tsx` renders the chrome itself for the same reason.

Filtering, sorting and pagination are URL state (`?topic=`, `?sort=`, `?series=`, `?q=`, `?page=`),
parsed and validated in the page with the `is*` guards from the content layer, and built with
`buildHref` (`src/lib/url.ts`). Filter chips, the sort toggle, pagination and the search form are
plain links/forms, so they work before hydration.

### Server vs client

Server by default. Client components exist only for: the scroll-aware header (`useScrollDirection`
in `src/hooks/` drives the collapse-on-scroll-down / expand-on-scroll-up bar), ⌘K command menu,
save/like state, home carousels and tabs, article reading progress (one scroll listener shared via
`ReadingProgressProvider`), share sheet, comment composer, discover modals, forms and the (parked) studio
editor. Reader state (saved/liked posts) lives in `SavedPostsProvider`; there is no global store.

Form submissions go through the server actions in `src/app/actions.ts`, which own validation.

Reader reviews (`/reviews`, homepage "What readers say") live in `src/lib/reviews.ts`. Every review is
stored `pending`; the owner gets an email with signed moderation links (`/api/reviews/moderate`, GET
shows, POST applies) or uses `pnpm reviews`. Turnstile keys: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and
`TURNSTILE_SECRET_KEY` (without them production refuses reviews; locally Cloudflare's test keys apply).

### Design system

`src/app/globals.css` is the single token layer — colours, radii, indigo-tinted shadows, easings,
and the `glass` / `glass-panel` / `text-gradient` / `cover-sheen` utilities — ported from the design
project's `colors_and_type.css`. Components use token utilities (`bg-bg-2`, `text-fg-2`,
`border-line-1`, `shadow-glow-sm`, `ease-expo`); no local hex values. Gradients and glows are CSS
variables applied via `style` because they are per-topic data.

Per-topic artwork (cover gradient, texture, badge classes) lives in
`src/components/post/topic-visuals.ts`. Tailwind class strings there must stay literal so the
compiler sees them.

Fonts: Louis George Cafe (300/400/400-italic/700) in `src/app/fonts/`, wired with `next/font/local`
in the root layout.

### Motion

Scroll reveals use `components/motion/reveal.tsx`, which only applies the hidden state after mount
(`data-reveal-ready` on `<html>`), so content is visible without JavaScript. Hover lift is −6px /
550ms, press is scale 0.97, all on `--ease-expo`; `prefers-reduced-motion` is honoured in
`globals.css`.

### Tailwind v4 gotcha

Quarter-step spacing utilities (`p-2.25`, `mt-1.75`) generate nothing — only halves are supported.
Use an arbitrary value (`p-[9px]`) for those.

## Writing articles

Full authoring documentation: `docs/authoring/ARTICLE_AUTHORING_GUIDE.md` (components, publishing,
best practices, AI-agent instructions).

Every task that writes, rewrites, reviews or publishes an article follows the project skill at
`.claude/skills/tech-blog-writing/SKILL.md`. Codex and other agents don't load it automatically: open
`SKILL.md` first, pick the workflow it lists for the task (write, technical article, rewrite, review), and
load the reference files it points to. This section is a quick reference to the Space-specific rules the
skill relies on.

### Content model

- Articles are records in `src/lib/content/posts.ts`, newest first at the top of the array, validated
  by `postSchema`. Required: `slug`, `title`, `dek`, `topic`, `publishedAt`, `tags`, `body`; keep
  `likes`/`views`/`commentCount` at 0 (live counts come from the DB). Reading time is derived.
- **Titles:** Short, catchy, curiosity-driven, natural editorial headlines focused on one sharp insight
  or story — never misleading clickbait, `Topic: Subtitle` colons, key-value labels, or generic filler
  ("A Complete Guide", "Everything You Need to Know"). Vary title shapes, keep figures accurate, and
  leave scope/payoff to `dek`. Full guide: `.claude/skills/tech-blog-writing/references/title-writing.md`.
- Body block kinds (`articleBlockSchema`): `paragraph`, `heading` (needs a unique `id`), `list`,
  `code` (`runnable: true` only for browser-safe Python with no network/keys), `formula` (KaTeX `tex`),
  `table`, `figure` (interactive Recharts line/area/bar — hover + legend toggles), `mermaid`,
  `callout`, `image`, `video` (YouTube, `variant: "compact"` near the top or `"feature"` card; the player
  loads only on play), `references`, `footnotes`, `correction`, `chart` (legacy static bars).
- **Markdown renders in** paragraph html, headings, list items, table headers and cells, callout
  title/body, footnotes, and correction notes. **Plain text only in** table/figure/formula/mermaid/
  image/video **captions**, figure `note`, and reference label/source/note — backticks or `**` show
  literally there. Heading text also renders as plain text in the sidebar table of contents, so keep
  Markdown out of headings.
- Write emphasis with `**`/`*`, not `__`/`_`. Link URLs may contain underscores and one level of balanced
  parentheses.
- The schema rejects duplicate heading `id`s and a `figure` `xKey` that equals a series `key`.
- Topics are defined in `site.ts` `topicBlurbs`; pick by each topic's description. Every topic must keep
  at least one post (schema requires a positive count). Series: `series: { slug, title, part }` plus a
  blurb in `seriesBlurbs`.

### Rendering gotchas

- Mermaid (12.3.0, pinned) is converted through `@excalidraw/mermaid-to-excalidraw` with a local
  patch, so rendered diagrams have no `.node` classes. On that path `<br>` becomes a newline and
  `<b>`/`<strong>`/`<i>`/`<em>`/`<span>` are stripped, so don't rely on them for emphasis. Validate new diagram source by importing the
  pinned mermaid version from cdn.jsdelivr.net in the page and calling `parse()`/`render()`.
- Mermaid and Recharts render on intersection / measured width — a hidden or non-painting preview pane
  can show them as empty. Scroll them into a painting viewport before concluding they're broken.
- Covers: `coverImage: "/articles/<slug>.png"` in `public/articles/`, served via Next/Image
  (`object-cover`, centre-anchored — keep the subject centred). Existing covers are ~1.6 MB PNGs; SVG
  is allowed. No cover falls back to the topic gradient.

### Adding a new block or interactive component

New kinds (e.g. a slider-driven simulation) are welcome when they genuinely help. Add the schema entry
in `schemas.ts`, then handle it in the exhaustive switches in `block-text.ts` and
`components/article/article-body.tsx`, plus `export-article.ts` (has a default). Client-only renderers
are lazy-loaded with `next/dynamic` in `article-body.tsx` so posts that don't use them don't pay.
Follow the design-system and a11y rules above; reader mode reuses `ArticleBody`.

### Publishing

`pnpm format && pnpm lint && pnpm typecheck && pnpm embeddings && pnpm build`, check the article in
the dev server, then branch + PR (the repo merges PRs into `main`; Vercel deploys `main`). After
deploy, confirm the live URL, the archive, `sitemap.xml` and `rss.xml`.

Subscribers are emailed automatically: the daily `email-queue` schedule (00:15 Asia/Colombo) sends any
post dated today or in the last 14 days that has not been sent yet. A future `publishedAt` waits for
that date. `pnpm broadcast <slug> --test=<email>` still previews the email; `--send` sends now instead
of waiting, and the schedule then skips that post.

### Privacy

No personal paths, account names, filenames, hostnames or identifiers in articles; use placeholders and
say so. Published git history keeps old versions.

## Coding standards

These are the standing rules for this codebase.

### Stack & structure

- Server Components by default; Client Components only when the feature genuinely requires them.
- Organize by clear responsibility. Keep business logic, UI logic, API logic, and utilities separated.
- Components stay small, focused, reusable, composable. No giant components, files, or functions.
- Prefer composition over duplication and sprawling conditional logic.

### Reuse before creating

- Before writing new code, check whether existing components, hooks, utilities, types, or logic can be
  reused or extended.
- Use shadcn/ui and existing design-system components rather than re-creating UI primitives.
- Reuse shared validation schemas and types.
- Follow DRY, but do not abstract prematurely — create an abstraction only when it names a genuinely
  reusable concept. Single-use code stays inline.

### TypeScript

- Strict. No `any`, no `@ts-ignore`, no unnecessary type assertions.
- Validate external/runtime data (API responses included) instead of trusting its shape.

### State & data

- Centralize data access in the content layer; do not scatter queries across components.
- Keep state minimal with a single source of truth. Local state over global state whenever it suffices.
- Keep server state separate from client/UI state.
- Use hooks intentionally — no reflexive `useEffect`, `useMemo`, or `useCallback`.

### UI

- Consistent loading, empty, error, and success states everywhere.
- Accessible and responsive.
- Keep Tailwind usage consistent; avoid one-off styles.
- Errors handled consistently, never leaking internal/sensitive detail to the UI.

### Hygiene

- Avoid unnecessary dependencies; never add two tools that solve the same problem.
- Remove unused code, imports, dependencies, and dead logic.
- Clear, meaningful naming. Comments only for non-obvious reasoning or constraints.
- Surgical changes only — no unrelated refactoring or rewrites.
- After meaningful changes, run format, lint, typecheck, and build.
  Never knowingly leave lint, type, or build errors unresolved.
- Prefer simple, clear, reusable, modular code over clever code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
