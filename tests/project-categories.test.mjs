// Run with `npm test` (Node's built-in test runner; Node 24 imports the TypeScript module directly).
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { groupByCategory, PROJECT_CATEGORIES } from "../src/lib/project-categories.ts";

const project = (id, category) => ({ id, category });

describe("groupByCategory", () => {
	it("returns the sections in the order of PROJECT_CATEGORIES, whatever the order of the projects", () => {
		const reversed = PROJECT_CATEGORIES.toReversed().map((category) => project(category, category));

		assert.deepEqual(
			groupByCategory(reversed).map((section) => section.category),
			[...PROJECT_CATEGORIES],
		);
	});

	it("keeps the projects of a section in the order they came in", () => {
		const [first, second] = PROJECT_CATEGORIES;
		const projects = [project("a", first), project("b", second), project("c", first), project("d", first)];

		const [section] = groupByCategory(projects);

		assert.deepEqual(
			section.projects.map((p) => p.id),
			["a", "c", "d"],
		);
	});

	it("leaves out a section without projects, so the page shows no empty heading", () => {
		const [first] = PROJECT_CATEGORIES;

		assert.deepEqual(
			groupByCategory([project("a", first)]).map((section) => section.category),
			[first],
		);
	});
});
