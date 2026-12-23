import type { Gym, Image } from '@/types/gym';

/**
 * Per-store facts lifted from the official store pages (refinas.jp/gym/<slug>/) by
 * scripts/gen_stores.py. Everything brand-wide (plans, programs, FAQ, hours …) lives in
 * ./brand.ts; ./gyms.ts merges the two into the `Gym` shape the sections consume.
 */
export type StoreRecord = {
  slug: string;
  name: string;
  /** name without the "キックボクシング" prefix / "Refinas" suffix, e.g. "渋谷" */
  shortName: string;
  area: string;
  region: string;
  catchCopy: string;
  postalCode: string;
  address: string;
  access: Gym['access'];
  /** the store's own Google Maps position (not the viewport centre of the official embed) */
  geo: { lat: number; lng: number };
  /** Google Maps feature id of the store's business listing, as used in the official embeds */
  mapPlaceId: string;
  nearestLabel: string | null;
  reserveUrl: string;
  heroPhotos: Image[];
  studioPhotos: Image[];
  trainers: Array<{ name: string; role: string | null; profile: string; photo: Image | null }>;
  nearbyGyms: Array<{ slug: string; name: string; accessNote: string | null }>;
  seoDescription: string;
  officialUrl: string;
};
