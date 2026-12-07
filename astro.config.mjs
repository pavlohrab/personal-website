// @ts-check
import { defineConfig } from 'astro/config';
import rehypeFigure from './src/lib/rehype-figure.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://pavlohrab.com',
	base: '/',
	markdown: {
		rehypePlugins: [rehypeFigure],
	},
});
