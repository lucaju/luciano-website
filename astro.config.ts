import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField } from 'astro/config';
import { getPublishedBlogSitemapEntries } from './src/lib/blog-sitemap-dates';
import { keepDuplicateImageOriginals } from './src/lib/keep-duplicate-image-originals';
import { satteriModifiedTime } from './src/lib/satteri-modified-time';

const blogEntries = getPublishedBlogSitemapEntries();
const blogDatesByPath = new Map(
	blogEntries.map((entry) => [`/blog/${entry.slug}`, entry.publishedAt] as const),
);
const newestBlogDate = blogEntries[0]?.publishedAt;

// https://astro.build/config
export default defineConfig({
	env: {
		schema: {
			PUBLIC_GA_MEASUREMENT_ID: envField.string({ context: 'client', access: 'public' }),
		},
	},
	integrations: [
		mdx(),
		sitemap({
			serialize(item) {
				const pathname = new URL(item.url).pathname.replace(/\/$/, '') || '/';

				if (pathname === '/') {
					return { ...item, priority: 1, lastmod: undefined, changefreq: undefined };
				}

				if (pathname === '/blog') {
					return {
						...item,
						priority: 0.8,
						lastmod: newestBlogDate,
						changefreq: undefined,
					};
				}

				if (pathname === '/projects' || pathname === '/cv') {
					return { ...item, priority: 0.8, lastmod: undefined, changefreq: undefined };
				}

				const blogPostDate = blogDatesByPath.get(pathname);
				if (blogPostDate) {
					return {
						...item,
						priority: 0.7,
						lastmod: blogPostDate,
						changefreq: undefined,
					};
				}

				if (/^\/blog\/\d+$/.test(pathname)) {
					return { ...item, priority: 0.3, lastmod: undefined, changefreq: undefined };
				}

				return { ...item, lastmod: undefined, changefreq: undefined };
			},
		}),
		react(),
		partytown({ config: { forward: ['dataLayer.push'] } }),
	],
	markdown: {
		processor: satteri({
			mdastPlugins: [satteriModifiedTime()],
			features: {
				directive: true,
				math: true,
				headingAttributes: true,
			},
		}),
		syntaxHighlight: 'shiki',
		shikiConfig: { theme: 'vitesse-dark', wrap: true },
	},
	site: 'https://lucianofrizzera.com',
	vite: {
		// Reduce dev-server noise from Vite/Vite-plugin warnings.
		// logLevel: 'error',
		plugins: [tailwindcss(), keepDuplicateImageOriginals()],
	},
});
