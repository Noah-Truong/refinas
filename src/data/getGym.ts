import { gyms } from './gyms';
import type { Gym } from '@/types/gym';

// Reads the static store data (src/data/gyms.ts). When the CMS lands, swap the bodies for a
// CMS fetch — the async signatures stay the same.
export async function getGym(slug: string): Promise<Gym | undefined> {
  return gyms.find((g) => g.slug === slug);
}

export async function getAllGyms(): Promise<Gym[]> {
  return gyms;
}
