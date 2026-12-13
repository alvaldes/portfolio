// Renders page 1 of each resume PDF into the PNG the mobile resume preview links to.
//
// Usage: npm run resume-image
// Needs pdftoppm (poppler, expected at /opt/homebrew/bin), honouring
// PDFTOPPM if the binary lives somewhere else.
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const pdftoppm = process.env.PDFTOPPM ?? "/opt/homebrew/bin/pdftoppm";

if (!existsSync(pdftoppm)) {
	console.error(`pdftoppm not found at ${pdftoppm} (set PDFTOPPM to its location)`);
	process.exit(1);
}

// Letter is 8.5in wide, so 110 dpi yields about 935px: the preview size the
// resume page declares on its <img>, without a full-resolution render.
for (const lang of ["EN", "ES"]) {
	const pdf = resolve(root, `public/resume/Angel-Valdes-Resume-${lang}.pdf`);
	const out = resolve(root, `public/resume/Angel-Valdes-Resume-${lang}-page1`);
	execFileSync(
		pdftoppm,
		["-png", "-f", "1", "-l", "1", "-singlefile", "-r", "110", pdf, out],
		{ stdio: "inherit" },
	);
	console.log(`page-1 image for ${lang} written to ${out}.png (${statSync(`${out}.png`).size} bytes)`);
}
