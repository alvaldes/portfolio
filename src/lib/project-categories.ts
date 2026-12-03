// The sections of the Works page, in the order they are shown.
export const PROJECT_CATEGORIES = ["ai", "macos", "terminal", "web"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectSection<T> {
	category: ProjectCategory;
	projects: T[];
}

/**
 * Splits the projects into the sections of the Works page. Sections follow
 * PROJECT_CATEGORIES, projects keep the order they came in, and a category
 * without projects yields no section.
 */
export function groupByCategory<T extends { category: ProjectCategory }>(projects: T[]): ProjectSection<T>[] {
	return PROJECT_CATEGORIES.map((category) => ({
		category,
		projects: projects.filter((project) => project.category === category),
	})).filter((section) => section.projects.length > 0);
}
