import rss from '@astrojs/rss';
import { blogArticles } from '../lib/blog';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await blogArticles();
  if (!context.site) throw new Error('A `site` URL is required to generate the RSS feed.');
  return rss({
    title: 'Kunal Das — Blog',
    description: 'Kubernetes, platform engineering, FinOps and AI infrastructure from Kunal Das.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.title,
      description: post.description,
      pubDate: post.date,
      link: post.url,
      categories: post.categories,
    })),
    customData: '<language>en-GB</language>',
  });
}
