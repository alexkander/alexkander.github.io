# Status

- The project is scaffolded: Astro, content collections, home, posts, products, RSS, and sitemap.
- There is no projects page: it was removed until further notice. The `projects` collection is kept, still empty.
- The site is in English and Spanish: Spanish pages and posts are served under `/es/` (see [Content](content.md#languages)).
- `/about` holds the longer bio (`src/pages/about.astro`), linked from the navigation.
- `/what-i-use` lists the tools in use (`src/pages/what-i-use.astro`), linked from the navigation. The old `/uses` path redirects to it (`redirects` in `astro.config.mjs`).
- There is no CV page: it was removed until further notice.
- Both deployments (GitHub Pages and self-hosted) are in place (see [Deployment](deployment.md)).
- Analytics is live: self-hosted Umami at `stats.alexkander.dev` (see [Privacy](privacy.md#analytics)).
- Accessibility targets WCAG 2.2 AA, with automated HTML validation through `pnpm lint:html` (see [Accessibility](accessibility.md)).
- Content licenses are defined: CC BY-NC 4.0 for text, MIT for code snippets, CC BY-NC-ND 4.0 for photos, and Apache 2.0 for demos (see [Content](content.md#license)).
- Pending: the design system (see [Design](design.md)).
