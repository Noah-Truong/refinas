import type { Gym } from '@/types/gym';

// Store URLs are inherited from refinas.jp/gym/<slug>/ (client 2026-11, SEO) — trailing
// slash included, as the live site serves them.
const SITE_URL = 'https://refinas.jp';

/** 営業時間ラベル → schema.org dayOfWeek（月曜は定休日のため平日＝火〜金） */
const DAYS: Record<string, string[]> = {
  平日: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  土曜: ['Saturday'],
  日祝: ['Sunday', 'PublicHolidays'],
};

/**
 * Split "東京都渋谷区渋谷3丁目1-8 オーベル渋谷 1階" into the PostalAddress parts Google reads:
 * region (都道府県), locality (市区町村 — 政令市は区まで), street (the rest).
 */
function splitAddress(address: string) {
  const m = address.match(/^(東京都|北海道|(?:京都|大阪)府|.{2,3}県)(.+?[市区町村])(.*)$/);
  if (!m) return { streetAddress: address };
  let [, region, locality, street] = m;
  // 政令指定都市は「○○市○○区」までを locality に含める（例：札幌市中央区）
  const ward = street.match(/^(.+?区)/);
  if (locality.endsWith('市') && ward && ward[1].length <= 5) {
    locality += ward[1];
    street = street.slice(ward[1].length);
  }
  return { addressRegion: region, addressLocality: locality, streetAddress: street.trim() };
}

/** JSON-LD @graph per spec §7: HealthClub (LocalBusiness subtype) + BreadcrumbList. */
export function gymJsonLd(gym: Gym) {
  const url = `${SITE_URL}/gym/${gym.slug}/`;
  const photos = gym.heroPhotos?.length ? gym.heroPhotos : [gym.heroImage];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HealthClub',
        '@id': `${url}#gym`,
        name: gym.name,
        url,
        ...(gym.seo?.description ? { description: gym.seo.description } : {}),
        image: photos.slice(0, 3).map((p) => `${SITE_URL}${p.url}`),
        telephone: gym.tel,
        address: {
          '@type': 'PostalAddress',
          postalCode: gym.postalCode,
          ...splitAddress(gym.address),
          addressCountry: 'JP',
        },
        ...(gym.geo
          ? { geo: { '@type': 'GeoCoordinates', latitude: gym.geo.lat, longitude: gym.geo.lng } }
          : {}),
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
        ...(gym.sns?.instagram ? { sameAs: [gym.sns.instagram] } : {}),
        brand: { '@type': 'Brand', name: 'Refinas' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Refinas', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: '店舗一覧', item: `${SITE_URL}/gym/` },
          { '@type': 'ListItem', position: 3, name: gym.name, item: url },
        ],
      },
    ],
  };
}
