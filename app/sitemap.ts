import type { MetadataRoute } from 'next';
import { INSIGHTS } from '@/lib/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.diarchgroup.com';
  return [
    { url: `${base}/`, priority: 1.0 },
    { url: `${base}/verticals`, priority: 0.9 },
    { url: `${base}/contact`, priority: 0.7 },
    { url: `${base}/careers`, priority: 0.7 },
    ...INSIGHTS.map((i) => ({
      url: `${base}/insights/${i.slug}`,
      lastModified: new Date(i.datePublished),
      priority: 0.6,
    })),
  ];
}
