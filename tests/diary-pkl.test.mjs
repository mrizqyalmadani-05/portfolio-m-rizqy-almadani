import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('halaman diary PKL berisi catatan per tanggal, terbaru di atas', async () => {
  const page = await readFile(path.join(ROOT, 'app/diary-pkl/page.tsx'), 'utf8')
  const data = await readFile(path.join(ROOT, 'lib/diary-pkl.ts'), 'utf8')
  assert.match(page, /Diary PKL/)
  assert.match(page, /href="\/pengalaman-pkl"/)
  assert.ok(data.indexOf('28 Desember 2026') < data.indexOf('22 Desember 2026'))
  assert.match(data, /16 November 2026/)
  assert.doesNotMatch(data, /27 November 2026/)
  assert.doesNotMatch(data, /dashboard-v2|commit/i)
})

test('halaman pengalaman PKL menautkan ke diary PKL', async () => {
  const page = await readFile(path.join(ROOT, 'app/pengalaman-pkl/page.tsx'), 'utf8')
  assert.match(page, /href="\/diary-pkl"/)
  assert.match(page, /Lihat Diary PKL/)
})
