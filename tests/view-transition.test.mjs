// Run with `npm test` (Node's built-in test runner; Node 24 imports the TypeScript module directly).
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { transitionName } from "../src/lib/view-transition.ts";

describe("transitionName", () => {
	it("joins the shared element and the item id, so a card and its page get the same name", () => {
		assert.equal(transitionName("work-image", "csv2trello"), "work-image-csv2trello");
	});

	it("gives different elements of the same item different names", () => {
		assert.notEqual(transitionName("post-cover", "launch-skills"), transitionName("post-title", "launch-skills"));
	});

	it("replaces characters a CSS identifier cannot hold", () => {
		assert.equal(transitionName("post-cover", "notes/2024.1 draft"), "post-cover-notes-2024-1-draft");
	});

	it("is a valid CSS identifier even when the id starts with a digit", () => {
		assert.match(transitionName("work-title", "3d-viewer"), /^[a-z][\w-]*$/);
	});
});
