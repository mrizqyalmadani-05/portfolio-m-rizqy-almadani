import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('halaman tentang saya berisi latar belakang dengan bahasa sederhana', async () => {
  const page = await readFile(path.join(ROOT, 'app/tentang-saya/page.tsx'), 'utf8')
  assert.match(page, /M Rizqy Almadani/)
  assert.match(page, /Perjalanan belajar saya/)
  assert.match(page, /Yang sedang saya jalani/)
  assert.match(page, /PKL sebagai Frontend Developer/)
  assert.match(page, /href="\/pengalaman-pkl"/)
  assert.match(page, /Tujuan ke depan/)
  assert.match(page, /mailto:rizqybelajar8@gmail\.com/)
  assert.match(page, /github\.com\/mrizqyalmadani-05/)
  assert.match(page, /instagram\.com\/iqy_iting/)
  assert.doesNotMatch(page, /375/)
  assert.doesNotMatch(page, /commit/i)
  assert.doesNotMatch(page, /PKL di MDA Partner/)
})

test('beranda menautkan ke halaman tentang saya', async () => {
  const portfolio = await readFile(path.join(ROOT, 'components/portfolio.tsx'), 'utf8')
  assert.match(portfolio, /href="\/tentang-saya">Lebih banyak cerita tentang saya/)
})
