import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    year: z.number(),
    status: z.enum(['completed', 'in-progress', 'prototype']),
    role: z.string(),
    tags: z.array(z.string()),
    category: z.enum(['embedded', 'automation', 'robotics', 'mechanical']),
    featured: z.boolean().default(false),
    githubUrl: z.string().optional(),
    heroImage: z.string().optional(),
    order: z.number().default(0),
    lang: z.enum(['fr', 'en']).optional(),
  }),
});

export const collections = { projects };
