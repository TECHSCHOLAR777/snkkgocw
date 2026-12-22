import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

const question = z.object({ q: z.string(), a: z.string() });

const insurance = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/insurance' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      description: z.string(),
      hero: z.object({
        title: z.string(),
        text: z.string(),
        photo: image(),
        alt: z.string(),
        wide: z.boolean().default(false),
      }),
      cover: z.object({
        title: z.string(),
        items: z.array(z.object({ title: z.string(), text: z.string() })).min(1),
      }),
      showCars: z.boolean().default(false),
      documents: z.object({
        title: z.string(),
        photo: image(),
        alt: z.string(),
        items: z.array(z.string()).min(1),
      }),
      questions: z.array(question).min(1),
      cta: z.object({
        style: z.enum(['plain', 'split', 'framed']),
        title: z.string(),
        text: z.string(),
        photo: image().optional(),
        alt: z.string().default(''),
      }),
    }),
});

const people = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/people' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      experience: z.string(),
      order: z.number(),
      photo: image(),
      // How the cut-out sits in its frame, as a share of the frame.
      photoWidth: z.number(),
      photoTop: z.number(),
      career: z
        .array(z.object({ years: z.string(), company: z.string(), role: z.string() }))
        .default([]),
    }),
});

const awards = defineCollection({
  loader: file('./src/content/awards.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string().default('Award name'),
      year: z.string().default('Year'),
      from: z.enum(['LIC', 'Lexus']),
      photo: image(),
      alt: z.string(),
      wide: z.boolean().default(false),
      home: z.number().optional(),
      focus: z.string().default('center'),
    }),
});

export const collections = { insurance, people, awards };
