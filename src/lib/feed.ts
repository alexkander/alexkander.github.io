import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { profile, profileText } from '../data/profile';
import { getPublishedPosts, licenses, postPath } from './content';
import { ui, type Lang } from './i18n';

/** RSS feed of the published posts in one language (src/pages/rss.xml.ts and src/pages/es/rss.xml.ts). */
export async function postsFeed(context: APIContext, lang: Lang) {
  const posts = (await getPublishedPosts(lang)).filter((post) => !post.data.draft);
  const license = (l: { name: string; url: string }) => `${l.name} (${l.url})`;
  const copyright = ui[lang].feedCopyright(license(licenses.text), license(licenses.code), license(licenses.photos));
  return rss({
    title: profile.name,
    description: profileText[lang].tagline,
    site: context.site!,
    customData: `<language>${lang}</language><copyright>${profile.name}. ${copyright}</copyright>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: postPath(post),
    })),
  });
}
