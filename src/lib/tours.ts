import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './site';

export type TourEntry = CollectionEntry<'tours'>;

export async function getTours(): Promise<TourEntry[]> {
  const all = await getCollection('tours');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** "$2,875 USD" */
export const formatPrice = (n: number) => `$${n.toLocaleString('en-US')} USD`;

export function localize(entry: TourEntry, lang: Lang) {
  const d = entry.data;
  const L = lang;
  return {
    slug: entry.id,
    title: d[`title_${L}`],
    subtitle: d[`subtitle_${L}`],
    summary: d[`summary_${L}`],
    duration: d[`duration_${L}`],
    facts: d.facts.map((f) => ({ label: f[`label_${L}`], value: f.value })),
    level: d.level,
    kind: d.kind,
    category: d.category,
    image: d.image,
    priceUsd: d.price_usd,
    price: d.price_usd ? formatPrice(d.price_usd) : undefined,
    featured: d.featured,
    highlights: d[`highlights_${L}`],
    lodging: d[`lodging_${L}`],
    meals: d[`meals_${L}`],
    includes: d[`includes_${L}`],
    excludes: d[`excludes_${L}`],
    bring: d[`bring_${L}`],
    itinerary: d.itinerary.map((s) => ({ time: s[`time_${L}`], text: s[`text_${L}`] })),
  };
}
export type LocTour = ReturnType<typeof localize>;

export async function getCamino(lang: Lang) {
  const all = (await getCollection('camino')).sort((a, b) => a.data.order - b.data.order);
  return all.map((e) => ({
    n: e.data.n,
    name: e.data[`name_${lang}`],
    range: e.data[`range_${lang}`],
    text: e.data[`text_${lang}`],
    stages: e.data.stages,
    color: e.data.color,
  }));
}
