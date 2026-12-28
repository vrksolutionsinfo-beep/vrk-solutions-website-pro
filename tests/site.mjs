import { chromium } from 'playwright-core'
import { AxeBuilder } from '@axe-core/playwright'
import assert from 'node:assert/strict'
const base = 'http://localhost:3000'
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
const context = await browser.newContext({ reducedMotion: 'reduce' })
const page = await context.newPage()
page.setDefaultTimeout(12000)
page.setDefaultNavigationTimeout(30000)
const problems = []
const titles = new Set(),
  descriptions = new Set()
page.on('pageerror', (e) => problems.push(e.message))
page.on('console', (msg) => {
  if (msg.type() === 'error' && !msg.text().includes('404')) problems.push(msg.text().slice(0, 200))
})
page.on('response', (r) => {
  if (r.status() >= 400 && !r.url().endsWith('/missing')) problems.push(r.url())
})
const sitemap = await fetch(base + '/sitemap.xml').then((r) => r.text())
const paths = [...sitemap.matchAll(/<loc>https:\/\/vrksolutions.in([^<]+)<\/loc>/g)].map((m) => m[1])
assert.equal(paths.length, 14)
const widths = [320, 375, 390, 768, 1024, 1440, 1920]
const fragments = new Set()
const audit = async (path) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  for (const v of violations)
    problems.push([path, v.id, v.nodes.length, v.nodes.slice(0, 2).map((n) => [n.target, n.failureSummary])])
}
try {
  for (const path of [...paths, '/missing']) {
    const response = await page.goto(base + path)
    assert.equal(response.status(), path === '/missing' ? 404 : 200)
    assert.equal(await page.locator('h1').count(), 1)
    titles.add(await page.title())
    descriptions.add(await page.locator('meta[name=description]').getAttribute('content'))
    if (path !== '/missing')
      assert.equal(
        await page.locator('link[rel=canonical]').getAttribute('href'),
        'https://vrksolutions.in' + path,
      )
    const hrefs = await page.locator('a[href]').evaluateAll((els) => els.map((a) => a.getAttribute('href')))
    for (const href of hrefs) {
      if (href.startsWith('/')) {
        assert(paths.includes(href.split('#')[0]), href)
        if (href.includes('#')) fragments.add(href)
      }
      if (href.startsWith('#')) assert.equal(await page.locator(href).count(), 1, href)
      if (href.startsWith('https://wa.me/')) {
        assert(href.startsWith('https://wa.me/919398845947?text='))
        assert(new URL(href).searchParams.get('text').includes('VRK Solutions'))
      }
      if (href.startsWith('tel:')) assert.equal(href, 'tel:+919398845947')
      if (href.startsWith('mailto:')) assert.equal(href, 'mailto:info@vrksolutions.in')
    }
    if (path.startsWith('/services/'))
      assert(
        new URL(await page.locator('main .intro a.btn').getAttribute('href')).searchParams
          .get('text')
          .includes((await page.locator('h1').innerText()).slice(0, -1)),
      )
    await page.evaluate(() => document.fonts.ready)
    for (const width of widths) {
      await page.setViewportSize({ width, height: 850 })
      const overflow = await page.evaluate(() => {
        const issues = [
          ...document.querySelectorAll('h1,h2,h3,p,summary,.field,header,footer,a,button,.tags,article,main'),
        ]
          .filter((e) => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 3)
          .map((e) => e.tagName + '.' + e.className + ':' + e.scrollWidth + '>' + e.clientWidth)
        if (document.documentElement.scrollWidth > innerWidth) issues.push('document')
        return issues
      })
      if (overflow.length) problems.push([path, width, overflow])
    }
    if (['/', '/contact', '/services', '/services/erp-systems', '/about', '/process'].includes(path))
      await audit(path)
    console.log(path, 'checked', problems.length)
  }
  assert.equal(titles.size, 15)
  assert.equal(descriptions.size, 15)
  for (const href of fragments) {
    const url = new URL(href, base)
    await page.goto(url.href)
    assert.equal(await page.locator(url.hash).count(), 1, href)
  }
  await page.goto(base)
  await page.locator('#servicesButton').focus()
  await page.keyboard.press('ArrowDown')
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'All Services')
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('#servicesButton').getAttribute('aria-expanded'), 'false')
  for (const option of await page.locator('.choices button').all()) {
    await option.click()
    const goal = await option.getAttribute('aria-controls')
    assert(await page.locator('#' + goal).isVisible())
    assert.equal(await page.locator('.choices [aria-pressed=true]').count(), 1)
  }
  for (const details of await page.locator('.accordion details').all()) {
    const summary = details.locator('summary')
    if (await details.evaluate((el) => el.open)) await summary.click()
    await summary.click()
    await details.locator('p').waitFor({ state: 'visible' })
    await summary.click()
    assert(!(await details.evaluate((el) => el.open)))
  }
  await page.setViewportSize({ width: 375, height: 760 })
  await page.locator('#open').click()
  await page.locator('#drawer summary').press('Enter')
  assert(await page.locator('#drawer a[href="/services/erp-systems"]').isVisible())
  await page.keyboard.press('Escape')
  await page.goto(base)
  await audit('mobile')
  const submit = () => page.locator('#brief [type=submit]').click()
  for (const path of ['/', '/contact']) {
    await page.goto(base + path)
    await submit()
    assert(await page.locator('#errors').isVisible())
    await page.selectOption('#Required-service', 'Web Development')
    if (path === '/') {
      await page.selectOption('#Business-type', 'Startup')
      await submit()
      await page.locator('[value="Payments"]').check()
    }
    await page.fill('#Project-requirements', 'A & B + C #1, తెలుగు 🌐\nBookings for 2 stores')
    if (path === '/') {
      await submit()
      await page.selectOption('#Approximate-budget', 'Not decided')
      await page.selectOption('#Preferred-timeline', 'Flexible')
      await submit()
    }
    await page.fill('#Full-name', 'Alex Test')
    await page.fill('#Company-name', 'Test Ltd')
    await page.fill('#Email-or-phone', 'xxx')
    await submit()
    assert(await page.locator('#Email-or-phone-error').isVisible())
    await page.fill('#Email-or-phone', 'test@example.com')
    await submit()
    const link = await page.locator('#send').getAttribute('href')
    assert(link.startsWith('https://wa.me/919398845947?text='))
    const msg = new URL(link).searchParams.get('text')
    for (const part of [
      'Alex Test',
      'Test Ltd',
      'A & B + C #1, తెలుగు 🌐',
      'test@example.com',
      'Web Development',
      path === '/' ? 'Payments' : 'Bookings',
    ])
      assert(msg.includes(part), part)
    await page.locator('.back').click()
    assert.equal(await page.inputValue('#Full-name'), 'Alex Test')
    await page.fill('#Full-name', 'New Name')
    await submit()
    assert(
      new URL(await page.locator('#send').getAttribute('href')).searchParams.get('text').includes('New Name'),
    )
  }
} finally {
  console.log(JSON.stringify(problems, null, 1))
  await browser.close()
}
assert.equal(problems.length, 0)
console.log('All route, layout, accessibility and enquiry checks passed.')
