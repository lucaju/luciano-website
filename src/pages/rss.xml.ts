import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async (context) => {
	const posts = (await getCollection('blogCollection'))
		.filter((post) => post.data.status === 'published')
		.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());

	return rss({
		title: 'Luciano Frizzera, PhD',
		description:
			'Writing on critical AI, platform studies, digital humanities, and research software.',
		site: context.site ?? 'https://lucianofrizzera.com',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishedAt,
			link: `/blog/${post.id}`,
		})),
	});
};
