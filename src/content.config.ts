import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    category: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    repo: z.string().optional(),
    // Optional extra link shown on the homepage panel, e.g. the wider project.
    related: z.object({ label: z.string(), url: z.string() }).optional(),
  }),
});

export const collections = { projects };