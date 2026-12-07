// Checks the built site (dist/) against the two-ink redesign.
// Run after `npm run build`: `npm run check`. Exits 1 if any assertion fails.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const failures = [];
const check = (ok, msg) => {
	if (!ok) failures.push(msg);
};

function walk(dir, ext, out = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, ext, out);
		else if (p.endsWith(ext)) out.push(p);
	}
	return out;
}

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const page = (route) => read(join(DIST, route, 'index.html'));
const html = walk(DIST, '.html').filter((p) => !p.includes('pagefind'));
const css = walk(DIST, '.css').map((p) => readFileSync(p, 'utf8')).join('\n');
// Astro inlines small stylesheets into <style> tags, so search those too.
const allCss = css + '\n' + html.map((p) => readFileSync(p, 'utf8')).join('\n');

// --- Task 1: foundation -------------------------------------------------
check(!html.some((p) => read(p).includes('fonts.googleapis.com')), 'Google Fonts still requested');
check(existsSync(join(DIST, 'fonts')) && readdirSync(join(DIST, 'fonts')).some((f) => f.includes('atkinson') && f.endsWith('.woff2')), 'self-hosted Atkinson Hyperlegible missing in dist/fonts');
check(!page('').includes('<canvas'), 'homepage still renders a canvas background');
check(/--blue:\s*#1f4fa3/i.test(allCss), 'light token --blue:#1f4fa3 missing');
check(/\.theme-dark[^{]*\{[^}]*--blue:\s*#6f9df2/i.test(allCss), '.theme-dark --blue:#6f9df2 missing');
check(existsSync(join(DIST, 'pagefind')), 'pagefind index missing');
check(!/Fira Code/.test(allCss), 'Fira Code still referenced in CSS');

if (failures.length) {
	console.error(`check-redesign: ${failures.length} failed\n - ` + failures.join('\n - '));
	process.exit(1);
}
console.log('check-redesign: all assertions passed');
