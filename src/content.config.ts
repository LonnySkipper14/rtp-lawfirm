import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tim = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tim' }),
  schema: z.object({
    name: z.string(),
    jobTitle: z.string().optional(),
    photo: z.string().optional(),
    bio: z.string(),
    education: z.string().optional(),
    license: z.string().optional(),
    specializations: z.array(z.string()).default([]),
    order: z.number().default(99),
  }),
});

const areaPraktik = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/area-praktik' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().default('⚖️'),
    highlights: z.array(z.string()).default([]),
    order: z.number().default(99),
  }),
});

export const collections = { tim, 'area-praktik': areaPraktik };