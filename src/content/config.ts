import { defineCollection, z } from "astro:content";

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	schema: z.object({}),
});
const catalogChildSchema = z.object({
	title: z.string(),
	slug: z.string(),
});
const catalogItemSchema = z.object({
	title: z.string(),
	slug: z.string(),
	children: z.array(catalogChildSchema).optional().default([]),
});
const catalogCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		order: z.number(),
		items: z.array(catalogItemSchema).min(1),
	}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
	catalog: catalogCollection,
};
