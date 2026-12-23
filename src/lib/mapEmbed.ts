import type { Gym } from '@/types/gym';

/**
 * Google Maps embed that pins the store's own business listing, the same form the refinas.jp
 * store pages use ("地図を埋め込む"). An address query would pin the building instead
 * (e.g. "オーベル渋谷") and never show the store name. Falls back to the address when a store
 * has no listing yet.
 */
export function mapEmbedUrl(gym: Gym): string {
  if (!gym.mapPlaceId || !gym.geo) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(gym.address)}&z=17&hl=ja&output=embed`;
  }
  const { lat, lng } = gym.geo;
  const pb = [
    '!1m18!1m12!1m3',
    `!1d1600!2d${lng}!3d${lat}`, // 1d = visible span in metres (≈ zoom 17), centred on the store
    '!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2',
    `!1s${encodeURIComponent(gym.mapPlaceId)}!2s${encodeURIComponent(gym.name)}`,
    '!5e0!3m2!1sja!2sjp',
  ].join('');
  return `https://www.google.com/maps/embed?pb=${pb}`;
}
