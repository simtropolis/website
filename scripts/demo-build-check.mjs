import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

// Validate the homepage artifact that GitHub Pages will actually serve.
const html = await readFile('out/index.html', 'utf8')

for (const text of ['waitlist', 'email', 'Get Notified']) {
  assert.ok(html.toLowerCase().includes(text.toLowerCase()), `Missing expected copy: ${text}`)
}

assert.doesNotMatch(html, /NEXT_PUBLIC_GOOGLE_SCRIPT_URL/)

console.log('Waitlist page copy and metadata verified in production HTML')
