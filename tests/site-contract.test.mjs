// Structural contract of the Applied AI repositioning (odd/tasks/applied-ai-repositioning.md).
//
// These assert the invariants a later content edit could break silently: the Works
// order, the projects that were retired, the CV path, and the static files search
// engines read. Deliberate copy changes live in src/i18n/locales and are not
// duplicated here, where a test could only ever agree with itself.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(resolve(root, path), "utf8");
const locale = (lang) => JSON.parse(read(`src/i18n/locales/${lang}.json`));
const projects = JSON.parse(read("src/content/projects.json"));

describe("the Works restructure", () => {
	it("leads with the AI category, in the agreed order", () => {
		assert.deepEqual(
			projects.map((project) => project.id),
			["storico", "localllm-dataforge", "launch-skills", "csv2trello", "jump", "netty", "velo"],
		);
		assert.deepEqual(
			projects.map((project) => project.category),
			["ai", "ai", "ai", "ai", "macos", "macos", "terminal"],
		);
	});

	it("keeps the AI wording out of the terminal section it moved from", () => {
		assert.equal(locale("en").works.categories.ai, "AI Products");
		assert.equal(locale("es").works.categories.ai, "Productos de IA");
		assert.doesNotMatch(locale("en").works.categories.terminal, /AI/);
		assert.doesNotMatch(locale("es").works.categories.terminal, /IA/);
	});

	it("retires flowmodoro, web-tools and aterm without leaving a reference behind", () => {
		const retired = ["flowmodoro", "web-tools", "aterm"];

		assert.deepEqual(
			readdirSync(resolve(root, "src/content/works")).filter((dir) => retired.some((id) => dir.includes(id))),
			[],
		);

		const files = [];
		const walk = (dir) => {
			for (const entry of readdirSync(dir)) {
				const path = resolve(dir, entry);
				if (statSync(path).isDirectory()) walk(path);
				else if (/\.(astro|ts|json|css|txt|md|mjs)$/.test(entry)) files.push(path);
			}
		};
		for (const dir of ["src", "public"]) walk(resolve(root, dir));

		assert.deepEqual(
			files.filter((file) => retired.some((id) => read(file).toLowerCase().includes(id))),
			[],
		);
	});
});

describe("the CV lives on the site", () => {
	it("points the hero and footer buttons at the local page, in both languages", () => {
		for (const lang of ["en", "es"]) {
			assert.equal(locale(lang).home.cv_url, "/cv");
			assert.doesNotMatch(read(`src/i18n/locales/${lang}.json`), /drive\.google/);
		}

		assert.ok(existsSync(resolve(root, "src/pages/cv.astro")));
		assert.ok(existsSync(resolve(root, "src/pages/es/cv.astro")));
	});

	it("serves both PDFs from public/cv with their download names", () => {
		for (const name of ["Angel-Valdes-CV-EN.pdf", "Angel-Valdes-CV-ES.pdf"]) {
			assert.ok(existsSync(resolve(root, `public/cv/${name}`)), `missing public/cv/${name}`);
		}

		// The component derives the file name from the CV language id, so it never
		// spells out both names: assert the template and the download attribute.
		const preview = read("src/components/CvPreview.astro");
		assert.match(preview, /\/cv\/Angel-Valdes-CV-\$\{id\.toUpperCase\(\)\}\.pdf/);
		assert.match(preview, /download=\{`Angel-Valdes-CV-\$\{id\.toUpperCase\(\)\}\.pdf`\}/);
	});
});

describe("what search engines read", () => {
	it("declares the sitemap integration as a dev dependency and points robots.txt at it", () => {
		const { devDependencies } = JSON.parse(read("package.json"));

		assert.match(devDependencies["@astrojs/sitemap"], /^\^?3\./);
		assert.match(read("astro.config.mjs"), /@astrojs\/sitemap/);

		const robots = read("public/robots.txt");
		assert.match(robots, /^User-agent: \*$/m);
		assert.match(robots, /^Allow: \/$/m);
		assert.match(robots, /^Sitemap: https:\/\/www\.alvaldes\.dev\/sitemap-index\.xml$/m);
	});

	it("ships a 180x180 apple-touch-icon and links it", () => {
		const png = readFileSync(resolve(root, "public/apple-touch-icon.png"));

		assert.equal(png.subarray(1, 4).toString(), "PNG");
		assert.equal(png.readUInt32BE(16), 180);
		assert.equal(png.readUInt32BE(20), 180);
		assert.match(read("src/components/BaseHead.astro"), /rel="apple-touch-icon"[^>]*sizes="180x180"/);
	});

	it("lists only pages that exist in llms.txt", () => {
		const llms = read("public/llms.txt");

		assert.ok(llms.startsWith("# "));
		assert.doesNotMatch(llms, /<\/?(div|p|a|span|ul|li)\b/);

		const paths = [...new Set([...llms.matchAll(/https:\/\/www\.alvaldes\.dev(\/[^\s)".,]*)?/g)].map((m) => m[1] ?? "/"))];
		assert.ok(paths.length >= 10, `llms.txt lists ${paths.length} URLs`);

		const workIds = new Set(projects.map((project) => project.id));
		const sections = ["/", "/es/", "/works/", "/es/works/", "/blog/", "/es/blog/", "/cv/", "/es/cv/"];

		for (const path of paths) {
			const work = path.match(/^(?:\/es)?\/works\/([^/]+)\/$/)?.[1];
			if (work) {
				assert.ok(workIds.has(work), `${path} has no project`);
				continue;
			}
			const post = path.match(/^(?:\/es)?\/blog\/([^/]+)\/$/)?.[1];
			if (post) {
				assert.ok(existsSync(resolve(root, `src/content/blog/${post}/en.md`)), `${path} has no post`);
				continue;
			}
			assert.ok(sections.includes(path), `${path} is not a known page`);
		}
	});
});
