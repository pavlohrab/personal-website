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
// Projects that carry a scheme, read from frontmatter: a scheme Pavlo holds
// back is removed there, and the expectations follow.
const projectDir = 'src/content/projects';
const schemed = readdirSync(projectDir)
	.filter((f) => f.endsWith('.md'))
	.map((f) => ({ slug: f.replace(/\.md$/, ''), fm: readFileSync(join(projectDir, f), 'utf8').split('---')[1] || '' }))
	.filter((p) => /^scheme:\s*\S+/m.test(p.fm));
const featuredSchemed = schemed.filter((p) => /^featured:\s*true/m.test(p.fm) && /^category:\s*research/m.test(p.fm)).length;

// WCAG contrast of two hex colors.
const lum = (hex) => {
	const c = hex.replace('#', '').match(/../g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
	return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a, b) => {
	const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
	return (x + 0.05) / (y + 0.05);
};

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

// --- Task 2: nav and footer --------------------------------------------
{
	const home = page('');
	const nav = home.slice(home.indexOf('<nav'), home.indexOf('</nav>'));
	for (const r of ['/projects/', '/tools/', '/publications/', '/outreach/', '/news/', '/beyond/', '/contact/', '/cv/'])
		check(nav.includes(`href="${r}"`), `nav link to ${r} missing`);
	check(/data-search-open/.test(nav), 'nav search button (data-search-open) missing');
	check(/\.icon-btn\[hidden\]\s*\{\s*display:\s*none/.test(allCss), 'hidden icon buttons still display (menu button visible on desktop)');
	check(home.includes('Set in Atkinson Hyperlegible'), 'footer colophon missing');
	check(!/>\s*Home\s*</.test(nav), 'nav still has a Home link');
}

// --- Task 3: schemes, status marks, cards ------------------------------
{
	const pr = page('projects');
	const n = (pr.match(/<svg class="scheme"/g) || []).length;
	check(n === schemed.length, `/projects/ should show ${schemed.length} schemes, found ${n}`);
	check(/class="status pub[^"]*"[^>]*>.*Published in Microbial Genomics, 2026/s.test(pr), 'published status mark for Acidobacteriota missing');
	check(/class="status prep/.test(pr) && /class="status on/.test(pr), 'preparation/ongoing status marks missing on /projects/');
	
}

// --- Task 4: homepage ---------------------------------------------------
{
	const home = page('');
	check(/<h1[^>]*class="name"[^>]*>[\s\S]*Pavlo[\s\S]*Hrab[\s\S]*<\/h1>/.test(home), 'homepage h1 name missing');
	for (const l of ['a', 'b', 'c'].slice(0, Math.min(3, featuredSchemed))) check(home.includes(`Fig. 1${l}.`), `homepage legend Fig. 1${l}. missing`);
	check((home.match(/<svg class="scheme"/g) || []).length === Math.min(3, featuredSchemed), 'homepage scheme count does not match featured research schemes');
	check(home.includes('portrait.webp') && existsSync(join(DIST, 'portrait.webp')), 'portrait.webp missing');
	for (const h of ['Tools', 'Side projects', 'Publications', 'News']) check(new RegExp(`<h2[^>]*>${h}</h2>`).test(home), `homepage section ${h} missing`);
	check(!home.includes('pavlo-hero.jpg'), 'old hero photo still used');
}

// --- Task 5: projects index and detail ----------------------------------
{
	const pr = page('projects');
	check(/<h2[^>]*>Research<\/h2>/.test(pr) && /<h2[^>]*>Side projects<\/h2>/.test(pr), '/projects/ needs Research and Side projects sections');
	for (const { slug } of schemed) {
		const d = page(`projects/${slug}`);
		check(/<figure[^>]*>[\s\S]*role="img"[\s\S]*Figure 1\.[\s\S]*<\/figure>/.test(d), `/projects/${slug}/ missing Figure 1 with scheme`);
	}
	const acido = page('projects/acido_biosynhtetic_potential');
	check(/class="btn btn-primary"[^>]*href="https:\/\/doi.org\/10.1099\/mgen.0.001877"|href="https:\/\/doi.org\/10.1099\/mgen.0.001877"[^>]*class="btn btn-primary"/.test(acido), 'Acidobacteriota page: paper link is not the primary button');
	check(/<h2[^>]*>The problem<\/h2>/.test(acido), 'Acidobacteriota page prose missing');
	for (const slug of ['bgcviz', 'rrnadif', 'masters-thesis', 'undergraduate-research']) {
		const d = page(`projects/${slug}`);
		if (d) check(!/<figure class="fig/.test(d), `/projects/${slug}/ has an empty figure`);
	}
}

// --- Task 6: remaining pages ---------------------------------------------
{
	const nf = read(join(DIST, '404.html'));
	check(/class="n"[\s\S]*404/.test(nf) && /href="\/"[^>]*>Go to the homepage/.test(nf), '404 page: overprinted 404 and homepage button missing');
	const pubs = page('publications');
	check(/<ol class="pubs/.test(pubs) && !/publication-card/.test(pubs), 'publications: numbered reference list missing');
	const news = page('news');
	check(/<ul class="rows/.test(news) && !/news-card/.test(news), 'news: date rows missing');
	check(/<figure class="md-figure"><img[^>]*><figcaption><b>Figure\.<\/b>/.test(page('news/2026-phd-defense')), 'news post: images lack Figure captions');
	const talks = page('outreach');
	check(/class="year-marker"/.test(talks) && /class="event-date"/.test(talks), 'talks: timeline with dates missing');
	check(!/#5da3d5|#6bb8a7|#fb923c/i.test(allCss), 'off-palette consortium or talk-type colors still in CSS');
	check(/\.search-dialog\s*\{[^}]*border:\s*2px solid var\(--blue\)/.test(allCss), 'search palette not framed in blue');
	check(!/backdrop-filter:\s*blur/.test(allCss), 'glass blur still used');
}

check(!/(^|[},\s])li a\s*[,{]/.test(css), 'global "li a" prose rule leaks into nav and search results');

// --- Final review fixes --------------------------------------------------
{
	check(!/salinity gradient/.test(page('projects/masters-thesis')), "master's thesis page still shows placeholder research");
	check(!/Coming soon/.test(page('beyond')), 'Beyond ships empty "Coming soon" boxes');
	check(!html.some((p) => /←/.test(read(p))), 'Unicode arrow used as an icon');
	check(/<ul class="contact-list/.test(page('contact')) && !/contact-card/.test(page('contact')), 'contact still a grid of icon cards');
	check(/\.year-marker\[[^\]]*\]\s*\{[^}]*position:\s*sticky|\.year-marker\s*\{[^}]*position:\s*sticky/.test(allCss), 'Talks year does not stick on scroll');
	check(/\.cv-section[^{]*\.section-title::?before[^{]*\{\s*display:\s*none/.test(allCss), 'CV section headings still carry rulers');
	check(/\.lede\[[^\]]*\]\s*\{[^}]*color:\s*var\(--ink\)/.test(allCss), 'homepage lede not in ink');
}

// --- Code review fixes ---------------------------------------------------
{
	const tok = (theme, name) => {
		const block = theme === 'dark' ? (allCss.match(/\.theme-dark[^{]*\{([^}]*)\}/) || [])[1] || '' : (allCss.match(/:root[^{]*\{([^}]*--paper:[^}]*)\}/) || [])[1] || '';
		return (block.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i')) || [])[1];
	};
	for (const t of ['light', 'dark']) {
		const focus = tok(t, 'focus') ?? tok('light', 'focus');
		check(focus && contrast(focus, tok(t, 'paper')) >= 3, `${t}: focus ring ${focus} under 3:1 on paper`);
	}
	check(/:focus-visible\s*\{[^}]*outline:\s*3px solid var\(--focus\)/.test(allCss), 'focus ring does not use --focus');
	const sel = (allCss.match(/::selection\s*\{([^}]*)\}/) || [])[1] || '';
	const selText = (sel.match(/color:\s*(#[0-9a-f]{6})/i) || [])[1];
	for (const t of ['light', 'dark']) check(selText && contrast(selText, tok(t, 'orange')) >= 4.5, `${t}: selected text under 4.5:1 on orange`);
	const home = page('');
	check(!/<a[^>]*class="proj[^"]*"[^>]*>\s*<svg class="scheme"[^>]*role="img"/.test(home), 'card links carry the scheme as role="img", so their accessible name is a paragraph');
}

// --- Documenter drift --------------------------------------------------
check(!/\.page-title\s*\{\s*font-size:\s*var\(--text-3xl\)/.test(allCss) && !/\.section-title\s*\{\s*font-size:\s*var\(--text-xl\)/.test(allCss), 'old mobile type sizes override the ramp');

// --- Craft floor: no one-sided accent bars -----------------------------
check(!/border-(left|top):\s*(var\(--accent-bar\)|3px)\s+solid/.test(allCss), 'one-sided accent bar (side-tab) still in CSS');

if (failures.length) {
	console.error(`check-redesign: ${failures.length} failed\n - ` + failures.join('\n - '));
	process.exit(1);
}
console.log('check-redesign: all assertions passed');
