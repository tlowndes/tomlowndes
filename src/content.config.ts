import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    // Shorter title for the <title> tag when the post title is long
    metaTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    // Last meaningful revision. When omitted, the build uses the last content commit
    // if git history is available, otherwise the publish date.
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    company: z.string().optional(),
    dateLabel: z.string().optional(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
    image: z.string().optional(),
    category: z.string().optional(),
    featured: z.number().optional(),
  }),
});

const uses = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/uses" }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    // Meta description; falls back to 'why'
    description: z.string().optional(),
    category: z.enum(["carry", "sensory", "utility", "digital", "security", "homelab"]),
    role: z.string(),
    badge: z.string(),
    why: z.string(),
    image: z.string().optional(),
    buyLink: z.string().optional(),
    buyLabel: z.string().optional(),
    draft: z.boolean().optional(),
    date: z.coerce.date().optional(),
    // Last meaningful revision. Sitemap lastmod prefers this over git history.
    updated: z.coerce.date().optional(),
    link: z.string().optional(),
  }),
});

export const collections = { blog, work, projects, uses };
