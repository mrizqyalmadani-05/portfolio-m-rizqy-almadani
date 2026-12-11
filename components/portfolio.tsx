'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Menu, X } from 'lucide-react'

const projects = [
  { title: 'Pagi Studio', type: 'Branding', year: '2025', image: '/portfolio-aurora.png', className: 'project-image-blue', description: 'Identitas baru untuk ritual kopi yang terasa akrab.' },
  { title: 'Ruang Sora', type: 'Produk digital', year: '2024', image: '/portfolio-sora.png', className: 'project-image-lilac', description: 'Cara yang lebih tenang untuk memahami uang.' },
  { title: 'Rasa / Rasa', type: 'Art direction', year: '2024', image: '/portfolio-rasa.png', className: 'project-image-orange', description: 'Merayakan cerita di balik setiap hidangan.' },
]

const filters = ['Semua karya', 'Branding', 'Produk digital', 'Art direction']

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Semua karya')
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const visibleProjects = activeFilter === 'Semua karya' ? projects : projects.filter((project) => project.type === activeFilter)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('halo@naraputri.design')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:halo@naraputri.design'
    }
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a aria-label="Nara Putri, ke beranda" className="brand-mark flex items-center gap-2" href="#home">
          <span className="brand-symbol">n.</span><span className="text-sm font-semibold tracking-tight">Nara Putri</span>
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
            <p className="eyebrow"><span className="eyebrow-line" /> DESAINER DIGITAL INDEPENDEN · JAKARTA</p>
            <h1>Halo, saya<br /><span className="hero-name">Nara Putri<span className="hero-period">.</span></span></h1>
            <p className="hero-description">Merancang pengalaman digital dan identitas visual yang terasa <span>berarti.</span></p>
            <a className="hero-link" href="#karya">Jelajahi karya <ArrowDownRight size={17} /></a>
          </div>
          <div className="hero-side" aria-label="Nara Putri, desainer digital">
            <span className="hero-side-index">PORTOFOLIO / 2024—25</span>
            <div className="hero-monogram" aria-hidden="true"><span>N</span><span className="mono-dot">.</span></div>
            <span className="hero-side-note">Pikiran jernih.<br />Ide yang terasa.</span>
            <div className="hero-orbit orbit-one" aria-hidden="true" />
            <div className="hero-orbit orbit-two" aria-hidden="true" />
          </div>
          <div className="hero-bottom"><span>STRATEGI · IDENTITAS · DIGITAL</span><a href="#karya">GULIR UNTUK MENJELAJAH <ArrowDown size={14} /></a></div>
        </div>
      </section>

      <section className="work-section mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32" id="karya">
        <div className="section-heading flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div><p className="eyebrow text-muted-foreground">SELEKSI · 2024—2025</p><h2>Karya terpilih<span className="text-primary">.</span></h2></div>
          <p className="section-intro">Beberapa kolaborasi yang mengubah<br className="hidden sm:block" /> pertanyaan menjadi sesuatu yang nyata.</p>
        </div>
        <div aria-label="Filter kategori karya" className="filter-list" role="group">
          {filters.map((filter) => <button aria-pressed={activeFilter === filter} className={`filter-chip ${activeFilter === filter ? 'filter-active' : ''}`} key={filter} onClick={() => setActiveFilter(filter)} type="button">{filter}</button>)}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className={`project-card ${index === 0 && visibleProjects.length > 1 ? 'project-featured' : ''}`} key={project.title}>
              <a aria-label={`Lihat detail proyek ${project.title}`} className={`project-image ${project.className}`} href="#kontak">
                <Image alt={`Visual proyek ${project.title}`} className="project-photo" fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 60vw" src={project.image} />
                <span className="project-arrow"><ArrowUpRight size={20} /></span>
                <span className="project-index">0{projects.indexOf(project) + 1} / 03</span>
              </a>
              <div className="project-meta"><div><h3>{project.title}</h3><p>{project.description}</p></div><div className="project-category"><span>{project.type}</span><span>{project.year}</span></div></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="tentang">
        <div className="about-inner mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-32">
          <div className="about-label"><p className="eyebrow">SEDIKIT TENTANG SAYA</p><span className="about-doodle" aria-hidden="true">n<span>.</span></span></div>
          <div className="about-content"><h2>Saya percaya desain yang baik bukan hanya terlihat <em>bagus</em> — tapi juga terasa tepat.</h2><p>Saya adalah desainer independen yang senang membantu brand dan produk digital menemukan suaranya. Berangkat dari rasa ingin tahu, saya menggabungkan strategi, cerita, dan detail kecil untuk menciptakan pengalaman yang dekat dengan manusia.</p><div className="skill-list"><span>Brand strategy</span><span>Visual identity</span><span>UI / UX design</span><span>Art direction</span></div><a className="text-link" href="mailto:halo@naraputri.design">Lebih banyak cerita tentang saya <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="contact-section mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32" id="kontak">
        <div className="contact-panel"><div className="contact-topline"><span>ADA IDE MENARIK?</span><span>01 — 03</span></div><h2>Mari buat sesuatu<br /><span>yang berarti.</span></h2><p>Sedang mencari partner untuk proyek berikutnya? Ceritakan idemu, saya ingin mendengarnya.</p><div className="contact-actions"><a className="contact-cta" href="mailto:halo@naraputri.design">Mulai percakapan <ArrowUpRight size={18} /></a><button aria-live="polite" className="copy-email" onClick={copyEmail} type="button">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Email tersalin' : 'Salin email'}</button></div></div>
      </section>

      <footer className="site-footer mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><a className="brand-mark flex items-center gap-2" href="#home"><span className="brand-symbol">n.</span><span className="text-sm font-semibold">Nara Putri</span></a><p>© 2025 Nara Putri. Dibuat dengan rasa ingin tahu.</p><div className="social-links"><a aria-label="Instagram Nara Putri" href="https://instagram.com" rel="noreferrer" target="_blank"><Instagram size={17} /></a><a aria-label="LinkedIn Nara Putri" href="https://linkedin.com" rel="noreferrer" target="_blank"><Linkedin size={17} /></a><a aria-label="GitHub Nara Putri" href="https://github.com" rel="noreferrer" target="_blank"><Github size={17} /></a></div></footer>
    </main>
  )
}
