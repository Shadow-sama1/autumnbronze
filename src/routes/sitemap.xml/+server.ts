export function GET() {
	const base = 'https://autumnbronze.vercel.app';
	const pages = ['', '/about', '/admissions', '/portal', '/portal/student', '/portal/staff'];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(page => `
	<url><loc>${base}${page}</loc><changefreq>monthly</changefreq><priority>${page === '' ? '1.0' : '0.7'}</priority></url>`).join('')}
</urlset>`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
