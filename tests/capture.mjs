import { mkdir } from 'node:fs/promises'
await mkdir('captures', { recursive: true })
import { chromium } from 'playwright-core'
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
const page = await browser.newPage({ reducedMotion: 'reduce' })
page.on('pageerror', (e) => console.log(e))
page.on('response', (r) => {
  if (r.status() > 399) console.log(r.url(), r.status())
})
for (const width of [1440, 390, 1024, 768, 320, 375, 1920]) {
  await page.setViewportSize({ width, height: width > 760 ? 970 : 900 })
  await page.goto('http://localhost:3000' + (process.argv[2] || '/'))
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() =>
    Promise.all([...document.images].filter((i) => i.loading === 'eager').map((i) => i.decode())),
  )
  await page.screenshot({ path: 'captures/' + width + '.png' })
}
await browser.close()
