'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react'
import { ProfileCardFrame } from '@/components/ProfileCardFrame'

function GithubIcon({ size = 24 }: { size?: number }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={size}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={size}>
      <rect height="20" rx="5" ry="5" width="20" x="2" y="2" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function ThreadsIcon({ size = 24 }: { size?: number }) {
  return (
    <svg aria-hidden="true" fill="currentColor" height={size} viewBox="0 0 24 24" width={size}>
      <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 24 }: { size?: number }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} viewBox="0 0 24 24" width={size}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect height="12" width="4" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const GITHUB = 'https://github.com/mrizqyalmadani-05'
const EMAIL = 'rizqybelajar8@gmail.com'


function repoCover(repo: string) {
  return `https://opengraph.githubassets.com/1/mrizqyalmadani-05/${repo}`
}

type Project = {
  title: string
  type: string
  year: string
  image: string
  className: string
  description: string
  url: string
}

const projects: Project[] = [
  {
    title: 'Converter Image Free',
    type: 'Tools',
    year: '2026',
    image: '/converter-image.png',
    className: 'project-image-blue',
    description: 'Utilitas untuk mengonversi gambar ke berbagai format.',
    url: `${GITHUB}/Converter-Image`,
  },
  {
    title: 'FLARY',
    type: 'Web App',
    year: '2026',
    image: '/flary.png',
    className: 'project-image-blue',
    description: 'Aplikasi perpustakaan digital untuk mengelola koleksi dan peminjaman buku.',
    url: `${GITHUB}/FLARY`,

  },
  {
    title: 'PEMINJAMAN ALAT',
    type: 'API',
    year: '2026',
    image: '/peminjaman-alat.png',
    className: 'project-image-orange',
    description: 'API backend untuk kebutuhan uji kompetensi.',
    url: `${GITHUB}/01.API-UJIKOM`,
  },
   {
    title: 'WARTEG PESAN ONLINE',
    type: 'Web App',
    year: '2026',
    image: '/warteg.png',
    className: 'project-image-orange',
    description: 'Web AI untuk memesan makanan di warteg secara online.',
    url: `${GITHUB}/warteg-website`,
  },
   {
    title: 'Coming Soon WiFi Guest Share',
    type: 'App Android',
    year: '2026',
    image: '/coming-soon.jpeg',
    className: 'project-image-orange',
    description: 'Membuat QR code WiFi dari data yang Anda masukkan. untuk android 9 ke bawah.',
    url: `${GITHUB}/wifi-guest-share`,
  },
  {
    title: 'snapdoc',
    type: 'App Android',
    year: '2026',
    image: '/coming-soon.jpeg',
    className: 'project-image-orange',
    description: 'Pindai dokumen jadi PDF dengan cepat. Gratis, tanpa iklan, tanpa akun.',
    url: `${GITHUB}/snapdoc`,
  },
]

const filters = ['Semua karya', ...Array.from(new Set(projects.map((project) => project.type)))]
const totalLabel = String(projects.length).padStart(2, '0')

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Semua karya')
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const visibleProjects = activeFilter === 'Semua karya' ? projects : projects.filter((project) => project.type === activeFilter)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a aria-label="M Rizqy Almadani, ke beranda" className="brand-mark flex items-center gap-2" href="#home">
          <span className="brand-symbol">m.</span><span className="text-sm font-semibold tracking-tight">M Rizqy Almadani</span>
        </a>
        <nav aria-label="Navigasi utama" className={`${menuOpen ? 'nav-open' : ''} site-nav`}>
          <a onClick={() => setMenuOpen(false)} href="#karya">Karya</a>
          <a onClick={() => setMenuOpen(false)} href="#tentang">Tentang</a>
          <a onClick={() => setMenuOpen(false)} href="#kontak">Kontak</a>
          <a className="nav-availability" onClick={() => setMenuOpen(false)} href="#kontak"><span className="availability-dot" /> Tersedia untuk proyek</a>
        </nav>
        <button aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={menuOpen} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} type="button">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section className="hero-shell mx-auto max-w-7xl px-4 sm:px-8 lg:px-12" id="home">
        <div className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> SOFTWARE DEVELOPER · BANDUNG</p>
            <h1>Halo, saya<br /><span className="hero-name">M Rizqy Almadani<span className="hero-period">.</span></span></h1>
            <p className="hero-description">Pelajar yang sedang mencari jati diri lewat karya yang <span>berguna.</span></p>
            <a className="hero-link" href="#karya">Jelajahi karya <ArrowDownRight size={17} /></a>
          </div>
          <div className="hero-side" aria-label="M Rizqy Almadani, software developer">
            <span className="hero-side-index">PROYEK / 2024—26</span>
            <div className="hero-monogram" aria-hidden="true"><span>M</span><span className="mono-dot">.</span></div>
            <div className="hero-orbit orbit-one" aria-hidden="true" />
            <div className="hero-orbit orbit-two" aria-hidden="true" />
          </div>
          <div className="hero-bottom"><span>WEB · API · TOOLS</span><a href="#karya">GULIR UNTUK MENJELAJAH <ArrowDown size={14} /></a></div>
        </div>
      </section>

      <section className="work-section mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32" id="karya">
        <div className="section-heading flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div><p className="eyebrow text-muted-foreground">TAHUN · 2024—2026</p><h2>Karya Pelajar Gabut<span className="text-primary">.</span></h2></div>
          <p className="section-intro">Beberapa proyek yang saya bangun,<br className="hidden sm:block" /> langsung dari repositori GitHub saya.</p>
        </div>
        <div aria-label="Filter kategori karya" className="filter-list" role="group">
          {filters.map((filter) => <button aria-pressed={activeFilter === filter} className={`filter-chip ${activeFilter === filter ? 'filter-active' : ''}`} key={filter} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>)}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className={`project-card ${index === 0 && visibleProjects.length > 1 ? 'project-featured' : ''}`} key={project.title}>
              <a aria-label={`Buka repositori ${project.title} di GitHub`} className={`project-image ${project.className}`} href={project.url} rel="noreferrer" target="_blank">
                <Image alt={`Sampul repositori ${project.title}`} className="project-photo" fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 60vw" src={project.image} />
                <span className="project-arrow"><ArrowUpRight size={20} /></span>
                <span className="project-index">{String(projects.indexOf(project) + 1).padStart(2, '0')} / {totalLabel}</span>
              </a>
              <div className="project-meta"><div><h3>{project.title}</h3><p>{project.description}</p></div><div className="project-category"><span>{project.type}</span><span>{project.year}</span></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="tentang">
        <div className="about-inner mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <p className="eyebrow">TENTANG SAYA</p>
          <div className="about-grid">
            <div className="about-portrait">
              <ProfileCardFrame />
            </div>
            <div className="about-content">
              <span className="about-doodle" aria-hidden="true">m<span>.</span></span>
              <h2>"Saya percaya tiap kesulitan pasti ada kemudahan, jadi jangan pernah ragu dengan dirimu." <em>Perbanyak Aksi</em>!</h2>
              <p>Saya adalah seorang pelajar di bidang pengembangan perangkat lunak yang memiliki ketertarikan besar pada dunia web development. Saat ini, saya aktif mempelajari dan membangun aplikasi web, API, serta tools sederhana yang mampu menyelesaikan masalah nyata. Berangkat dari rasa ingin tahu, saya terus melatih kemampuan dalam menggabungkan logika, struktur, dan ketelitian untuk menciptakan produk digital yang rapi dan andal.</p>
              <div className="about-skills">
                <p className="skill-label">Tech Stack</p>
                <div className="skill-list"><span>TypeScript</span><span>React / Next.js</span><span>Laravel</span><span>Python</span><span>REST API</span></div>
              </div>
              <a className="text-link" href={`mailto:${EMAIL}`}>Lebih banyak cerita tentang saya <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32" id="kontak">
        <div className="contact-panel"><div className="contact-topline"><span>ADA IDE MENARIK?</span><span>SIAP BELAJAR & BERKREASI</span></div><h2>Mari bangun sesuatu<br /><span>yang berarti.</span></h2><p>Pelajar yang gemar mengeksplorasi dunia web. Punya ide proyek seru atau ingin belajar dan berkolaborasi bersama? Mari berdiskusi</p><div className="contact-actions"><a className="contact-cta" href={`mailto:${EMAIL}`}>Mulai percakapan <ArrowUpRight size={18} /></a><button aria-live="polite" className="copy-email" onClick={copyEmail} type="button">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Email tersalin' : 'Salin email'}</button></div></div>
      </section>

      <footer className="site-footer mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><a className="brand-mark flex items-center gap-2" href="#home"><span className="brand-symbol">m.</span><span className="text-sm font-semibold">M Rizqy Almadani</span></a><p>© 2026 M Rizqy Almadani. Dibangun dengan rasa ingin tahu.</p><div className="social-links"><a aria-label="Instagram M Rizqy Almadani" href="https://www.instagram.com/iqy_bruno" rel="noreferrer" target="_blank"><InstagramIcon size={17} /></a><a aria-label="Threads M Rizqy Almadani" href="https://www.threads.com/@iqy_bruno" rel="noreferrer" target="_blank"><ThreadsIcon size={17} /></a><a aria-label="LinkedIn M Rizqy Almadani" href=" https://id.linkedin.com/in/m-rizqy-almadani-12364742b" rel="noreferrer" target="_blank"><LinkedinIcon size={17} /></a><a aria-label="GitHub M Rizqy Almadani" href={GITHUB} rel="noreferrer" target="_blank"><GithubIcon size={17} /></a></div></footer>
    </main>
  )
}
