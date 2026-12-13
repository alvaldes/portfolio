// Contract of the built /resume page (odd/tasks/applied-ai-repositioning.md, S25-S31).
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
const page = (lang) => resolve(root, `dist/client${lang === "es" ? "/es" : ""}/resume/index.html`);
const built = existsSync(page("en")) && existsSync(page("es"));
const read = (path) => readFileSync(path, "utf8");
const isHidden = (anchor) => /\shidden[\s>/]/.test(anchor);

// Every <a> carrying a download attribute, in document order.
const downloads = (html) => [...html.matchAll(/<a\b[^>]*\bdownload="([^"]+)"[^>]*>/g)].map((m) => ({ anchor: m[0], file: m[1] }));

const skip = built ? false : "no build in dist/, run `npm run build` first";

describe("/resume, the built page", { skip }, () => {
	it("shows only the selected language's actions (S27)", () => {
		for (const [lang, suffix] of [
			["en", "EN"],
			["es", "ES"],
		]) {
			const anchors = downloads(read(page(lang)));
			const visible = anchors.filter(({ anchor }) => !isHidden(anchor));
			const hidden = anchors.filter(({ anchor }) => isHidden(anchor));

			assert.ok(visible.length > 0, `no visible download on /${lang}/resume`);
			assert.ok(hidden.length > 0, `no hidden pair on /${lang}/resume`);
			for (const { file } of visible) assert.ok(file.includes(suffix), `${file} visible on the ${lang} page`);
			for (const { file } of hidden) assert.ok(!file.includes(suffix), `${file} visible on the ${lang} page`);
		}
	});

	it("previews the page as an image, never as an embedded viewer (S28)", () => {
		const html = read(page("en"));

		// The browser's PDF viewer drew its own toolbar and a dark letterbox inside the
		// sheet, which no CSS reaches, so the preview is the rendered page.
		assert.doesNotMatch(html, /<iframe[^>]*data-resume-embed/);
		assert.doesNotMatch(html, /h-\[75vh\]/);

		const previews = [...html.matchAll(/<a\b[^>]*>\s*<img[^>]*page1\.png[^>]*>/g)].map((m) => m[0]);
		assert.equal(previews.length, 2, "one page-1 image per language");
		for (const preview of previews) {
			assert.match(preview, /href="\/resume\/Angel-Valdes-Resume-[A-Z]{2}\.pdf"/, "the preview links to its PDF");
			assert.match(preview, /max-w-\[760px\]/, "the sheet keeps its width cap");
			assert.match(preview, /loading="lazy"/);
			assert.match(preview, /alt="[^"]+"/, "the preview image needs alt text");
		}
	});

	it("reports the size of the selected file, not of the page language (S30)", () => {
		for (const [lang, file, kb] of [
			["en", "Angel-Valdes-Resume-EN.pdf", Math.round(statSync(resolve(root, "public/resume/Angel-Valdes-Resume-EN.pdf")).size / 1024)],
			["es", "Angel-Valdes-Resume-ES.pdf", Math.round(statSync(resolve(root, "public/resume/Angel-Valdes-Resume-ES.pdf")).size / 1024)],
		]) {
			// The chip carries data-resume-lang so it switches with the version selector.
			const chips = [...read(page(lang)).matchAll(/<li data-resume-lang="(en|es)"[^>]*>([\s\S]*?)<\/li>/g)];
			const chip = chips.find(([, id]) => id === lang);
			assert.ok(chip, `no size chip for ${lang}`);
			assert.match(chip[2], new RegExp(`${kb} KB`), `${file} should read ${kb} KB`);
		}
	});
});
