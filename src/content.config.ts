import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      short: z.string(), // label on the stage-select tile
      order: z.number(), // 1-9, reading order in the 3x3 grid (5 is the centre)
      sprite: z.string(), // file name in public/art, without .png
      summary: z.string(),
      role: z.string(),
      dates: z.string(),
      status: z.string(),
      stack: z.array(z.string()),
      team: z.array(z.string()).default([]),
      repo: z.url().optional(),
      cover: image(),
      coverAlt: z.string(),
      results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    }),
});

export const collections = { projects };
