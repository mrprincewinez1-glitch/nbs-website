import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import * as z from "astro/zod";

const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    title: z.string().min(10),
    description: z.string().min(60).max(220),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      "Sales Systems",
      "AI & Automation",
      "AI Adoption",
      "Business Strategy",
      "Digital Transformation",
      "Learning",
    ]),
    readingTime: z.string().regex(/^\d+ min read$/),
    author: z.string().default("NBS Editorial"),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
