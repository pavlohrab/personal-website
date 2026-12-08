import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, plain } from '../lib/seo';

/**
 * /llms.txt: a short map of the site for AI search tools (ChatGPT, Claude,
 * Perplexity), in the format of llmstxt.org. Google does not use it.
 */
export const GET: APIRoute = async () => {
	const line = (title: string, url: string, text?: string) => `- [${plain(title)}](${url})${text ? `: ${plain(text)}` : ''}`;

	const research = (await getCollection('projects'))
		.filter((p) => p.data.category === 'research')
		.sort((a, b) => a.data.order - b.data.order)
		.map((p) => line(p.data.title, `${SITE}/projects/${p.id}/`, p.data.seoDescription ?? p.data.description));

	const tools = (await getCollection('tools'))
		.filter((t) => !t.data.draft && t.data.featured)
		.sort((a, b) => a.data.order - b.data.order)
		.map((t) => line(t.data.title, t.data.links[0]?.href ?? `${SITE}/tools/#${t.id}`, t.data.description));

	const papers = (await getCollection('publications'))
		.filter((p) => !p.data.draft)
		.sort((a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf())
		.map((p) => line(`${p.data.title} (${p.data.venue}, ${p.data.year})`, p.data.doi ? `https://doi.org/${p.data.doi}` : (p.data.url ?? `${SITE}/publications/`)));

	const body = `# Pavlo Hrab

> Microbiome scientist (PhD, Wageningen University & Research). I work on marine host-associated microbiomes, mostly Acidobacteriota in sponges, and the natural products they make, combining genome mining with cultivation. I build pipelines and open-source tools in Nextflow, Python and R.

## Main pages

- [Projects](${SITE}/projects/): research projects, each with the question, the approach and the result
- [Tools](${SITE}/tools/): open-source tools and pipelines for microbial genomics
- [Publications](${SITE}/publications/): peer-reviewed papers
- [Talks and teaching](${SITE}/outreach/): talks, posters and workshops since 2018
- [CV](${SITE}/cv/): full CV, also as a PDF at ${SITE}/pavlo-hrab-cv.pdf
- [Contact](${SITE}/contact/)

## Research

${research.join('\n')}

## Tools

${tools.join('\n')}

## Publications

${papers.join('\n')}
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
