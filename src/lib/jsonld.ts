import type { Gym } from '@/types/gym';

// Store URLs are inherited from refinas.jp/gym/<slug>/ (client 2026-11, SEO).
const SITE_URL = 'https://refinas.jp';

/** 営業時間ラベル → schema.org dayOfWeek（月曜は定休日のため平日＝火〜金） */
const DAYS: Record<string, string[]> = {
  平日: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  土曜: ['Saturday'],
  日祝: ['Sunday', 'PublicHolidays'],
};

/** JSON-LD @graph per spec §7: HealthClub (LocalBusiness subtype) + BreadcrumbList. */
export function gymJsonLd(gym: Gym) {
  const url = `${SITE_URL}/gym/${gym.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HealthClub',
        name: gym.name,
        image: [`${SITE_URL}${gym.heroImage.url}`],
        address: {
          '@type': 'PostalAddress',
          postalCode: gym.postalCode,
          addressRegion: gym.area,
          streetAddress: gym.address,
        },
        telephone: gym.tel,
        ...(gym.geo
          ? { geo: { '@type': 'GeoCoordinates', latitude: gym.geo.lat, longitude: gym.geo.lng } }
          : {}),
        url,
        openingHoursSpecification: gym.hours.map((h) => {
          const [opens, closes] = h.time.split('〜');
          return {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: DAYS[h.label] ?? [],
            opens,
            closes,
          };
        }),
        priceRange: '¥¥',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Refinas', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: '店舗一覧', item: `${SITE_URL}/gym/` },
          { '@type': 'ListItem', position: 3, name: gym.area, item: `${SITE_URL}/gym/` },
          { '@type': 'ListItem', position: 4, name: gym.name, item: url },
        ],
      },
    ],
  };
}
