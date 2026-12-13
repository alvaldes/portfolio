/**
 * The builder for /llms.txt: a summary of the site for AI search engines.
 *
 * Pure by design — no `astro:content`, no `astro:*` imports, no filesystem, so
 * the repo's `node --test` suite can import it without building. The endpoint
 * (`src/pages/llms.txt.ts`) resolves every fact — titles, descriptions and
 * URLs — from the content collections and the locale dictionary, so a project
 * edited or removed from `src/content/projects.json` disappears from `llms.txt`
 * the same way it disappears from the Works page, instead of surviving in a
 * hand-written file.
 */

/** A project as the builder receives it; `projects` arrives in the Works page `order`. */
export interface LlmsProject {
	id: string;
	title: string;
	shortDescription: string;
	/** The Works page section the project is listed under; `ai` ones are listed first. */
	category: string;
}

/** A blog post as the builder receives it. */
export interface LlmsPost {
	slug: string;
	title: string;
	description: string;
}

/** The locale dictionary values the builder needs, already read for the language. */
export interface LlmsDictionary {
	site: { title: string; description: string };
	about: { banner: string };
	works: { description: string; aiCategoryLabel: string };
	blog: { description: string };
	resume: { description: string };
	contact: { cta: string; email: string };
}

/** Every page `llms.txt` links to, as absolute URLs resolved by the endpoint. */
export interface LlmsUrls {
	home: string;
	homeEs: string;
	works: string;
	worksEs: string;
	blog: string;
	blogEs: string;
	resume: string;
	resumeEs: string;
}

/** The already-resolved input of the builder: dictionary values, collections, URLs. */
export interface LlmsData {
	dictionary: LlmsDictionary;
	projects: LlmsProject[];
	posts: LlmsPost[];
	urls: LlmsUrls;
}

/**
 * Returns the complete llms.txt document from already-resolved data. Every fact
 * in the output comes from `data` — this function only holds the file's shape,
 * its headings and the wording that connects them.
 */
export function buildLlmsTxt(data: LlmsData): string {
	const { dictionary, projects, posts, urls } = data;
	const { site, about, works, blog, resume, contact } = dictionary;

	// The Works page renders the AI category first; llms.txt lists the same
	// grouping, in whatever order the caller handed over per group.
	const aiProducts = projects.filter((project) => project.category === "ai");
	const otherProjects = projects.filter((project) => project.category !== "ai");
	const projectLines = [...aiProducts, ...otherProjects].map(
		(project) => `- [${project.title}](${urls.works}${project.id}/): ${project.shortDescription}`,
	);
	const postLines = posts.map((post) => `- [${post.title}](${urls.blog}${post.slug}/): ${post.description}`);

	return [
		`# ${site.title}`,
		"",
		site.description,
		"",
		"## About",
		"",
		`Personal site: ${urls.home} (Spanish: ${urls.homeEs}) — "${about.banner}"`,
		"",
		"## Projects",
		"",
		`${works.description}. From ${urls.works} (Spanish: ${urls.worksEs}), ${works.aiCategoryLabel} first:`,
		"",
		...projectLines,
		"",
		"## Blog",
		"",
		`${blog.description} From ${urls.blog} (Spanish: ${urls.blogEs}):`,
		"",
		...postLines,
		"",
		"## Resume",
		"",
		resume.description,
		`${urls.resume} (Spanish: ${urls.resumeEs})`,
		"",
		"## Contact",
		"",
		contact.cta,
		`Email: ${contact.email}`,
		"",
	].join("\n");
}
