import type { Gym } from '@/types/gym';
import { storeRecords } from './stores.generated';
import {
  BRAND_INSTAGRAM,
  BRAND_TEL,
  brandColumns,
  brandPhotos,
  campaign,
  facilities,
  faqs,
  hours,
  options,
  paymentMethods,
  plans,
  programs,
  voiceInstagram,
} from './brand';

/**
 * meta description overrides. Everything else uses the live page's description as is (client:
 * 現状のものを引き継ぎ); these fix obvious typos on the live pages, and 難波本店, whose live
 * page has no description.
 */
const SEO_DESCRIPTION: Record<string, string> = {
  nambahonten:
    '難波でキックボクシングならキックボクシングジムリフィナス難波本店。地下鉄御堂筋線「なんば駅」6番出口より徒歩1分！初心者を対象にフィットネス感覚でパンチやキックの練習をします。脂肪燃焼効果の高いキックボクシングで痩せやすく美しいからだを目指しましょう！',
};
const fixTypos = (s: string) =>
  s.replace('キックボクシングジならキックボクシング', 'キックボクシングならキックボクシングジム').replace('、ンチや', '、パンチや');

/**
 * The 37 published stores: per-store facts from the official pages (stores.generated.ts)
 * merged with the brand-wide content in brand.ts. Order = the official store list
 * (north → south), which the /gym list page and the footer follow.
 */
export const gyms: Gym[] = storeRecords.map((r): Gym => {
  const heroPhotos = r.heroPhotos.length ? r.heroPhotos : [brandPhotos.heroFallback];
  return {
    slug: r.slug,
    name: r.name,
    area: r.area,
    region: r.region,
    brandLabel: 'キックボクシングジム',
    status: 'published',

    catchCopy: r.catchCopy,
    heroImage: heroPhotos[0],
    heroPhotos,
    nearestLabel: r.nearestLabel ?? undefined,
    targetNote: '初心者歓迎',
    studioType: '男女可',

    postalCode: r.postalCode,
    address: r.address,
    tel: BRAND_TEL,
    telCta: BRAND_TEL,
    access: r.access,
    // 駐車場は全店なし（client 2026-11）— 店舗ごとに変わったらここを上書き
    parking: 'なし',
    geo: r.geo,
    mapPlaceId: r.mapPlaceId,

    hours,
    holiday: '毎週月曜（祝日の月曜も休館）',
    scheduleNote: '最終来館時間は閉店の1時間前となります。',

    plans: plans.map((p) => ({ ...p, ctaUrl: r.reserveUrl })),
    options,
    campaign: { ...campaign, url: r.reserveUrl },

    programs,
    scheduleType: 'none',
    reserveUrl: r.reserveUrl,

    studioPhotos: r.studioPhotos.length ? r.studioPhotos : heroPhotos,
    // トレーナーが不明な店舗は空欄のまま（client 2026-12）— 欄ごと非表示になる
    trainers: r.trainers.map((t) => ({
      name: t.name,
      role: t.role ?? undefined,
      profile: t.profile,
      photo: t.photo ?? undefined,
    })),
    // 会員様の声：文章の声はなし。公式 voice ページの Instagram 投稿を全店に掲載（client 2026-12）
    voices: [],
    voiceInstagram,

    faqs,
    // お知らせ：OFF（client 2026-12）
    showNews: false,
    news: [],
    nearbyGyms: r.nearbyGyms.map((n) => ({ ...n, accessNote: n.accessNote ?? undefined })),
    columns: brandColumns,

    facilities,
    paymentMethods,

    primaryCtaLabel: '無料体験を予約する',
    primaryCtaUrl: r.reserveUrl,
    contactUrl: r.reserveUrl,
    sns: { instagram: BRAND_INSTAGRAM },

    seo: { description: SEO_DESCRIPTION[r.slug] ?? fixTypos(r.seoDescription) },
  };
});
