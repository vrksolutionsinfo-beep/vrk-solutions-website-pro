import { site } from '../data/brand'
export function GET() {
  return new Response('User-agent: *\nAllow: /\nSitemap: ' + site.origin + '/sitemap.xml\n')
}
