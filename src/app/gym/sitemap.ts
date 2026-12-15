import type { MetadataRoute } from 'next';
import { getAllGyms } from '@/data/getGym';

/**
 * /gym/sitemap.xml — the store list and all store pages, on the inherited refinas.jp URLs.
 * It sits under /gym/ so it never collides with the WordPress /sitemap.xml on refinas.jp;
 * at launch add "Sitemap: https://refinas.jp/gym/sitemap.xml" to refinas.jp/robots.txt.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const gyms = await getAllGyms();
  return [
    { url: 'https://refinas.jp/gym/', changeFrequency: 'weekly', priority: 0.8 },
    ...gyms.map((gym) => ({
      url: `https://refinas.jp/gym/${gym.slug}/`,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];
}
