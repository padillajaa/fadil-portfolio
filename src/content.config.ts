import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'System Analysis & Development',
      'Digital Product / System Development',
      'Business & Strategic Analysis',
      'Technical Labs / Cybersecurity Fundamentals',
      'Website Security / WordPress',
      'Creative & Digital Media',
      'Early Web Development',
    ]),
    status: z.enum(['In Progress', 'Academic', 'Prototype', 'Completed', 'Concept']),
    year: z.number().optional(),
    role: z.string(),
    featured: z.boolean().default(false),
    coverImage: z.string().optional(),
    technologies: z
      .array(
        z.object({
          name: z.string(),
          usage: z.enum(['Used', 'Practiced', 'Planned', 'Explored', 'Project stack']),
        })
      )
      .default([]),
    contributions: z.array(z.string()).default([]),
    links: z
      .object({
        github: z.url().optional(),
        demo: z.url().optional(),
      })
      .optional(),
    draft: z.boolean().default(false),
    order: z.number().optional(),
  }),
});

export const collections = { projects };
