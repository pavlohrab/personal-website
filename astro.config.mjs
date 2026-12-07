// @ts-check
import { defineConfig } from 'astro/config';
import rehypeFigure from './src/lib/rehype-figure.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://pavlohrab.com',
	base: '/',
	// Pre-redesign URLs that may still be linked or indexed.
	redirects: {
		'/projects/software/': '/tools/',
		'/projects/bgcviz/': '/tools/#bgcviz',
		'/projects/rrnadif/': '/tools/#rrnadif',
		'/projects/featured/': '/projects/',
		'/projects/archive/': '/projects/',
	},
	markdown: {
		rehypePlugins: [rehypeFigure],
	},
});
