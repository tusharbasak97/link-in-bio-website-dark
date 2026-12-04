import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    'https://tusharbasak97.github.io/link-in-bio-website-dark/';
  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-12-04T00:00:00Z'),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
