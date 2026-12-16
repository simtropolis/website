import assert from 'node:assert/strict'

const base = process.argv[2] ?? 'http://127.0.0.1:3000'

for (const path of ['/', '/robots.txt', '/sitemap.xml']) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' })
  assert.equal(response.status, 200, path)
}

for (const [path, contentType] of [
  ['/robots.txt', 'text/plain'],
  ['/sitemap.xml', 'application/xml'],
]) {
  const response = await fetch(new URL(path, base))
  assert.ok(response.headers.get('content-type')?.startsWith(contentType), path)
}

const missing = await fetch(new URL('/nonexistent-verification-path', base))
assert.equal(missing.status, 404, 'missing page should return 404')

const home = await (await fetch(new URL('/', base))).text()
assert.ok(home.includes('Shopify for Agents'), 'homepage should include headline')
assert.ok(home.includes('Get Notified'), 'homepage should include CTA')

const sitemap = await (await fetch(new URL('/sitemap.xml', base))).text()
assert.ok(
  sitemap.includes('<loc>https://simtropolis.ai/</loc>'),
  'sitemap should include canonical URL',
)

console.log('Homepage, sitemap, robots.txt, and 404 boundary verified')
