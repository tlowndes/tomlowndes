import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import type { SitemapItem } from "@astrojs/sitemap";
import { gitContentModified } from "./dates";

const ROOT = process.cwd();

// Homepage and contact have no frontmatter date. These are the last content-commit
// days from a full clone, used only when git history is shallow or missing.
const STATIC_GIT_FALLBACK: Record<string, string> = {
  "/": "2026-12-12",
  "/contact/": "2026-12-10",
};

type Frontmatter = {
  slug?: string;
  draft?: boolean;
  date?: Date;
  updated?: Date;
  updatedDate?: Date;
};

let lastmodByPath: Map<string, string> | undefined;

function parseDate(value: string | undefined): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? undefined : date;
}

function parseFrontmatter(raw: string): Frontmatter {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const fields: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z][\w]*)\s*:\s*(.*)$/);
    if (!field) continue;
    fields[field[1]] = field[2].trim().replace(/^["']|["']$/g, "");
  }
  return {
    slug: fields.slug,
    draft: fields.draft === "true",
    date: parseDate(fields.date),
    updated: parseDate(fields.updated),
    updatedDate: parseDate(fields.updatedDate),
  };
}

function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function laterDate(...dates: Array<Date | undefined>): Date | undefined {
  const valid = dates.filter((date): date is Date => Boolean(date && !Number.isNaN(date.valueOf())));
  if (valid.length === 0) return undefined;
  return valid.reduce((latest, date) => (date.getTime() > latest.getTime() ? date : latest));
}

function walkFiles(dir: string, predicate: (filePath: string) => boolean): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(fullPath, predicate));
    else if (predicate(fullPath)) files.push(fullPath);
  }
  return files;
}

function relativeFromRoot(filePath: string): string {
  return path.relative(ROOT, filePath).split(path.sep).join("/");
}

// Frontmatter wins when present. Git is used only when the clone has real history.
// Never falls back to the build clock.
function lastmodForContent(filePath: string, data: Frontmatter, published?: Date): Date | undefined {
  const explicit = data.updatedDate ?? data.updated;
  if (explicit) {
    return published && explicit.getTime() < published.getTime() ? published : explicit;
  }
  const gitDate = gitContentModified(relativeFromRoot(filePath));
  if (published) return laterDate(published, gitDate) ?? published;
  return gitDate ?? data.date;
}

function pageUpdatedDate(filePath: string): Date | undefined {
  const raw = readFileSync(filePath, "utf8");
  const match = raw.match(/const updated = new Date\("([^"]+)"\)/);
  return parseDate(match?.[1]);
}

function setLastmod(map: Map<string, string>, pathname: string, date: Date | undefined) {
  if (!date) return;
  map.set(pathname, isoDay(date));
}

function newest(dates: Array<Date | undefined>): Date | undefined {
  return laterDate(...dates);
}

function buildLastmodMap(): Map<string, string> {
  const map = new Map<string, string>();
  const blogDates: Date[] = [];
  const projectDates: Date[] = [];
  const usesDates: Date[] = [];

  const blogRoot = path.join(ROOT, "src/content/blog");
  for (const filePath of walkFiles(blogRoot, (file) => /\.(md|mdx)$/.test(file))) {
    const data = parseFrontmatter(readFileSync(filePath, "utf8"));
    if (data.draft || !data.date) continue;
    const id = data.slug || path.basename(path.dirname(filePath));
    const modified = lastmodForContent(filePath, data, data.date);
    setLastmod(map, `/blog/${id}/`, modified);
    if (modified) blogDates.push(modified);
  }

  const projectsRoot = path.join(ROOT, "src/content/projects");
  for (const filePath of walkFiles(projectsRoot, (file) => /\.(md|mdx)$/.test(file))) {
    const data = parseFrontmatter(readFileSync(filePath, "utf8"));
    if (data.draft || !data.date) continue;
    const id = path.basename(path.dirname(filePath));
    const modified = lastmodForContent(filePath, data, data.date);
    setLastmod(map, `/projects/${id}/`, modified);
    if (modified) projectDates.push(modified);
  }

  const usesRoot = path.join(ROOT, "src/content/uses");
  for (const filePath of walkFiles(usesRoot, (file) => /\.(md|mdx)$/.test(file))) {
    const data = parseFrontmatter(readFileSync(filePath, "utf8"));
    if (data.draft) continue;
    const id = path.basename(filePath).replace(/\.(md|mdx)$/, "");
    const modified = lastmodForContent(filePath, data);
    setLastmod(map, `/uses/${id}/`, modified);
    if (modified) usesDates.push(modified);
  }

  const staticPages: Array<{ route: string; file: string }> = [
    { route: "/", file: "src/pages/index.astro" },
    { route: "/blog/", file: "src/pages/blog/index.astro" },
    { route: "/projects/", file: "src/pages/projects/index.astro" },
    { route: "/uses/", file: "src/pages/uses/index.astro" },
    { route: "/cv/", file: "src/pages/cv/index.astro" },
    { route: "/now/", file: "src/pages/now/index.astro" },
    { route: "/privacy/", file: "src/pages/privacy.astro" },
    { route: "/contact/", file: "src/pages/contact/index.astro" },
  ];

  for (const page of staticPages) {
    const filePath = path.join(ROOT, page.file);
    if (!statSync(filePath, { throwIfNoEntry: false })) continue;
    const explicit = pageUpdatedDate(filePath);
    const gitDate = gitContentModified(page.file);
    // Pages that declare `const updated` own that date. Git is only a fallback.
    let modified = explicit ?? gitDate ?? parseDate(STATIC_GIT_FALLBACK[page.route]);
    if (page.route === "/blog/") modified = laterDate(modified, newest(blogDates));
    if (page.route === "/projects/") modified = laterDate(modified, newest(projectDates));
    if (page.route === "/uses/") modified = laterDate(modified, newest(usesDates));
    setLastmod(map, page.route, modified);
  }

  return map;
}

function pathnameFromSitemapUrl(url: string): string {
  const pathname = new URL(url).pathname;
  if (pathname !== "/" && !pathname.endsWith("/")) return `${pathname}/`;
  return pathname;
}

export function serializeSitemapItem(item: SitemapItem): SitemapItem {
  lastmodByPath ??= buildLastmodMap();
  const lastmod = lastmodByPath.get(pathnameFromSitemapUrl(item.url));
  if (lastmod) item.lastmod = lastmod;
  return item;
}
