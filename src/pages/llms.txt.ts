import type { APIRoute } from "astro";
import { getRelativeLocaleUrl } from "astro:i18n";
import { getPosts } from "../lib/blog";
import { buildLlmsTxt, type LlmsData } from "../lib/llms";
import { getProjects } from "../lib/projects";
import { getDictionary } from "../i18n/utils";

// Falls back to the request URL when `site` is not set in astro.config.mjs, as rss.ts does.
function siteUrl(context: Parameters<APIRoute>[0]): URL {
	return context.site ?? context.url;
}

/**
 * A static summary of the site for AI search engines, derived from the content
 * collections and the locale dictionary so it can never drift from them. The
 * text ships in English, the site's default language; Spanish URLs are listed
 * next to the English ones, as the Works and Blog sections already do.
 */
export const GET: APIRoute = async (context) => {
	const lang = "en";
	const dictionary = getDictionary(lang);

	// Absolute link for every listed page: the section in both languages, in the
	// same shape the RSS feeds build their links.
	const href = (lang: "en" | "es", path: string): string =>
		new URL(getRelativeLocaleUrl(lang, path), siteUrl(context)).href;

	const projects = await getProjects(lang);
	const posts = await getPosts(lang);

	const data: LlmsData = {
		dictionary: {
			site: { title: dictionary.site.title, description: dictionary.site.description },
			about: { banner: dictionary.home.banner },
			works: {
				description: dictionary.works.description,
				aiCategoryLabel: dictionary.works.categories.ai,
			},
			blog: { description: dictionary.blog.description },
			resume: { description: dictionary.resume.description },
			contact: { cta: dictionary.footer.contact_me, email: dictionary.footer.mail },
		},
		projects: projects.map((project) => ({
			id: project.id,
			title: project.title,
			shortDescription: project.shortDescription,
			category: project.category,
		})),
		posts: posts.map((post) => ({
			slug: post.slug,
			title: post.data.title,
			description: post.data.description,
		})),
		urls: {
			home: href("en", ""),
			homeEs: href("es", ""),
			works: href("en", "works"),
			worksEs: href("es", "works"),
			blog: href("en", "blog"),
			blogEs: href("es", "blog"),
			resume: href("en", "resume"),
			resumeEs: href("es", "resume"),
		},
	};

	return new Response(buildLlmsTxt(data), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
