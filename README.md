# [kunaldas.net](https://kunaldas.net) [![Deploy Astro Site](https://github.com/kunalworldwide/kunalworldwide.github.io/actions/workflows/deploy-astro.yml/badge.svg)](https://github.com/kunalworldwide/kunalworldwide.github.io/actions/workflows/deploy-astro.yml)

Personal portfolio and technical blog built with Astro 7. Talks and workshops, agentic AI work, local and Medium-derived writing, community groups, media appearances, and the occasional easter egg.

## Stack

- Astro 7 and React 19 islands
- Tailwind CSS 4 with a light/dark Golden Summer Fields design system
- Motion and a lazily loaded React Three Fiber hero
- Self-hosted fonts and images
- Cloudflare-proxied GitHub Pages production

## Requirements

Node.js 22.23.4 or later. Use the current Node 22 LTS release.

## Local development

```bash
cd astro-site
npm ci
npm run dev

# Verify everything before a commit
npm run check
npm run build
npm run preview -- --host 0.0.0.0 --port 4321
```

`npm run build` performs a fail-soft Medium RSS refresh before the static build. If Medium is unavailable the previously cached `src/data/medium-posts.json` remains in place.

## Content

All dates in content frontmatter use ISO dates. The build fails if any talk `location` lacks map coordinates, rather than silently dropping that talk from the map.

| Content | Location |
|---|---|
| Talks | `astro-site/src/content/talks/<slug>.md` |
| Articles | `astro-site/src/content/posts/<slug>.md` |
| Agentic work | `astro-site/src/content/agents/<slug>.md` |
| Projects | `astro-site/src/content/projects/<slug>.md` |
| Experience, education and skills | `astro-site/src/data/experience.ts` |
| Certifications | `astro-site/src/data/certifications.ts` |
| Communities | `astro-site/src/data/communities.ts` |
| YouTube appearances | `astro-site/src/data/media.json` |
| Profiles and scheduling URLs | `astro-site/src/data/socials.ts` |

New talk locations also need coordinates in `src/lib/talks.ts`.
Agent entries can reference an existing talk by filename-derived `talk` slug; the Agents page checks that reference at build time.

Medium images used in local articles are stored at `public/posts/assets/`. For new articles, run `node scripts/migrate-post-images.mjs` to self-host any remote Medium URLs in Markdown and frontmatter.

## Deployment

Pushes to `main` under `astro-site/` trigger `deploy-astro.yml`, which deploys the static build to GitHub Pages through Cloudflare. Production changes happen only through `main`.

Pull requests run `check.yml`: Astro/TypeScript checks, ESLint, high-severity dependency scanning and a complete static build. Actions are pinned by commit SHA, and Dependabot proposes weekly updates. See `SECURITY.md` for dependency triage.

A separate daily workflow opens PRs when the cached CNCF community calendar changes. That workflow updates only `src/data/cncf-events.json`.

## Security

`astro.config.mjs` enables per-page CSP hashes with import-map integrity for bundled scripts. `public/_headers` supplies deploy-layer security headers on Cloudflare Pages; the apex uses a matching Cloudflare response-header rule. Scripts, fonts and local blog images are self-hosted. YouTube is loaded only after a visitor clicks play.

## Easter eggs

Type `devops` to enter the terminal overlay; `exit` or Escape returns to normal. Type `kubectl` for a screen glitch.

## License

This project is licensed under the terms in the [LICENSE](LICENSE) file.
