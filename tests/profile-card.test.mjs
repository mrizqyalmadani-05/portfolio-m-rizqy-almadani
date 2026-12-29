import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const EXISTING_URL = 'http://127.0.0.1:3000/'
const PORT = 4173
const SPAWNED_URL = `http://127.0.0.1:${PORT}/`

function stopServer(child) {
  if (child.exitCode !== null) return
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
    return
  }
  child.kill('SIGTERM')
}

async function isServing(url) {
  try {
    await fetch(url, { signal: AbortSignal.timeout(5_000) })
    return true
  } catch {
    return false
  }
}

function findDivEnd(html, markerIndex) {
  const openIndex = html.lastIndexOf('<div', markerIndex)
  if (openIndex < 0) return -1

  const tag = /<\/?div\b/g
  tag.lastIndex = openIndex
  let depth = 0

  for (let match; (match = tag.exec(html)); ) {
    if (match[0][1] === '/') {
      depth -= 1
      if (depth === 0) return match.index
    } else {
      depth += 1
    }
  }

  return -1
}

async function waitForPage(url, server) {
  const deadline = Date.now() + 180_000
  let lastError

  while (Date.now() < deadline) {
    if (server?.exitCode !== null && server?.exitCode !== undefined) {
      throw new Error(`Next.js dev server berhenti dengan kode ${server.exitCode}`)
    }
    try {
      const response = await fetch(url)
      if (response.ok) return response
      lastError = new Error(`HTTP ${response.status}`)
    } catch (error) {
      lastError = error
    }
    await new Promise((resolve) => setTimeout(resolve, 1_000))
  }

  throw new Error(`Next.js dev server tidak siap: ${lastError?.message ?? 'timeout'}`)
}

test('bagian Tentang Saya menampilkan bingkai foto profil Opsi A di grid About', async (t) => {
  let server
  let url = EXISTING_URL

  if (!(await isServing(EXISTING_URL))) {
    server = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'dev', '-p', String(PORT)],
      {
        cwd: ROOT,
        env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
        stdio: ['ignore', 'pipe', 'pipe'],
      },
    )
    url = SPAWNED_URL
    t.after(() => stopServer(server))
  }

  const response = await waitForPage(url, server)
  const html = await response.text()
  const aboutStart = html.indexOf('id="tentang"')

  assert.ok(aboutStart >= 0, 'section #tentang tidak ditemukan')

  const aboutEnd = html.indexOf('</section>', aboutStart)
  assert.ok(aboutEnd > aboutStart, 'batas section #tentang tidak ditemukan')
  const about = html.slice(aboutStart, aboutEnd)

  const gridIndex = about.indexOf('about-grid')
  const gridEnd = findDivEnd(about, gridIndex)
  const frameIndex = about.indexOf('data-testid="profile-card-frame"')

  assert.ok(gridIndex >= 0, 'grid About tidak ditemukan')
  assert.ok(gridEnd > gridIndex, 'penutup grid About tidak ditemukan')
  assert.ok(
    frameIndex > gridIndex && frameIndex < gridEnd,
    'bingkai foto harus berada di dalam grid About',
  )

  // figure adalah kartunya sendiri, sehingga figcaption adalah child langsung figure.
  assert.match(
    about,
    /<figure[^>]*class="[^"]*rounded-2xl[^"]*"[^>]*data-testid="profile-card-frame"/,
  )
  assert.doesNotMatch(
    about,
    /<figure[^>]*>\s*<div[^>]*class="[^"]*rounded-2xl/,
    'figure tidak boleh membungkus kartu lagi; figcaption harus child langsung figure',
  )
  assert.match(about, /<figcaption[^>]*>/)
  assert.match(about, /aspect-\[4\/5\]/)
  assert.match(about, /rounded-\[12px\]/)
  assert.match(about, /object-top/)
  assert.match(about, /group-hover:scale-\[1\.03\]/)
  assert.match(about, /alt="Foto Profil M Rizqy Almadani"/)
  assert.match(about, /rizqy-profile/)
  assert.match(about, /BANDUNG, ID/)
  assert.match(about, /FRONTEND DEVELOPER/)
  assert.match(about, /Tech Stack/)

  const contentStart = about.indexOf('about-content')
  assert.ok(contentStart >= 0, 'kolom .about-content tidak ditemukan')
  const content = about.slice(contentStart)
  const headingStart = content.indexOf('<h2>')

  assert.ok(headingStart >= 0, 'heading .about-content tidak ditemukan')
  const headingEnd = content.indexOf('</h2>', headingStart)
  assert.ok(headingEnd > headingStart, 'penutup heading .about-content tidak ditemukan')
  assert.match(
    content.slice(headingStart, headingEnd),
    /Saya percaya/,
    'heading About tidak memuat kalimat pembuka yang diharapkan',
  )

  const doodleIndex = content.indexOf('about-doodle')
  assert.ok(doodleIndex >= 0, 'doodle m. harus berada di dalam .about-content')
  assert.ok(
    doodleIndex < headingStart,
    'doodle m. harus tampil di atas heading .about-content',
  )
})
