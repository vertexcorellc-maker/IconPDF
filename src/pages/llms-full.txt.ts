import type { APIRoute } from 'astro';
import { intro, keyFacts, androidApp, toolIndex, pages, ready, toolDetail, text } from '../lib/llms';

export const prerender = true;

export const GET: APIRoute = () =>
  text([
    ...intro,
    ...keyFacts,
    ...androidApp,
    ...toolIndex,
    ...pages,
    '---',
    '',
    ...ready.flatMap((t) => [...toolDetail(t.slug), '---', '']),
  ]);
