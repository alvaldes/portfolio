import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { PROJECT_CATEGORIES } from "./lib/project-categories";

// Data shared by every language.
const projects = defineCollection({
	loader: file("src/content/projects.json"),
	schema: z.object({
		// Position on the Works page; getCollection() does not keep the file order.
		order: z.number().int(),
		// Section of the Works page the project is listed under.
		category: z.enum(PROJECT_CATEGORIES),
		title: z.string(),
		// Keyword-bearing page-title alternative, shared by both languages (the
		// product name plus a short English phrase).
		seoTitle: z.string().optional(),
		year: z.string(),
		stack: z.string(),
		platform: z.string(),
		active: z.number(),
		website: z.url().optional(),
		sourceCode: z.url().optional(),
		// A YouTube link or a path to a video under public/.
		video: z.string().optional(),
		channel: z.url().optional(),
		videoPoster: z.string().optional(),
		thumbCard: z.string(),
		thumbFirst: z.string(),
		thumbMockup: z.string(),
	}),
});

// One file per project and language, src/content/works/<id>/<lang>.md: the body is the long description.
const works = defineCollection({
	loader: glob({ pattern: "*/*.md", base: "src/content/works" }),
	schema: z.object({
		shortDescription: z.string(),
		// Shown instead of a link when the project has no public website.
		websiteNote: z.string().optional(),
	}),
});

// One folder per post, src/content/blog/<slug>/: a Markdown file per language next to its images.
const blog = defineCollection({
	loader: glob({ pattern: "*/*.md", base: "src/content/blog" }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			cover: image(),
			coverAlt: z.string(),
			// A muted loop under public/ shown instead of the cover on the post page; the cover stays its poster
			// and the image of cards, feeds and social previews.
			coverVideo: z.string().startsWith("/").optional(),
			tags: z.array(z.string()).default([]),
			// Drafts render in `astro dev` only.
			draft: z.boolean().default(false),
		}),
});

export const collections = { projects, works, blog };
