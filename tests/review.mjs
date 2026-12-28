import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
const base = 'http://localhost:3000'
const folder = 'captures/review'
await mkdir(folder, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
const page = await browser.newPage({ reducedMotion: 'reduce' })
const xml = await fetch(base + '/sitemap.xml').then((r) => r.text())
const allPaths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
const paths = process.argv.length > 2 ? process.argv.slice(2) : [...allPaths, '/missing']
try {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 940 })
    for (const route of paths) {
      await page.goto(base + route)
      await page.evaluate(async () => {
        for (const img of document.images) img.loading = 'eager'
        await document.fonts.ready
        await Promise.all(Array.from(document.images, (el) => el.decode()))
      })
      const name = route.slice(1).replaceAll('/', '-') || 'home'
      const destination = folder + '/' + width + '-' + name
      await page.screenshot({ path: destination + '.png' })
      const full = await page.screenshot({ fullPage: true })
      await sharp(full, { limitInputPixels: false })
        .resize(width > 700 ? 460 : 185)
        .png()
        .toFile(destination + '-full.png')
      console.log(width, route)
    }
  }
} finally {
  await browser.close()
}
