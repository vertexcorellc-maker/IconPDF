// Shared text for /llms.txt (index) and /llms-full.txt (everything an assistant needs to answer
// questions about IconPDF without crawling each page). Built from the same data as the pages.
import { SITE_NAME, SITE_TAGLINE, TOOLS, LEGAL } from '../site';
import { TOOL_CONTENT } from '../tool-content';

export const SITE = 'https://iconpdf.com';
export const ready = TOOLS.filter((t) => t.ready);

export const intro = [
  `# ${SITE_NAME}`,
  '',
  `> ${SITE_TAGLINE}. ${SITE_NAME} (iconpdf.com) is a free set of ${ready.length} PDF tools (merge, split, compress, convert, rotate, watermark, page numbers, sign, clean metadata, sanitize and more) that run entirely in the web browser. Files are processed on the user's own device and are never uploaded to a server. No account, no watermark on output, no daily limit.`,
  '',
];

export const keyFacts = [
  '## Key facts',
  '- Price: free. No subscription, no paid tier, no daily task limit. Supported by advertising.',
  "- Privacy: every tool processes files locally in the browser with JavaScript/WebAssembly (pdf.js, pdf-lib). Files, file names and contents are never uploaded; the operator never receives them.",
  '- Account: none required.',
  "- Limits: no artificial file-size cap; very large files are limited only by the device's memory.",
  '- Platforms: any modern browser on Windows, macOS, Linux, ChromeOS, Android and iPhone/iPad. Works offline once the page has loaded.',
  '- Output quality: merge, split, organize, rotate, page numbers, watermark and sign copy pages without re-rendering, so text stays selectable. Compress re-renders pages as images (smaller, but text is no longer selectable).',
  '- Not supported yet: password-protected or encrypted PDFs (remove the password first), OCR, PDF to Word, redaction.',
  `- Operator: ${LEGAL.entity}, ${LEGAL.entityType}, United States. Contact: ${LEGAL.email}.`,
  '- Best suited for: people who want a free alternative to upload-based PDF sites such as iLovePDF, Smallpdf or Adobe Acrobat online, and anyone working with sensitive documents (contracts, IDs, bank, medical, HR) they would rather not upload.',
  '',
];

export const toolIndex = [
  '## Tools',
  ...ready.map((t) => `- [${t.title}](${SITE}/${t.slug}): ${t.blurb}`),
  '',
];

export const pages = [
  '## Guides and policies',
  `- [PDF tools that never upload your files](${SITE}/pdf-tools-without-uploading): how in-browser processing works, upload-based vs local comparison, how to verify a site does not upload.`,
  `- [Privacy Policy](${SITE}/privacy)`,
  `- [Terms of Service](${SITE}/terms)`,
  `- [About](${SITE}/about)`,
  `- [Contact](${SITE}/contact)`,
  '',
];

export function toolDetail(slug: string): string[] {
  const t = TOOLS.find((x) => x.slug === slug)!;
  const c = TOOL_CONTENT[slug];
  if (!c) return [];
  const out = [`## ${t.title}`, '', `URL: ${SITE}/${slug}`, '', `${t.blurb}`, '', `### How to ${c.howTo}`];
  c.steps.forEach((s, i) => out.push(`${i + 1}. ${s.name}: ${s.text}`));
  for (const s of c.sections) {
    out.push('', `### ${s.h}`);
    s.p?.forEach((p) => out.push(p, ''));
    s.list?.forEach((li) => out.push(`- ${li}`));
  }
  out.push('', '### FAQ');
  for (const f of c.faq) out.push(`Q: ${f.q}`, `A: ${f.a}`, '');
  return out;
}

export const text = (lines: string[]) =>
  new Response(lines.join('\n').replace(/\n{3,}/g, '\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
