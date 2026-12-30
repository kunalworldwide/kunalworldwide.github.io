import { getCollection } from 'astro:content';
import feed from '../data/medium-posts.json';

interface Article {
  title: string;
  url: string;
  description: string;
  date: Date;
  categories: string[];
  alternate?: string;
  alternateTitle?: string;
}

const key = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
// Known cross-posts with different headlines.
const aliases: Record<string, string> = {
  'azure container apps your complete 2025 guide to serverless container deployment':
    'azure-containerapps-handson',
  'seamless integration and deployment of azure data factory by using azure devops':
    'seamless-data-factory-deployment',
};

export async function blogArticles() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const articles: Article[] = posts.map(({ id, data }) => ({
    title: data.title,
    url: '/posts/' + id + '/',
    date: data.date,
    description: data.description,
    categories: data.categories,
  }));
  const categories = [...new Set(articles.flatMap((p) => p.categories))];
  for (const post of feed.posts) {
    const id = aliases[key(post.title)];
    const match = articles.find(
      (a) =>
        a.url === post.url ||
        key(a.title) === key(post.title) ||
        (id && a.url === '/posts/' + id + '/'),
    );
    if (match) {
      if (match.url !== post.url) {
        match.alternate = post.url;
        match.alternateTitle = post.title;
      }
      continue;
    }
    const words = ' ' + key(post.title + ' ' + post.excerpt) + ' ';
    articles.push({
      title: post.title,
      url: post.url,
      date: new Date(post.date),
      description: post.excerpt,
      categories: categories.filter((c) => words.includes(' ' + key(c) + ' ')),
    });
  }
  return articles.sort((a, b) => b.date.getTime() - a.date.getTime());
}
