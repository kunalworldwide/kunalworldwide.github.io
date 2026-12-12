# Security

## Reporting a vulnerability

Please use a GitHub private vulnerability report or LinkedIn rather than an issue. The public website is static: it has no accounts, visitor database, contact form, or application secrets.

## Site protections

- Astro generates per-page CSP hashes and import-map integrity values. JavaScript is self-hosted; Google Fonts and runtime RSS proxies are not used.
- Cloudflare supplies HSTS, MIME-sniffing protection, framing protection, referrer policy, geolocation/camera/microphone restrictions, and same-origin opener isolation.
- Third-party resources are limited to click-to-play YouTube and OpenStreetMap tiles. Medium is fetched at build time, and its images used by local posts are self-hosted.
- No API keys, analytics beacons, forms, or runtime feed credentials are shipped to browsers.

## Dependency triage

The last full `npm audit` on 2026-12-12 resolved Rollup and Vite high-severity build-tool advisories without changing the Astro major version.

The audit also reports moderate advisories in `css-what` transitively used by Astro's CSS/SVG minification through `css-select` and `svgo`. Exposure here is limited to the trusted CSS and SVG already in this repository, processed at build time. No arbitrary visitor-controlled selectors are parsed. Accept this documented residual risk until upstream updates the transitive versions. Do not run `npm audit fix --force`, which proposes an unsafe Astro downgrade and does not address the real exposure.

Workflow actions are pinned to full commit SHAs and kept current by weekly Dependabot updates. `npm audit --audit-level=high` and the type/lint/build checks are mandatory for pull requests.
