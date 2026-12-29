import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pengalaman PKL — M Rizqy Almadani',
  description:
    'Pengalaman PKL sebagai Frontend Developer mengerjakan landing page MDA Partner: membuat halaman website dan tampilan HP yang rapi dan nyaman dibuka.',
}

const highlights = [
  { value: '5', label: 'Halaman website dibuat dan dirapikan' },
  { value: 'Mobile & desktop', label: 'Tampilan rapi di semua ukuran layar' },
  { value: '19–30 Nov 2026', label: 'Periode pengerjaan' },
  { value: '3', label: 'Masalah tampilan besar yang berhasil diperbaiki' },
]

const responsibilities = [
  'Membuat halaman Beranda, Produk/Layanan, Karir, Blog, dan Tentang Kami untuk website MDA Partner.',
  'Menyesuaikan tampilan website di HP mengikuti desain dari Figma, supaya rapi dan mudah dibaca di layar kecil.',
  'Membuat formulir lamaran kerja di halaman Karir, lengkap dengan pemeriksaan isian agar tidak ada data yang kosong atau salah format.',
  'Membuat menu kategori layanan yang membuka dan menutup mengikuti gerakan scroll, sehingga pengunjung mudah berpindah kategori.',
  'Merapikan bagian-bagian website yang dipakai berulang kali, supaya tampilannya sama di semua halaman dan lebih mudah dirawat.',
  'Memeriksa tampilan di beberapa ukuran layar dan memperbaiki bagian yang bertabrakan atau terpotong.',
]

const challenges = [
  {
    title: 'Tampilan bertabrakan di layar HP',
    story:
      'Di layar HP yang pendek, judul dan isi kartu tertutup menu atas dan tombol WhatsApp yang melayang. Saya mengatur ulang posisi dan jaraknya, lalu memeriksanya lagi setelah semua gambar dan huruf selesai dimuat. Hasilnya, isi kartu tidak tertutup lagi dan tetap enak dibaca.',
  },
  {
    title: 'Menu kategori bergerak tidak stabil',
    story:
      'Menu kategori layanan sempat bergetar dan melompat-lompat saat halaman digeser. Saya membuat aturannya lebih tenang, jadi menu hanya berpindah saat memang sudah waktunya. Setelah itu gerakannya halus dan tidak membingungkan pengunjung.',
  },
  {
    title: 'Animasi berjalan terus-menerus',
    story:
      'Beberapa animasi tetap berjalan meski tidak terlihat di layar, dan belum menghormati pengaturan pengguna yang tidak suka banyak gerakan. Saya membuatnya berhenti saat tidak terlihat, dan mengikuti pengaturan pengguna. Website jadi terasa lebih ringan dan nyaman.',
  },
]

const techStack = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS']

const tools = ['Figma', 'Git & GitHub', 'VS Code']

export default function PengalamanPklPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link aria-label="M Rizqy Almadani, ke beranda" className="brand-mark flex items-center gap-2" href="/">
          <span className="brand-symbol">m.</span>
          <span className="text-sm font-semibold tracking-tight">M Rizqy Almadani</span>
        </Link>
        <Link className="detail-back" href="/#tentang">
          <ArrowLeft size={16} /> Tentang saya
        </Link>
      </header>

      <article className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <p className="eyebrow text-muted-foreground">PENGALAMAN PKL · FRONTEND DEVELOPER · 2026</p>
        <h1 className="detail-title">Pengalaman PKL<span className="text-primary">.</span></h1>
        <p className="detail-lead">
          Selama PKL sebagai Frontend Developer, saya mengerjakan landing page
          <strong>MDA Partner</strong> pada 19–30 November 2026 dan memastikan tampilannya rapi
          serta nyaman dibuka, terutama dari HP.
        </p>

        <div className="pkl-stats">
          {highlights.map((item) => (
            <div className="pkl-stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="pkl-diary-cta">
          <div>
            <h2>Diary harian selama PKL</h2>
            <p>Catatan keseharian dan perkembangan saya selama PKL, dari yang terbaru.</p>
          </div>
          <Link className="detail-cta" href="/diary-pkl">
            Lihat Diary PKL <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="detail-layout">
          <div className="detail-main">
            <h2>Cerita singkatnya</h2>
            <p>
              Selama PKL, saya ikut mengembangkan website MDA Partner. Website ini dipakai untuk
              memperkenalkan perusahaan, layanannya, lowongan kerja, dan artikel blog.
            </p>
            <p>
              Saya bekerja dari desain yang sudah dibuat di Figma, lalu mengubahnya menjadi halaman
              website yang bisa dibuka pengunjung. Bagian yang paling banyak saya kerjakan adalah
              tampilan di HP, karena di layar kecil semua isi harus tetap rapi dan mudah dibaca.
            </p>
            <p>
              Dari pengalaman ini saya belajar bekerja dengan kode yang sudah ada, mengikuti desain
              dengan teliti, dan mencari penyebab masalah tampilan sampai benar-benar ketemu.
            </p>

            <h2>Yang saya kerjakan</h2>
            <ul className="detail-features">
              {responsibilities.map((item) => (
                <li key={item}>
                  <span className="detail-check"><Check size={14} /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2>Tantangan yang saya hadapi</h2>
            <div className="pkl-challenges">
              {challenges.map((challenge) => (
                <section className="pkl-challenge" key={challenge.title}>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.story}</p>
                </section>
              ))}
            </div>
          </div>

          <aside className="detail-aside">
            <dl className="detail-facts">
              <div><dt>Peran</dt><dd>Frontend Developer (PKL)</dd></div>
              <div><dt>Proyek</dt><dd>Landing Page MDA Partner</dd></div>
              <div><dt>Periode pengerjaan</dt><dd>19–30 November 2026</dd></div>
              <div><dt>Fokus kerja</dt><dd>Halaman website &amp; tampilan HP</dd></div>
            </dl>

            <p className="skill-label">Teknologi yang dipakai</p>
            <div className="skill-list">
              {techStack.map((tech) => <span key={tech}>{tech}</span>)}
            </div>

            <p className="skill-label pkl-tools-label">Alat bantu</p>
            <div className="skill-list">
              {tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>

            <div className="detail-actions">
              <Link className="detail-cta detail-cta-secondary" href="/#karya">
                Lihat karya saya <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </main>
  )
}
