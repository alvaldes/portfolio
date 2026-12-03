// Contract of the built /cv page (odd/tasks/applied-ai-repositioning.md, S25-S31).
//
// These read the emitted HTML instead of the component, because three of the
// promises are made by the markup the browser receives: which language pair is
// visible, where the iframe sits, and that the size chip belongs to the file.
// They skip when there is no build, so `npm test` still runs on a clean clone.
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const page = (lang) => resolve(root, `dist/client${lang === "es" ? "/es" : ""}/cv/index.html`);
const built = existsSync(page("en")) && existsSync(page("es"));
const read = (path) => readFileSync(path, "utf8");
const isHidden = (anchor) => /\shidden[\s>/]/.test(anchor);

// Every <a> carrying a download attribute, in document order.
const downloads = (html) => [...html.matchAll(/<a\b[^>]*\bdownload="([^"]+)"[^>]*>/g)].map((m) => ({ anchor: m[0], file: m[1] }));

const skip = built ? false : "no build in dist/, run `npm run build` first";

describe("/cv, the built page", { skip }, () => {
	it("shows only the selected language's actions (S27)", () => {
		for (const [lang, suffix] of [
			["en", "EN"],
			["es", "ES"],
		]) {
			const anchors = downloads(read(page(lang)));
			const visible = anchors.filter(({ anchor }) => !isHidden(anchor));
			const hidden = anchors.filter(({ anchor }) => isHidden(anchor));

			assert.ok(visible.length > 0, `no visible download on /${lang}/cv`);
			assert.ok(hidden.length > 0, `no hidden pair on /${lang}/cv`);
			for (const { file } of visible) assert.ok(file.includes(suffix), `${file} visible on the ${lang} page`);
			for (const { file } of hidden) assert.ok(!file.includes(suffix), `${file} visible on the ${lang} page`);
		}
	});

	it("lays the iframe on a paper frame and keeps it off mobile (S28)", () => {
		const html = read(page("en"));

		assert.match(html, /aspect-\[8\.5\/11\]/);
		assert.match(html, /max-w-\[760px\]/);
		assert.doesNotMatch(html, /h-\[75vh\]/);
		// The lazy attribute keeps the PDF off the wire where the frame is hidden.
		assert.match(html, /<iframe[^>]*\bloading="lazy"[^>]*>/);

		const thumbnails = [...html.matchAll(/<a\b[^>]*>\s*<img[^>]*page1\.png[^>]*>/g)].map((m) => m[0]);
		assert.equal(thumbnails.length, 2, "one page-1 image per language");
		for (const thumbnail of thumbnails) assert.match(thumbnail, /md:hidden/);
	});

	it("reports the size of the selected file, not of the page language (S30)", () => {
		for (const [lang, file, kb] of [
			["en", "Angel-Valdes-CV-EN.pdf", Math.round(statSync(resolve(root, "public/cv/Angel-Valdes-CV-EN.pdf")).size / 1024)],
			["es", "Angel-Valdes-CV-ES.pdf", Math.round(statSync(resolve(root, "public/cv/Angel-Valdes-CV-ES.pdf")).size / 1024)],
		]) {
			// The chip carries data-cv-lang so it switches with the version selector.
			const chips = [...read(page(lang)).matchAll(/<li data-cv-lang="(en|es)"[^>]*>([\s\S]*?)<\/li>/g)];
			const chip = chips.find(([, id]) => id === lang);
			assert.ok(chip, `no size chip for ${lang}`);
			assert.match(chip[2], new RegExp(`${kb} KB`), `${file} should read ${kb} KB`);
		}
	});
});
