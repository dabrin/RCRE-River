import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const step = z.object({
  time_es: z.string(),
  time_en: z.string(),
  text_es: z.string(),
  text_en: z.string(),
});

const fact = z.object({ label_es: z.string(), label_en: z.string(), value: z.string() });

const tours = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/tours' }),
  schema: z.object({
    title_es: z.string(),
    title_en: z.string(),
    subtitle_es: z.string().optional(),
    subtitle_en: z.string().optional(),
    category: z.enum(['hike', 'bike', 'raft', 'camino']),
    kind: z.enum(['day', 'weekend', 'multi']),
    duration_es: z.string(),
    duration_en: z.string(),
    /** Datos rápidos: días de aventura, distancia, etc. */
    facts: z.array(fact).default([]),
    level: z.number().int().min(1).max(3).optional(),
    /** Precio por persona en USD */
    price_usd: z.number().optional(),
    /** Nombre de archivo dentro de src/assets/img/ */
    image: z.string(),
    summary_es: z.string(),
    summary_en: z.string(),
    highlights_es: z.array(z.string()).default([]),
    highlights_en: z.array(z.string()).default([]),
    lodging_es: z.string().optional(),
    lodging_en: z.string().optional(),
    meals_es: z.string().optional(),
    meals_en: z.string().optional(),
    includes_es: z.array(z.string()).default([]),
    includes_en: z.array(z.string()).default([]),
    excludes_es: z.array(z.string()).default([]),
    excludes_en: z.array(z.string()).default([]),
    bring_es: z.array(z.string()).default([]),
    bring_en: z.array(z.string()).default([]),
    itinerary: z.array(step).default([]),
    featured: z.boolean().optional(),
    order: z.number().default(99),
  }),
});

const camino = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/camino' }),
  schema: z.object({
    order: z.number(),
    n: z.string(),
    name_es: z.string(),
    name_en: z.string(),
    range_es: z.string(),
    range_en: z.string(),
    text_es: z.string(),
    text_en: z.string(),
    /** Cantidad de etapas del tramo (define el ancho en la barra de progreso) */
    stages: z.number(),
    color: z.string(),
  }),
});

export const collections = { tours, camino };
