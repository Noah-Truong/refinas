export type Image = { url: string; width: number; height: number; alt: string };
export type File = { url: string; label?: string };

export type Gym = {
  slug: string;                 // post slug (URL)
  name: string;                 // store name (e.g. "キックボクシング渋谷 Refinas")
  nameKana?: string;
  area: string;                 // prefecture label, e.g. "東京" (list grouping key)
  region?: string;              // e.g. "関東" (list page section)
  brandLabel: string;           // e.g. "キックボクシングスタジオ"
  status: 'published' | 'preparing';

  // ① Hero
  catchCopy: string;
  heroImage: Image;            // lead photo — also the OG-image fallback
  heroPhotos?: Image[];        // full hero slideshow (falls back to [heroImage])
  /** hero badge for the nearest station, e.g. "渋谷駅 徒歩5分" (hidden when the store has none) */
  nearestLabel?: string;
  /** award badge in the hero — rendered only when set (client: 後から設置できる形で空欄) */
  awardBadge?: Image;
  targetNote?: string;          // e.g. "初心者歓迎"

  // ② Access / NAP
  postalCode: string;
  address: string;
  tel: string;
  /** access lines quoted as-is from the official store page (client: 路線名なしはHP引用のまま) */
  access: Array<{ text: string }>;
  /** route description under the map — empty for now (client: 経路は一旦空欄) */
  accessNote?: string;
  parking?: string;
  geo?: { lat: number; lng: number };
  /** Google Maps feature id (0x…:0x…) of the store listing — the map pins the store by name */
  mapPlaceId?: string;

  // Hours
  hours: Array<{ label: string; time: string }>;
  holiday?: string;
  /** note under the schedule hours table (falls back to the SNS line) */
  scheduleNote?: string;

  // ③ Pricing
  plans: Array<{
    planName: string;
    priceMale?: number;
    priceFemale?: number;
    price?: number;
    unit: string;               // e.g. "円/月（税抜）"
    target?: string;
    sessions?: string;          // 通い放題 / 月4回 など
    isRecommended: boolean;
    ctaUrl?: string;
  }>;
  /** priceLabel overrides the "+{price}円" display (e.g. a price that differs by plan) */
  options?: Array<{ name: string; price: number; priceLabel?: string; note?: string }>;
  campaign?: { active: boolean; title?: string; banner?: Image; url?: string };

  // ④ Programs / Schedule
  programs: Array<{
    name: string;
    description: string;
    intensity: number;          // 1–5
    durationMin?: number;
    image?: Image;
    trialOk: boolean;
  }>;
  scheduleType: 'pdf' | 'external' | 'none';
  schedulePdf?: File;
  reserveUrl?: string;

  /** studio photos for the 店舗の雰囲気 slider (falls back to heroPhotos) */
  studioPhotos?: Image[];

  // ⑤ Staff / Voices
  trainers: Array<{ name: string; nameKana?: string; role?: string; profile: string; photo?: Image }>;
  /** consentConfirmed is required by checklist ⑪ (★) — voices without it are never rendered */
  voices?: Array<{ label: string; comment: string; tags?: string[]; consentConfirmed: boolean }>;
  /** member voices from the official Instagram (refinas.jp/voice/): photo + quoted comment, linking to the post */
  voiceInstagram?: Array<{ url: string; image: Image; quote: string; label: string }>;

  // ⑥ FAQ / News / Nearby
  faqs: Array<{ q: string; a: string }>;
  /** お知らせ section toggle — off for now (client 2026-12) */
  showNews?: boolean;
  news?: Array<{ date: string; title: string; url: string; important?: boolean; pdf?: boolean }>;
  nearbyGyms?: Array<{ slug: string; name: string; accessNote?: string }>;
  /** ⑦ Column: brand-wide article picks (image card + title) */
  columns?: Array<{ title: string; url: string; image: Image }>;

  // Facilities / Payment / Type
  facilities: string[];
  studioType?: string;
  paymentMethods?: string[];

  // CTA / SNS
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  contactUrl?: string;
  telCta?: string;
  sns?: { instagram?: string; line?: string; youtube?: string };

  // SEO (optional overrides)
  seo?: { title?: string; description?: string; ogImage?: Image };
};
