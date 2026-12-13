import type { APIRoute } from 'astro';
import { SITE, intro, keyFacts, androidApp, toolIndex, pages, text } from '../lib/llms';

export const prerender = true;

export const GET: APIRoute = () =>
  text([
    ...intro,
    ...keyFacts,
    ...androidApp,
    ...toolIndex,
    ...pages,
    '## More',
    `- Full details of every tool (steps, limits, FAQs) in one file: ${SITE}/llms-full.txt`,
    `- Sitemap: ${SITE}/sitemap-index.xml`,
    '',
  ]);
