// Static file server with clean URLs. No cookies, request logging or form endpoints.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { gzipSync } from 'node:zlib'
const root = new URL('./dist/', import.meta.url)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}
const policy =
  "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; script-src 'self' 'unsafe-inline'"
createServer(async (req, res) => {
  res.setHeader('Content-Security-Policy', policy)
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.setHeader('X-Frame-Options', 'DENY')
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405)
    return res.end()
  }
  let file = req.url.split('?')[0].slice(1).replace(/\/$/, '') || 'index'
  if (!extname(file)) file += '.html'
  let data
  try {
    if (!/^[a-zA-Z0-9_][\w./-]*$/.test(file) || file.includes('..') || !Object.hasOwn(types, extname(file)))
      throw Error()
    data = await readFile(new URL(file, root))
  } catch {
    res.statusCode = 404
    file = '404.html'
    data = await readFile(new URL(file, root)).catch(() => Buffer.from('Page not found'))
  }
  res.setHeader('Content-Type', types[extname(file)])
  res.setHeader(
    'Cache-Control',
    file.startsWith('_astro/') ? 'public, max-age=31536000, immutable' : 'no-cache',
  )
  res.setHeader('Vary', 'Accept-Encoding')
  if (/\.(html|css|js|svg|xml)$/.test(file) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    res.setHeader('Content-Encoding', 'gzip')
    data = gzipSync(data)
  }
  res.end(data)
}).listen(Number(process.env.PORT || 3000), '0.0.0.0')
