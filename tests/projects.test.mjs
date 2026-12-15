import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

test('setiap karya punya slug unik dan detail dari repositorinya', async () => {
  const source = await readFile(path.join(ROOT, 'lib/projects.ts'), 'utf8')
  const slugs = [...source.matchAll(/slug: '([^']+)'/g)].map((match) => match[1])
  const repos = [...source.matchAll(/repo: '([^']+)'/g)].map((match) => match[1])

  assert.ok(slugs.length >= 6, 'daftar karya tidak ditemukan')
  assert.equal(new Set(slugs).size, slugs.length, 'slug karya harus unik')
  assert.equal(repos.length, slugs.length, 'setiap karya harus menunjuk ke satu repositori')
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/)
  assert.match(source, /features: \[/)
  assert.match(source, /techStack: \[/)
})

test('kartu karya mengarah ke halaman detail, bukan langsung ke GitHub', async () => {
  const portfolio = await readFile(path.join(ROOT, 'components/portfolio.tsx'), 'utf8')
  assert.match(portfolio, /href=\{`\/karya\/\$\{project\.slug\}`\}/)
  assert.doesNotMatch(portfolio, /project\.url/)
})
