import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { escapeXml, SITE } from '../site.config';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() ?? 'https://hancl777.github.io').replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const baseUrl = `${origin}${base}`;
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const items = posts
    .map((post) => {
      const link = `${baseUrl}/posts/${post.id}`;
      return [
        '    <item>',
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid>${escapeXml(link)}</guid>`,
        `      <pubDate>${post.data.date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.data.summary)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${escapeXml(SITE.fullTitle)}</title>`,
    `    <link>${escapeXml(`${baseUrl}/`)}</link>`,
    `    <description>${escapeXml(SITE.description)}</description>`,
    '    <language>zh-CN</language>',
    items,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
