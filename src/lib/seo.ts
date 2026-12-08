/**
 * Structured data (schema.org JSON-LD) for search engines. MainHead wraps
 * whatever a page passes into one @graph. Nothing here renders on the page.
 */
import { socialLinks } from '../socialLinks';

export const SITE = 'https://pavlohrab.com';

// Content may carry markup such as <i class='taxon'>; structured data takes plain text.
export const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

const wur = { '@type': 'CollegeOrUniversity', name: 'Wageningen University & Research', url: 'https://www.wur.nl' };

/** Other nodes point at the person by this id instead of repeating it. */
export const personRef = { '@id': `${SITE}/#person` };

export const person = {
	'@type': 'Person',
	'@id': personRef['@id'],
	name: 'Pavlo Hrab',
	url: `${SITE}/`,
	image: `${SITE}/portrait.webp`,
	jobTitle: 'Microbiome scientist',
	honorificSuffix: 'PhD',
	affiliation: wur,
	alumniOf: wur,
	knowsAbout: [
		'Microbiome',
		'Marine microbiology',
		'Sponge microbiome',
		'Acidobacteriota',
		'Genome mining',
		'Biosynthetic gene clusters',
		'Natural products',
		'Metagenomics',
		'Metatranscriptomics',
		'Bacterial cultivation',
		'Bioinformatics',
		'Nextflow',
	],
	sameAs: socialLinks.map((l) => l.href),
};

export const website = {
	'@type': 'WebSite',
	'@id': `${SITE}/#website`,
	name: 'Pavlo Hrab',
	url: `${SITE}/`,
	inLanguage: 'en',
	publisher: personRef,
};

/**
 * "<strong>Hrab, P.</strong>, Zdouc, M. M., & Sipkema, D." to
 * ["P. Hrab", "M. M. Zdouc", "D. Sipkema"].
 */
export function parseAuthors(authors: string): string[] {
	const text = plain(authors).replace(/[&…]/g, ',');
	return [...text.matchAll(/([^,]+?),\s*((?:[A-Z][a-z]?\.\s*-?\s*)+)/g)].map((m) => `${m[2].trim()} ${m[1].trim()}`);
}
