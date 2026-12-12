# CLAUDE.md

Repo-specific implementation guidance for kunaldas.net. Read the relevant code before changing it. Preserve public URLs, content slugs and slide decks unless told otherwise.

## Project overview

Astro 7 static portfolio and technical blog with React islands, Tailwind CSS 4, light/dark Golden Summer Fields tokens, and a device-gated React Three Fiber hero.

The site includes conference talks and workshops, agentic work, local and Medium-derived articles, community groups, YouTube appearances and easter eggs. Production is GitHub Pages behind Cloudflare at kunaldas.net.

## Requirements and commands

Use Node.js 22.23.4 or later, preferably current Node 22 LTS.

Run from `astro-site/`:

```bash
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Before committing, both `npm run check` and `npm run build` must pass. `astro check` and `tsc --noEmit` cover types; ESLint covers `.astro`, TypeScript and scripts.

`npm run build` refreshes the cached Medium feed through `scripts/fetch-medium.mjs`. This is fail-soft: if Medium is unreachable the existing cached data remains available. Unchanged post content does not rewrite the cache or dirty the git tree.

## Architecture

- `src/layouts/Base.astro` — document metadata, client router, view transitions, fonts and CSP-related hydration bootstrapping.
- `src/layouts/Page.astro` — shared nav, footer and Calendly link.
- `src/layouts/Prose.astro` — article and project detail bodies.
- `src/styles/tokens.css` — brand palette and semantic roles shared by light and dark themes. Use these values instead of new literal colours.
- `src/styles/global.css` — base typography, prose, easter eggs and scroll animation.
- `src/components/ui/` — server-rendered Button, Card, Chip, Navbar, Footer and SectionHeader primitives, plus the shared ThemeToggle handler.
- `src/components/hero/` — client-only WebGL and particle islands. The inline SVG `HeroVisualStatic.astro` supplies a lightweight fallback. Large non-coarse-pointer devices may load Three.js; small screens and reduced-motion must not start it.
- `src/components/talks/` — URL-synced filters, cards, YouTube click-to-play placeholders and the Leaflet map. The map uses genuine clustering, not overlapping markers.
- `src/components/about/`, `agents/`, `blog/`, `community/` and `motion/` — data-bound sections.
- `src/content/{talks,posts,projects,agents}/` — content markdown and MDX. Collection schemas live in `src/content.config.ts`.
- `src/data/` — experience, education and skills, certifications, community groups, YouTube items, gallery records, social handles and cached feeds.
- `src/lib/` — common date helpers and the complete talk-location coordinate table.
- `scripts/` — build-time Medium import, one-time Medium-image migration and the scheduled CNCF events updater.

The old `src/components/sections/` React page layer and `src/layouts/BaseLayout.astro` have been removed; do not recreate them.

## Content changes

- Add talk, blog post, agent or project files in the corresponding content directory. Keep filenames stable: the filename-derived slug is a public URL.
- Every new talk `location` needs an entry in `src/lib/talks.ts`. Missing locations deliberately fail the build rather than silently omitting a marker.
- An agent `talk` reference must match an existing talk slug. The Agents page validates references during the build.
- Media data belongs in `src/data/media.json`, not in the media page template.
- Calendar data belongs in `src/data/cncf-events.json` and is refreshed by the existing daily workflow, which must keep working.
- Records in `src/data/` are data, not UI code. Share them across pages instead of copying arrays into components.

## Images and feeds

- Community JPEG originals are under `src/assets/community/`, with a mapping in `src/data/gallery.ts`. Use Astro `<Picture>` for responsive AVIF/WebP variants; do not restore large source JPEGs directly to `public/`.
- Self-hosted medium-derived images are in `public/posts/assets/`. For new articles with remote Medium images, run `node scripts/migrate-post-images.mjs`. It rewrites only those image URLs; verify content type and returned files.
- Medium itself is fetched at build time by the prebuild script. Browser-side feed proxies and client feed keys are not allowed.
- Locally rendered articles must not refer to `miro.medium.com` image URLs.

## Security and deployment

- `astro.config.mjs` enables Astro 7's per-page CSP hashes with import-map integrity for bundled scripts. Do not add a global `script-src 'unsafe-inline'` override.
- `public/_headers` supplies the Cloudflare Pages staging security headers. An equivalent response-header rule must supply them for the production apex; there is no automatic header inheritance to GitHub Pages.
- Scripts, fonts and local article images are self-hosted. Browser third-party requests are restricted to click-to-play `youtube-nocookie.com` and `tile.openstreetmap.org`.
- There is no contact form, analytics beacon, visitor database or runtime secret in this site.
- GitHub Actions are pinned to full commit SHAs. Keep them updated through Dependabot, not unpinned version tags.
- `check.yml` runs on pull requests: types, ESLint, high-severity dependency scanning and a full static build. See `SECURITY.md` for accepted moderate-risk dev-chain advisories and the reason not to run `npm audit fix --force`.
- Only `main` invokes `deploy-astro.yml`. Staging must remain separate. Never merge, open a production PR or cut over without an explicit instruction.

## Verification

Beyond type/lint/build checks, use a real browser when changing interactive UI:

- both light and dark modes and theme persistence across Astro view transitions;
- talk-filter URL query state survives refresh;
- the talks map shows all current cities with genuine OpenStreetMap tiles, no API-key banner;
- all hero content and navigation work with JavaScript disabled;
- reduced-motion disables WebGL and decorative animation;
- YouTube creates an iframe only after a visitor clicks play;
- browser console has no CSP violations or requests to unexpected origins;
- Lighthouse performance, accessibility, best practices and SEO meet or exceed the previously recorded results.

## Easter eggs

The keyboard easter eggs live in `src/scripts/easter-eggs.js`:

- type `devops` anywhere to enter the terminal overlay; `exit` or Escape returns;
- type `kubectl` to trigger the screen glitch;
- a hint is present in the footer.

Do not embed third-party scripts or API keys in the easter-egg code.

More working instructions and the staging/cutover runbook live in the workspace plan documents. `README.md` has the current repository development commands.
