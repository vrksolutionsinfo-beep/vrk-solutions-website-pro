import { defineConfig } from 'astro/config'
import { site } from './src/data/brand.ts'

export default defineConfig({
  site: site.origin,
  security: { csp: true },
  markdown: { syntaxHighlight: false },
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
  server: { host: true, port: 3000 },
})
