import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  if (!context.site) throw new Error('A `site` URL is required to generate the RSS feed.');
  return rss({
    title: 'Kunal Das — Writing',
    description: 'Kubernetes, platform engineering, FinOps and AI infrastructure from Kunal Das.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/posts/${post.id}/`,
      categories: post.data.categories,
    })),
    customData: '<language>en-GB</language>',
  });
}
