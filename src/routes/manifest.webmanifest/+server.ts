export function GET() {
	return new Response(JSON.stringify({
		name: 'Autumn Bronze Institute',
		short_name: 'ABI',
		start_url: '/',
		display: 'standalone',
		background_color: '#FAF8F3',
		theme_color: '#1E3A8A',
		icons: []
	}), { headers: { 'Content-Type': 'application/manifest+json' } });
}
