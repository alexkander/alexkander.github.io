# Architecture

## Stack

- **Astro** with **TypeScript**, built as a fully static site (SSG).
- **React** islands only where interactivity is needed; pages ship zero JS by default.
- Stylesheets are inlined into each page (`build.inlineStylesheets` in `astro.config.mjs`): the CSS is small, and inlining it saves a request before the first paint.
- Styling is undecided until the design system is defined (see [Design](design.md)).

## Languages

English at the root and Spanish under `/es/`, with translated slugs, set up by hand in `src/lib/i18n.ts` rather than with Astro's i18n routing. Details in [Content](content.md#languages).

## Content

Content lives in the repo as Markdown/MDX, managed with Astro content collections (typed frontmatter schemas; details in [Content](content.md)):

| Collection | Purpose |
|---|---|
| `posts` | Blog posts: things learned about software development, AI, homelabs, self-hosting, and updates on current work |
| `projects` | Projects built or in progress |
| `products` | Products built or maintained |

Profile data lives in `src/data/profile.ts` instead of a collection.

Publishing a post means adding an `.mdx` file to its collection and pushing. A git-based CMS (Keystatic or Decap) may be added later without changing the storage model.

## SEO

`src/layouts/Base.astro` sets the SEO and sharing tags of every page:

- Title, description, canonical URL (always on `alexkander.dev`, so the mirror does not compete with it), and `hreflang` links between languages.
- Open Graph and Twitter card tags. The shared image is the post's `image`, cropped to 1200×630 (see [Content](content.md#collections)), or the profile photo on any other page. It is a JPEG, generated at build time by `shareImage` in `src/lib/seo.ts`: social networks fetch it from their own servers.
- JSON-LD from `src/lib/seo.ts`: `Person` on the home pages and `BlogPosting` on posts.
- `public/robots.txt` allows everything and points to the sitemap.

## Analytics

Traffic is measured with self-hosted, cookieless Umami (`src/components/Analytics.astro`), only in production builds and only on `alexkander.dev`. Requirements are in [Privacy](privacy.md#analytics).

## Planned features

- RSS feed, sitemap, tags.
- Syntax highlighting (Shiki).

## Out of scope

- **Anything commercial**: prices, checkout, ads, sponsorships, or booking. The site is a non-commercial personal profile (see [Privacy](privacy.md#non-commercial-site)).
- **More languages**: the site is in English and Spanish only (see [Content](content.md#languages)).
