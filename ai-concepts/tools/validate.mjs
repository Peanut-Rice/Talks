#!/usr/bin/env node
/**
 * Static delivery checks for the AI Concepts project.
 *
 *   node tools/validate.mjs
 *
 * This is intentionally dependency-free. It complements the XML parse and
 * the browser interaction checks; it does not replace visual review.
 */
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");
const svgDir = path.join(projectRoot, "svg");
const allowedPartCounts = [8, 4, 5, 3];
const problems = [];
const files = (await readdir(svgDir)).filter((name) => /^\d{2}-.+\.svg$/.test(name)).sort();

function check(condition, message) {
  if (!condition) problems.push(message);
}

check(files.length === 20, `Expected 20 SVG files, found ${files.length}`);

const manifest = JSON.parse(await readFile(path.join(svgDir, "manifest.json"), "utf8"));
check(manifest.count === 20, `manifest.count is ${manifest.count}, expected 20`);
check(manifest.concepts.length === 20, `manifest has ${manifest.concepts.length} concept rows`);
check(new Set(manifest.concepts.map((item) => item.no)).size === 20, "Concept numbers are not unique");
check(
  new Set(manifest.concepts.map((item) => item.file)).size === 20,
  "Concept files are not unique"
);
const fileSet = new Set(files);
for (const item of manifest.concepts) {
  const name = path.basename(item.file);
  check(fileSet.has(name), `manifest points to a missing file: ${item.file}`);
  check(name.startsWith(item.no + "-"), `manifest file does not match concept ${item.no}: ${item.file}`);
  check(item.file === "svg/" + name, `manifest path is not relative to svg/: ${item.file}`);
}

const partCounts = [0, 1, 2, 3].map(
  (index) => manifest.concepts.filter((item) => item.part === index).length
);
check(
  JSON.stringify(partCounts) === JSON.stringify(allowedPartCounts),
  `Part counts are ${partCounts.join("/")}, expected 8/4/5/3`
);

for (const name of files) {
  const text = await readFile(path.join(svgDir, name), "utf8");
  const label = `svg/${name}`;

  check(text.includes('viewBox="0 0 1600 900"'), `${label}: wrong viewBox`);
  check(text.includes('width="1600"') && text.includes('height="900"'), `${label}: wrong canvas dimensions`);
  check(text.includes('role="img"'), `${label}: missing role=img`);
  check(text.includes("aria-labelledby="), `${label}: missing aria-labelledby`);
  check(/<title\b[^>]*>/.test(text), `${label}: missing title`);
  check(text.includes("<desc"), `${label}: missing desc`);
  check(!/<image\b/i.test(text), `${label}: contains a bitmap image element`);
  check(!/<foreignObject\b/i.test(text), `${label}: contains foreignObject`);
  check(!/<script\b/i.test(text), `${label}: contains a script`);
  check(!/\b(?:href|xlink:href)=["']https?:/i.test(text), `${label}: contains an external href`);
  check(!/url\(["']?https?:/i.test(text), `${label}: contains an external CSS URL`);
  check(!/data:image/i.test(text), `${label}: contains a data bitmap`);
  check(text.includes('id="header"'), `${label}: missing Header group`);
  check(text.includes('id="core-principle"'), `${label}: missing ConceptCard group`);
  check(text.includes('id="summary"'), `${label}: missing Summary group`);
  check(text.includes("核心原理"), `${label}: missing core-principle title`);
  check(text.includes("工作机制"), `${label}: missing mechanism title`);
  check(text.includes("实际应用"), `${label}: missing application title`);
  check(text.includes("关键认知"), `${label}: missing key-insight title`);
  check(text.includes("一句话总结"), `${label}: missing one-line summary label`);
  check((text.match(/<marker\b/g) || []).length >= 7, `${label}: marker defs missing`);
  check((text.match(/<pattern\b/g) || []).length >= 1, `${label}: dot pattern missing`);
  check((text.match(/<text\b/g) || []).length >= 20, `${label}: too few editable text elements`);
  check((text.match(/<rect\b/g) || []).length >= 10, `${label}: too few editable rect elements`);
  check((text.match(/<path\b/g) || []).length >= 10, `${label}: too few editable path elements`);
  check((text.match(/marker-end=/g) || []).length >= 1, `${label}: no directed arrows`);
  check((text.match(/<tspan\b/g) || []).length >= 5, `${label}: multiline text is not tspan-based`);

  const ids = Array.from(text.matchAll(/\bid="([^"]+)"/g), (match) => match[1]);
  check(new Set(ids).size === ids.length, `${label}: duplicate SVG ids`);
}

const metadata = JSON.parse(JSON.stringify(manifest.concepts));
const dataJs = await readFile(path.join(projectRoot, "assets", "js", "concepts-data.js"), "utf8");
check(dataJs.includes("window.AI_CONCEPTS"), "assets/js/concepts-data.js: missing window.AI_CONCEPTS");
check(dataJs.includes('"count": 8') || dataJs.includes('"count":8'), "viewer data: first part count missing");
check(metadata.length === 20, "Metadata is incomplete");

const indexHtml = await readFile(path.join(projectRoot, "index.html"), "utf8");
check(indexHtml.includes("assets/css/viewer.css"), "index.html: missing viewer stylesheet");
check(indexHtml.includes("assets/js/concepts-data.js"), "index.html: missing generated concept data");
check(indexHtml.includes("assets/js/viewer.js"), "index.html: missing viewer script");
check(!/(?:src|href)=["']https?:/i.test(indexHtml), "index.html: external resource reference");
check(!/@import\s+url/i.test(indexHtml), "index.html: external CSS import");

const viewerCss = await readFile(path.join(projectRoot, "assets", "css", "viewer.css"), "utf8");
check(!/url\(["']?https?:/i.test(viewerCss), "viewer.css: external URL");
check(!/@import/i.test(viewerCss), "viewer.css: CSS import");

const viewerJs = await readFile(path.join(projectRoot, "assets", "js", "viewer.js"), "utf8");
check(!/\bfetch\s*\(/.test(viewerJs), "viewer.js: unexpected network fetch");
check(viewerJs.includes("showModal"), "viewer.js: native zoom dialog missing");
check(viewerJs.includes("ArrowLeft") && viewerJs.includes("ArrowRight"), "viewer.js: keyboard navigation missing");

if (problems.length) {
  console.error(`Validation failed (${problems.length}):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exitCode = 1;
} else {
  console.log("Validation passed.");
  console.log(`  SVG files: ${files.length}`);
  console.log(`  Themes: ${partCounts.join(" / ")} concepts`);
  console.log("  Canvas: 1600 × 900 for every file");
  console.log("  SVG-only content: no bitmap, foreignObject, script or external URL");
  console.log("  All six regions present in every graph");
}
