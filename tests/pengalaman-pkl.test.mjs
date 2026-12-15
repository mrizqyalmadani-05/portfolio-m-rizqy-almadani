import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('halaman pengalaman PKL fokus ke pengalaman dengan bahasa sederhana', async () => {
  const page = await readFile(path.join(ROOT, 'app/pengalaman-pkl/page.tsx'), 'utf8')
  assert.match(page, /MDA Partner/)
  assert.match(page, /Frontend Developer/)
  assert.match(page, /19–30 November 2026/)
  assert.match(page, /Beranda, Produk\/Layanan, Karir, Blog, dan Tentang Kami/)
  assert.match(page, /Mobile & desktop/)
  assert.doesNotMatch(page, /375/)
  assert.doesNotMatch(page, /commit/i)
  assert.doesNotMatch(page, /hysteresis|cooldown|sticky|drawer|deep-link|reduced motion/i)
  assert.doesNotMatch(page, /landingpage_mda/)
})

test('beranda menautkan ke halaman pengalaman PKL', async () => {
  const portfolio = await readFile(path.join(ROOT, 'components/portfolio.tsx'), 'utf8')
  assert.match(portfolio, /href="\/pengalaman-pkl"/)
})
