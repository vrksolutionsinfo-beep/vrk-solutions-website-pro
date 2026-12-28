import { site, nav } from '../data/brand'
import { services } from '../data/services'
export function GET() {
  const paths = [
    ...nav.map(([, path]) => path),
    ...services.map((s) => '/services/' + s.slug),
    '/process',
    '/privacy-policy',
    '/terms-and-conditions',
  ]
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((path) => '<url><loc>' + site.origin + path + '</loc></url>').join('') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
