import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      year: z.string(),
      category: z.enum(['Branding', 'Web', 'UX', 'Advertising', 'Motion', '3D & Code']),
      tags: z.array(z.string()),
      role: z.string(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      problem: z.string(),
      process: z.string(),
      outcome: z.string(),
      tools: z.array(z.string()),
      liveUrl: z.string().url().optional(),
      liveLabel: z.string().optional(),
      secondaryUrl: z.string().url().optional(),
      secondaryLabel: z.string().optional(),
      metrics: z.array(z.string()).optional(),
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
          })
        )
        .optional(),
    }),
});

export const collections = { work };
