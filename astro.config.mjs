// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeFigure from './src/lib/rehype-figure.mjs';

// Pre-redesign URLs that may still be linked or indexed.
const redirects = {
	'/projects/software/': '/tools/',
	'/projects/bgcviz/': '/tools/#bgcviz',
	'/projects/rrnadif/': '/tools/#rrnadif',
	'/projects/featured/': '/projects/',
	'/projects/archive/': '/projects/',
	'/projects/masters-thesis/': '/projects/',
	'/projects/undergraduate-research/': '/projects/',
};

// https://astro.build/config
export default defineConfig({
	site: 'https://pavlohrab.com',
	base: '/',
	redirects,
	// Redirect stubs (the keys above) and the 404 page stay out of the sitemap.
	integrations: [
		sitemap({
			filter: (page) => !/\/404\/?$/.test(page) && !Object.keys(redirects).some((r) => page.endsWith(r)),
		}),
	],
	markdown: {
		rehypePlugins: [rehypeFigure],
	},
});
