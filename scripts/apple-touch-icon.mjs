// Renders the 180x180 apple-touch-icon into public/apple-touch-icon.png from
// public/favicon.svg.
//
// Usage: bun run icon
//
// iOS rounds the icon and shows it over a light background, so the mark gets
// the site's light palette (global.css: background #f0e7bd, foreground #202023)
// instead of the favicon's transparent background, and it keeps its aspect ratio
// inside a square canvas.
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const root = fileURLToPath(new URL("..", import.meta.url));
const SIZE = 180;
// Side padding around the mark, as a fraction of the canvas.
const PADDING = 0.07;

// The favicon colors the mark dark and relies on prefers-color-scheme for dark
// mode; an app icon must not change with the system theme, so force the light
// palette's foreground on the light background.
const favicon = await readFile(new URL("../public/favicon.svg", import.meta.url), "utf8");
// The recolor below only reaches `path` elements. Fail here instead of shipping an
// icon whose mark kept the favicon's own color because it is a circle or a rect.
const unsupportedShapes = favicon.match(/<(circle|ellipse|rect|line|polyline|polygon|text|use)\b/gi);
if (unsupportedShapes) {
	throw new Error(
		`public/favicon.svg draws with ${[...new Set(unsupportedShapes.map((shape) => shape.slice(1).toLowerCase()))].join(", ")}. ` +
			"apple-touch-icon.mjs only recolors <path> elements: extend the recolor or add the shape to this check.",
	);
}
const svg = favicon.replace("</svg>", '<style>path { fill: #202023 !important; }</style></svg>');

const pad = Math.round(SIZE * PADDING);
const inner = SIZE - 2 * pad;

await sharp(Buffer.from(svg), { density: 1024 })
	.resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
	.extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 240, g: 231, b: 189, alpha: 1 } })
	// Flatten onto the same background so the padding area is opaque cream, not
	// a transparency that each device composites differently.
	.flatten({ background: { r: 240, g: 231, b: 189, alpha: 1 } })
	.png()
	.toFile(resolve(root, "public/apple-touch-icon.png"))
	.then(() => process.stdout.write(`public/apple-touch-icon.png (${SIZE}x${SIZE}) written.\n`));
