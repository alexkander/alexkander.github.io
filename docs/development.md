# Development

Requires Node.js (see `engines` in `package.json`) and pnpm.

| Command | Description |
|---|---|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the dev server (draft posts are visible) |
| `pnpm build` | Build the static site into `dist/` (drafts excluded) |
| `pnpm preview` | Serve the production build locally |
| `pnpm check` | Type-check `.astro` and `.ts` files |
| `pnpm lint:html` | Validate the built HTML in `dist/`, including accessibility rules (run `pnpm build` first; see [Accessibility](accessibility.md)) |
| `pnpm deploy:homelab` | Deploy `origin/main` to the self-hosted target; needs private configuration (see [Deployment](deployment.md)) |

When an agent starts the dev server, use background mode: `pnpm astro dev --background`, and manage it with `pnpm astro dev stop | status | logs`.

There are no tests yet; `pnpm check`, `pnpm build`, and `pnpm lint:html` are the verification steps. Run them before pushing: CI does not.

- `astro check` does not support TypeScript 7, so `typescript` is pinned to v6.
- The build warns about empty collections (`projects`, `products`); this is expected until their first entries are added.

## Commits

Commit messages follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/), in English (see [Language conventions](language-conventions.md)):

```
<type>(<scope>): <description>

<body>
```

- **Type**, one of:

  | Type | Use it for |
  |---|---|
  | `feat` | A new feature, page, or post, or a new version of one in another language |
  | `fix` | A bug, or a correction to published content |
  | `docs` | Changes to `docs/`, `README.md`, or `CLAUDE.md` only |
  | `style` | Formatting with no change in behavior |
  | `refactor` | Code changes that neither fix a bug nor add a feature |
  | `perf` | Performance improvements |
  | `test` | Tests |
  | `build` | Dependencies, the Astro configuration, or the build |
  | `ci` | GitHub Actions workflows |
  | `chore` | Anything else that does not touch the site or the docs |
  | `revert` | Reverting a previous commit |

- **Scope** is optional and names the area, e.g. `posts`, `i18n`, `seo`, `privacy`, `a11y`, or `deploy`.
- **Description**: imperative mood, lowercase, no final period, and at most 72 characters with the type and scope, e.g. `feat(posts): add the eclipse post in Spanish and English`.
- **Body**: optional, after a blank line. Explain what changed and why, wrapped at 72 characters.
- **Breaking changes** that need action from whoever deploys or maintains the site (a changed public URL without a redirect, a renamed secret) get `!` after the type or scope and a `BREAKING CHANGE:` footer.
- One logical change per commit. Commit messages are public: follow [Public repository](public-repository.md).

Astro docs: https://docs.astro.build
