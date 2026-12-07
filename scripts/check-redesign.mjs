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
	check(n === 6, `/projects/ should show 6 schemes, found ${n}`);
	check(/class="status pub[^"]*"[^>]*>.*Published in Microbial Genomics, 2026/s.test(pr), 'published status mark for Acidobacteriota missing');
	check(/class="status prep/.test(pr) && /class="status on/.test(pr), 'preparation/ongoing status marks missing on /projects/');
	check((pr.match(/role="img"/g) || []).length >= 6, 'schemes need role="img"');
}

// --- Task 4: homepage ---------------------------------------------------
{
	const home = page('');
	check(/<h1[^>]*class="name"[^>]*>[\s\S]*Pavlo[\s\S]*Hrab[\s\S]*<\/h1>/.test(home), 'homepage h1 name missing');
	for (const l of ['a', 'b', 'c']) check(home.includes(`Fig. 1${l}.`), `homepage legend Fig. 1${l}. missing`);
	check((home.match(/<svg class="scheme"/g) || []).length === 3, 'homepage should have exactly three schemes');
	check(home.includes('portrait.webp') && existsSync(join(DIST, 'portrait.webp')), 'portrait.webp missing');
	for (const h of ['Tools', 'Side projects', 'Publications', 'News']) check(new RegExp(`<h2[^>]*>${h}</h2>`).test(home), `homepage section ${h} missing`);
	check(!home.includes('pavlo-hero.jpg'), 'old hero photo still used');
}

// --- Task 5: projects index and detail ----------------------------------
{
	const pr = page('projects');
	check(/<h2[^>]*>Research<\/h2>/.test(pr) && /<h2[^>]*>Side projects<\/h2>/.test(pr), '/projects/ needs Research and Side projects sections');
	for (const slug of ['bacteria_cultivation', 'acido_biosynhtetic_potential', 'marine-acido-host', 'dedenne', 'airpcr', 'vuurtoren']) {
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

// --- Craft floor: no one-sided accent bars -----------------------------
check(!/border-(left|top):\s*(var\(--accent-bar\)|3px)\s+solid/.test(allCss), 'one-sided accent bar (side-tab) still in CSS');

if (failures.length) {
	console.error(`check-redesign: ${failures.length} failed\n - ` + failures.join('\n - '));
	process.exit(1);
}
console.log('check-redesign: all assertions passed');
