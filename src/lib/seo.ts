import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { profile } from '../data/profile';

/**
 * The image shown when a page is shared: a post image cropped to 1200×630, or the profile photo.
 * JPEG, because social networks fetch it from their own servers and not all of them read AVIF or WebP.
 */
export function shareImage(src: ImageMetadata, crop: boolean, position = 'center') {
  return crop
    ? getImage({ src, width: 1200, height: 630, fit: 'cover', position, format: 'jpg', quality: 90 })
    : getImage({ src, width: 600, height: 600, format: 'jpg', quality: 90 });
}

/** The author, as schema.org data for the JSON-LD of the pages (docs/architecture.md → SEO). */
export function person(site: URL, jobTitle?: string) {
  return {
    '@type': 'Person',
    name: profile.name,
    url: site.href,
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.bluesky],
    ...(jobTitle && { jobTitle }),
  };
}

/** A JSON-LD document, safe to put inside a <script> element. */
export function jsonLd(data: object): string {
  return JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
}
