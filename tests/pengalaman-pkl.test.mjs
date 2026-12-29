import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('halaman pengalaman PKL hanya ringkasan dengan bahasa sederhana', async () => {
  const page = await readFile(path.join(ROOT, 'app/pengalaman-pkl/page.tsx'), 'utf8')
  assert.match(page, /PT Duluin/)
  assert.match(page, /Frontend Developer/)
  assert.match(page, /16 November 2026/)
  assert.match(page, /Mobile & desktop/)
  assert.match(page, /href="\/pekerjaan-pkl"/)
  assert.match(page, /href="\/diary-pkl"/)
  assert.doesNotMatch(page, /375/)
  assert.doesNotMatch(page, /commit/i)
})

test('halaman pekerjaan PKL berisi laporan per proyek dengan langkah kerja', async () => {
  const page = await readFile(path.join(ROOT, 'app/pekerjaan-pkl/page.tsx'), 'utf8')
  const data = await readFile(path.join(ROOT, 'lib/pekerjaan-pkl.ts'), 'utf8')
  assert.match(page, /Langkah kerja/)
  assert.match(page, /Masalah yang ditemukan/)
  assert.match(page, /Pemecahan masalah/)
  assert.match(page, /Hasil akhir/)
  assert.match(data, /Website duluin\.com/)
  assert.match(data, /Migrasi endpoint Laravel ke Next\.js/)
  assert.match(data, /Form pendaftaran dinamis DuluInnovation/)
  assert.match(data, /Landing Page MDA Partner/)
  assert.match(data, /Beranda/)
  assert.match(data, /TrulyHealing/)
  assert.doesNotMatch(data, /375/)
  assert.doesNotMatch(data, /commit/i)
  assert.doesNotMatch(data, /hysteresis|cooldown|drawer|deep-link/i)
})

test('beranda menautkan ke halaman pengalaman PKL', async () => {
  const portfolio = await readFile(path.join(ROOT, 'components/portfolio.tsx'), 'utf8')
  assert.match(portfolio, /href="\/pengalaman-pkl"/)
})
