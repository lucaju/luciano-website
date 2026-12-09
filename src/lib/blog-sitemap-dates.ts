import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export type BlogSitemapEntry = {
	slug: string;
	publishedAt: Date;
};

const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---/;
const PUBLISHED_AT_RE = /^publishedAt:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})['"]?\s*$/m;
const STATUS_RE = /^status:\s*['"]?(\w+)['"]?\s*$/m;

function collectPostFiles(dir: string): string[] {
	const entries = readdirSync(dir);
	const files: string[] = [];

	for (const entry of entries) {
		const fullPath = join(dir, entry);
		const stats = statSync(fullPath);
		if (stats.isDirectory()) {
			files.push(...collectPostFiles(fullPath));
			continue;
		}
		if (entry === 'index.md' || entry === 'index.mdx') {
			files.push(fullPath);
		}
	}

	return files;
}

function slugFromPath(filePath: string, blogRoot: string): string {
	const relative = filePath.slice(blogRoot.length).replace(/^[/\\]/, '');
	return relative.replace(/[/\\]index\.mdx?$/, '').replace(/\\/g, '/');
}

/**
 * Reads published blog post dates from frontmatter for sitemap serialization.
 * Runs at config/build time outside the content collection pipeline.
 */
export function getPublishedBlogSitemapEntries(blogRoot = 'src/content/blog'): BlogSitemapEntry[] {
	const files = collectPostFiles(blogRoot);
	const entries: BlogSitemapEntry[] = [];

	for (const filePath of files) {
		const raw = readFileSync(filePath, 'utf8');
		const frontmatterMatch = FRONTMATTER_RE.exec(raw);
		if (!frontmatterMatch?.[1]) continue;

		const frontmatter = frontmatterMatch[1];
		const status = STATUS_RE.exec(frontmatter)?.[1] ?? 'draft';
		if (status !== 'published') continue;

		const publishedAtRaw = PUBLISHED_AT_RE.exec(frontmatter)?.[1];
		if (!publishedAtRaw) continue;

		entries.push({
			slug: slugFromPath(filePath, blogRoot),
			publishedAt: new Date(`${publishedAtRaw}T00:00:00.000Z`),
		});
	}

	return entries.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
}
