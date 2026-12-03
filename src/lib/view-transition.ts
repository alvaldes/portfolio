/** Elements that morph from a list card into the page it links to. */
export type SharedElement = "work-image" | "work-title" | "post-cover" | "post-title";

/**
 * The `view-transition-name` shared by a card element and its counterpart on the detail page.
 * Names must be unique on a page and valid CSS identifiers, so the item id is reduced to
 * letters, digits and dashes; the element prefix keeps the name from starting with a digit.
 */
export function transitionName(element: SharedElement, id: string): string {
	const safeId = id.replace(/[^A-Za-z0-9_-]+/g, "-");
	return `${element}-${safeId}`;
}
