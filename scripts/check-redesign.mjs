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
	for (const r of ['/projects/', '/tools/', '/publications/', '/outreach/', '/news/', '/contact/', '/cv/'])
		check(nav.includes(`href="${r}"`), `nav link to ${r} missing`);
	check(!nav.includes('href="/beyond/"'), 'Beyond is still in the nav');
	const foot = home.slice(home.indexOf('<footer'));
	check(foot.includes('href="/beyond/"'), 'footer link to /beyond/ missing');
	check(/data-search-open/.test(nav), 'nav search button (data-search-open) missing');
	check(/\.icon-btn\[hidden\]\s*\{\s*display:\s*none/.test(allCss), 'hidden icon buttons still display (menu button visible on desktop)');
	check(!home.includes('Set in Atkinson Hyperlegible') && !home.includes('class="signals"'), 'colophon or signals row still shown');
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
	check(/19,720/.test(acido) && !/<h2[^>]*>The problem<\/h2>/.test(acido), 'Acidobacteriota page prose missing or template headings back');
	for (const slug of ['bgcviz', 'rrnadif']) {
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

// --- Consistency round (2026-12-07) -------------------------------------
// T1: one page header, no legacy stack scaffold.
for (const r of ['tools', 'beyond', 'contact', 'cv', 'projects', 'publications', 'outreach', 'news']) {
	const h = page(r);
	check(/class="page-header/.test(h) && /class="page-title/.test(h), `/${r}/ does not use the shared page header`);
	check(!/stack gap-20/.test(h), `/${r}/ still wraps in the legacy stack scaffold`);
}
// T2: legacy routes redirect.
for (const [from, to] of [['projects/bgcviz', '/tools/#bgcviz'], ['projects/rrnadif', '/tools/#rrnadif'], ['projects/software', '/tools/'], ['projects/featured', '/projects/'], ['projects/archive', '/projects/']]) {
	const h = page(from);
	check(h.includes('http-equiv="refresh"') && h.includes(to), `/${from}/ is not a redirect to ${to}`);
}
// T3: tools as a ruled list with a year column; deep-link ids kept.
{
	const t = page('tools');
	check(!/project-card/.test(t) && !/class="tag"/.test(t), '/tools/ still renders cards and tags');
	check(/class="tool-year/.test(t), '/tools/ has no year column');
	for (const id of ['ashelper', 'bgcviz', 'mag-cleaning-pipeline', 'pfam-tools']) check(t.includes(`id="${id}"`), `/tools/ lost deep-link id ${id}`);
}
// T4: one author marker; en-dash ranges; Talks date does not wrap.
check(/\.authors[^{]*strong[^{]*\{[^}]*background-color/.test(allCss), 'no shared .authors strong marker');
for (const r of ['', 'publications', 'outreach']) check(/class="[^"]*\bauthors\b/.test(page(r)), `/${r}/ authors do not use the shared .authors class`);
check(!/\d{4} - [A-Z][a-z]{2} \d{4}/.test(page('cv')), 'CV date ranges still use a spaced hyphen');
check(/\.event-date[^{]*\{[^}]*white-space:\s*nowrap/.test(allCss), 'Talks dates can wrap');
// T5: footer on the wrap gutter; 404 offers a way on.
check(!/footer[^{]*\{[^}]*calc\(100% - 4rem\)/.test(allCss), 'footer gutter differs from .wrapper');
check((read(join(DIST, '404.html')).match(/href="\/(projects|tools|publications|cv)\//g) || []).length >= 3, '404 offers no section links');
// T6: CV jump control on the system.
{
	const cvRaw = readFileSync('src/pages/cv.astro', 'utf8');
	check(!/▼/.test(cvRaw) && !/--accent-regular|--gray-999|--radius-tag/.test(cvRaw), 'CV still uses legacy tokens or a Unicode arrow');
}
// T7: no legacy gray tokens on Beyond and Contact.
for (const f of ['src/pages/beyond.astro', 'src/pages/contact.astro']) check(!/var\(--gray-/.test(readFileSync(f, 'utf8')), `${f} still uses legacy --gray- tokens`);
// T8: copy and semantics.
check(!walk('src/content/projects', '.md').concat(walk('src/content/tools', '.md')).some((f) => readFileSync(f, 'utf8').includes('—')), 'em-dash in project or tool copy');
{
	const o = page('outreach');
	const firstH2 = o.indexOf('<h2'), firstH3 = o.indexOf('<h3');
	check(firstH2 > -1 && firstH2 < firstH3, '/outreach/ skips from h1 to h3');
}
check(/\.page-subtitle[^{]*\{[^}]*text-wrap:\s*pretty/.test(allCss), 'page subtitles have no text-wrap: pretty');

// Final review fixes: one gutter everywhere, CV bottom space, 404 out of search.
for (const f of ['src/components/Nav.astro', 'src/pages/projects.astro', 'src/pages/news/[slug].astro', 'src/pages/projects/[slug].astro', 'src/pages/index.astro', 'src/pages/404.astro']) {
	check(!/padding:\s*(0|2rem)\s+(2rem|1\.25rem)(\s|;)/.test(readFileSync(f, 'utf8')), `${f} hardcodes the page gutter instead of var(--gutter)`);
}
check(/\.cv-layout[^{]*\{[^}]*margin-bottom:\s*5rem/.test(allCss), 'CV has no bottom space before the footer');
check(/data-pagefind-ignore="all"/.test(read(join(DIST, '404.html'))), '404 is indexed by search');

// Nav label matches the page it opens.
{
	const home = page('');
	const nav = home.slice(home.indexOf('<nav'), home.indexOf('</nav>'));
	check(/>\s*Projects\s*</.test(nav) && !/>\s*Research\s*</.test(nav), 'nav still says Research for /projects/');
}

// Tools, mock C: featured tools in full, the rest as one-line rows.
{
	const t = page('tools');
	const featuredTools = readdirSync('src/content/tools').filter((f) => /^featured:\s*true/m.test(readFileSync(join('src/content/tools', f), 'utf8'))).length;
	check((t.match(/class="tool-main"/g) || []).length === featuredTools && featuredTools > 0, `/tools/ should show ${featuredTools} main tools in full`);
	check(/class="tool-rest"/.test(t), '/tools/ has no list for the remaining tools');
	check(!existsSync(join(DIST, 'mock')), 'temporary mock pages are still built');
}

// Taxon markup from content renders as italics, never as escaped text, and
// never leaks into <title>.
check(!html.some((p) => /&lt;i class=/.test(read(p))), 'escaped taxon markup shows as text on a page');
check(!html.some((p) => /<title>[^<]*<i/.test(read(p))), 'taxon markup inside <title>');
check(/<i class=['"]taxon['"]>Acidobacteriota<\/i>/.test(page('projects/marine-acido-host')), 'taxa are not italic on project pages');

// No whole email address in the built HTML: scrapers read the source.
check(!html.some((p) => /[a-z0-9.]+@pavlohrab\.com/i.test(read(p))), 'an @pavlohrab.com address is in the page source');
check(/contact\[at\]/.test(page('contact')), 'contact page does not show the [at] address');

// Published photos and clips carry no camera metadata: no EXIF block, no GPS, no phone model.
{
	const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
	for (const f of walk('public/images')) {
		const buf = readFileSync(f);
		if (/\.(webp|jpe?g|png)$/i.test(f)) check(!buf.includes(Buffer.from('Exif\0\0')), `${f} still has EXIF metadata`);
		if (/\.(mp4|webm)$/i.test(f)) check(!/location|xiaomi|com\.android/i.test(buf.toString('latin1')), `${f} still has location or device metadata`);
	}
}

// --- SEO ------------------------------------------------------------------
{
	const SITE = 'https://pavlohrab.com';
	// Indexable pages: not redirect stubs, not the 404 page.
	const indexable = html.filter((p) => !p.endsWith('404.html') && !read(p).includes('http-equiv="refresh"'));
	for (const p of indexable) {
		const h = read(p);
		const route = '/' + p.slice(DIST.length + 1).replace(/index\.html$/, '');
		const canon = h.match(/<link rel="canonical" href="([^"]+)"/);
		check(canon && canon[1] === SITE + route, `${route}: canonical missing or not ${SITE + route}`);
		const desc = h.match(/<meta name="description" content="([^"]*)"/);
		const len = desc ? desc[1].replace(/&[a-z#0-9]+;/g, 'x').length : 0;
		check(len >= 50 && len <= 160, `${route}: meta description is ${len} characters, want 50-160`);
		check(/<meta property="og:image" content="https:\/\//.test(h), `${route}: og:image missing`);
		check(/<meta property="og:site_name" content="Pavlo Hrab"/.test(h), `${route}: og:site_name missing`);
		for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
			try {
				JSON.parse(m[1]);
			} catch {
				failures.push(`${route}: JSON-LD does not parse`);
			}
		}
	}
	// A falsy JSX guard such as `{0 && ...}` prints a stray 0 before the nav.
	check(!html.some((p) => /<meta name="twitter:card"[^>]*>\s*0/.test(read(p))), 'a stray 0 renders at the top of a page');
	const ld = (route) => [...page(route).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
	check(/"@type":"WebSite"/.test(ld('')) && /"@type":"ProfilePage"/.test(ld('')), 'homepage lacks WebSite or ProfilePage JSON-LD');
	check(/"@type":"ScholarlyArticle"/.test(ld('publications')), '/publications/ lacks ScholarlyArticle JSON-LD');
	check(/"@type":"SoftwareSourceCode"/.test(ld('tools')), '/tools/ lacks SoftwareSourceCode JSON-LD');
	check(/"@type":"BlogPosting"/.test(ld('news/2026-phd-defense')), 'news posts lack BlogPosting JSON-LD');
	check(existsSync(join(DIST, 'sitemap-index.xml')), 'sitemap-index.xml missing');
	const sitemap = walk(DIST, '.xml').filter((p) => p.includes('sitemap-')).map(read).join('\n');
	check(sitemap.includes(SITE + '/projects/inflatella/'), 'earlier-work projects are not in the sitemap');
	check(!sitemap.includes('/projects/masters-thesis/'), 'removed thesis pages are still in the sitemap');
	check(!sitemap.includes('/projects/software/') && !sitemap.includes('404'), 'sitemap lists redirect stubs or the 404 page');
	check(/Sitemap: https:\/\/pavlohrab\.com\/sitemap-index\.xml/.test(read(join(DIST, 'robots.txt'))), 'robots.txt missing or without sitemap');
	check(existsSync(join(DIST, 'llms.txt')), 'llms.txt missing');
	check(existsSync(join(DIST, 'og-card.png')), 'og-card.png missing');
	check(/<title>News<\/title>/.test(page('news')) && /<title>Curriculum Vitae<\/title>/.test(page('cv')), '/news/ and /cv/ titles do not match their H1');
	const trips = page('beyond/adventures');
	check(!/<h1[\s\S]*?<h3/.test(trips.replace(/<h2[\s\S]*$/, '')), '/beyond/adventures/ skips from H1 to H3');
}

if (failures.length) {
	console.error(`check-redesign: ${failures.length} failed\n - ` + failures.join('\n - '));
	process.exit(1);
}
console.log('check-redesign: all assertions passed');
