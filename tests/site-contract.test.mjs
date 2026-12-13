// Structural contract of the Applied AI repositioning (odd/tasks/applied-ai-repositioning.md).
//
// These assert the invariants a later content edit could break silently: the Works
// order, the projects that were retired, the resume path, and the static files search
// engines read. Deliberate copy changes live in src/i18n/locales and are not
// duplicated here, where a test could only ever agree with itself.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { buildLlmsTxt } from "../src/lib/llms.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(resolve(root, path), "utf8");
const locale = (lang) => JSON.parse(read(`src/i18n/locales/${lang}.json`));
// Sorted the way src/lib/projects.ts shows them: by "order", not by position in the file.
const projects = JSON.parse(read("src/content/projects.json")).toSorted((a, b) => a.order - b.order);

describe("the Works restructure", () => {
	it("leads with the AI category, in the agreed order", () => {
		assert.deepEqual(
			projects.map((project) => project.id),
			["storico", "localllm-dataforge", "launch-skills", "stare", "netty", "jump", "velo", "csv2trello"],
		);
		assert.deepEqual(
			projects.map((project) => project.category),
			["ai", "ai", "ai", "macos", "macos", "macos", "terminal", "terminal"],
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

		// The whole repository, not just src/ and public/: an accidental re-reference in
		// tests/ or a script is exactly the slip this guards. docs/, odd/ and README.md
		// are prose and legitimately name the retired projects as past work.
		const surfaces = ["src", "public", "scripts", "tests"];
		const self = fileURLToPath(import.meta.url);
		const files = [];
		const walk = (dir) => {
			for (const entry of readdirSync(dir)) {
				const path = resolve(dir, entry);
				if (statSync(path).isDirectory()) walk(path);
				else if (path !== self && /\.(astro|ts|mts|json|css|txt|md|mjs|yml|yaml)$/.test(entry)) files.push(path);
			}
		};
		for (const dir of surfaces) walk(resolve(root, dir));
		for (const file of ["package.json", "astro.config.mjs", "tsconfig.json"]) {
			if (existsSync(resolve(root, file))) files.push(resolve(root, file));
		}

		assert.deepEqual(
			files.filter((file) => retired.some((id) => read(file).toLowerCase().includes(id))),
			[],
		);
	});
});

describe("the resume lives on the site", () => {
	it("points the hero and footer buttons at the local page, in both languages", () => {
		for (const lang of ["en", "es"]) {
			assert.equal(locale(lang).home.resume_url, "/resume");
			assert.doesNotMatch(read(`src/i18n/locales/${lang}.json`), /drive\.google/);
		}

		assert.ok(existsSync(resolve(root, "src/pages/resume.astro")));
		assert.ok(existsSync(resolve(root, "src/pages/es/resume.astro")));
	});

	it("redirects the old /cv URLs, which are already shared, to the resume", () => {
		// Vercel matches a redirect source literally, so /cv/ (the form the site's own
		// links used) needs its own rule next to /cv, like the /en rules.
		const { redirects } = JSON.parse(read("vercel.json"));
		for (const [source, destination] of [
			["/cv", "/resume/"],
			["/cv/", "/resume/"],
			["/es/cv", "/es/resume/"],
			["/es/cv/", "/es/resume/"],
			// The old PDFs may be indexed or saved in past applications.
			["/cv/Angel-Valdes-CV-EN.pdf", "/resume/Angel-Valdes-Resume-EN.pdf"],
			["/cv/Angel-Valdes-CV-ES.pdf", "/resume/Angel-Valdes-Resume-ES.pdf"],
		]) {
			const rule = redirects.find((redirect) => redirect.source === source);
			assert.ok(rule, `no redirect for ${source}`);
			assert.equal(rule.destination, destination);
			assert.equal(rule.permanent, true, `${source} should redirect permanently`);
		}
		assert.ok(!existsSync(resolve(root, "src/pages/cv.astro")), "a /cv page would shadow the redirect");
	});

	it("serves both PDFs from public/resume with their download names", () => {
		for (const name of ["Angel-Valdes-Resume-EN.pdf", "Angel-Valdes-Resume-ES.pdf"]) {
			assert.ok(existsSync(resolve(root, `public/resume/${name}`)), `missing public/resume/${name}`);
		}

		// The component derives the file name from the resume language id, so it never
		// spells out both names: assert the template and the download attribute.
		const preview = read("src/components/ResumePreview.astro");
		assert.match(preview, /\/resume\/Angel-Valdes-Resume-\$\{id\.toUpperCase\(\)\}\.pdf/);
		assert.match(preview, /download=\{`Angel-Valdes-Resume-\$\{id\.toUpperCase\(\)\}\.pdf`\}/);
	});
});

it("ships the page-1 previews and the script that regenerates them", () => {
		for (const lang of ["EN", "ES"]) {
			const png = readFileSync(resolve(root, `public/resume/Angel-Valdes-Resume-${lang}-page1.png`));
			assert.equal(png.subarray(1, 4).toString(), "PNG");

			// "Optimised" here means a bounded render: a raw 110dpi letter page is
			// about 900x1165 already, so anything past 1.5 MB would be a full-res
			// render leaking through instead of a page-1 preview.
			const { size } = statSync(resolve(root, `public/resume/Angel-Valdes-Resume-${lang}-page1.png`));
			assert.ok(size < 1.5 * 1024 * 1024, `page-1 PNG for ${lang} is too large: ${size} bytes`);
		}

		const { scripts } = JSON.parse(read("package.json"));
		assert.match(scripts["resume-image"], /resume-page-image\.mjs/);
		assert.ok(existsSync(resolve(root, "scripts/resume-page-image.mjs")));
		assert.match(read("src/components/ResumePreview.astro"), /page1\.png/);
	});

	it("never cuts resume copy off with an ellipsis", () => {
		// "See the projects behind this resume" was clipped to "…this res…": truncated
		// text hides content, so every label on the page must show in full.
		const preview = read("src/components/ResumePreview.astro");
		const truncated = preview.split("\n").filter((line) => /\bclass=["{][^"}]*\btruncate\b/.test(line));
		assert.deepEqual(truncated, [], "the resume page must not truncate its labels");
	});

	it("carries the real PDF size from disk", () => {
		// S30: the size the page prints must come from statSync, not from copy.
		const preview = read("src/components/ResumePreview.astro");
		assert.match(preview, /statSync\(/);
		assert.doesNotMatch(preview, /\b8[0-9]\s?KB\b|\b0\.0?8\s?MB\b/i);

		for (const lang of ["EN", "ES"]) {
			assert.ok(statSync(resolve(root, `public/resume/Angel-Valdes-Resume-${lang}.pdf`)).size > 0);
		}
	});

	it("drives the unselected resume language pair through the hidden attribute", () => {
		// S27: the audit found Tailwind v4 `inline-flex` beating a `hidden` class,
		// so four actions showed at once. The unselected pair must be hidden by
		// the HTML hidden attribute, in the markup and in the toggle script.
		const preview = read("src/components/ResumePreview.astro");

		assert.match(preview, /hidden=\{/, "the unselected pair must carry the hidden attribute in the markup");
		assert.match(preview, /toggleAttribute\("hidden"/, "the script must toggle the same attribute");

		// No `hidden` may survive as a class value: outside the hidden={...}
		// attributes, any class holding the token would reintroduce the bug.
		const withoutAttribute = preview.replace(/hidden=\{[^}]*\}/g, "");
		const leaking = withoutAttribute
			.split("\n")
			// Only actual class attributes count; prose may name the bug.
			.filter((line) => /\bclass[:\w-]*=/.test(line) && /(^|["'`\s{])hidden([\s"'`}])/.test(line));
		assert.deepEqual(leaking, []);

		// And global.css must make the attribute beat any display utility.
		assert.match(read("src/styles/global.css"), /\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}/);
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

	it("derives llms.txt from the collections instead of a hand-written file", () => {
		// A file in public/ would shadow the endpoint route and could drift from
		// projects.json again, which is what R2-004 was about.
		assert.ok(!existsSync(resolve(root, "public/llms.txt")), "public/llms.txt would shadow the endpoint");
		assert.ok(existsSync(resolve(root, "src/pages/llms.txt.ts")));
	});

	it("lists the AI projects first and quotes each description verbatim", () => {
		const dictionary = {
			site: { title: "Angel L. Valdés · Applied AI Engineer", description: "Site description." },
			about: { banner: "Banner" },
			works: { description: "Works description.", aiCategoryLabel: "AI Products" },
			blog: { description: "Blog description." },
			resume: { description: "resume description." },
			contact: { cta: "Contact CTA", email: "person@example.com" },
		};
		const urls = {
			home: "https://e.dev/",
			homeEs: "https://e.dev/es/",
			works: "https://e.dev/works/",
			worksEs: "https://e.dev/es/works/",
			blog: "https://e.dev/blog/",
			blogEs: "https://e.dev/es/blog/",
			resume: "https://e.dev/resume/",
			resumeEs: "https://e.dev/es/resume/",
		};
		const projects = [
			{ id: "app", title: "App", shortDescription: "A macOS app.", category: "macos" },
			{ id: "llm", title: "LLM", shortDescription: "An LLM tool.", category: "ai" },
		];

		const text = buildLlmsTxt({
			dictionary,
			projects,
			posts: [{ slug: "post", title: "Post", description: "A post." }],
			urls,
		});

		assert.ok(text.startsWith("# "));
		assert.doesNotMatch(text, /<\/?(div|p|a|span|ul|li)\b/);
		assert.ok(
			text.indexOf("[LLM](https://e.dev/works/llm/)") < text.indexOf("[App](https://e.dev/works/app/)"),
			"the AI project is listed before the macOS one",
		);
		assert.match(text, /: An LLM tool\./);
		assert.match(text, /- \[Post\]\(https:\/\/e\.dev\/blog\/post\/\): A post\./);
		assert.match(text, /person@example\.com/);
	});
});
