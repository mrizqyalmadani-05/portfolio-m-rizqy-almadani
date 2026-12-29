import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { laporanPekerjaan } from '@/lib/pekerjaan-pkl'

export const metadata: Metadata = {
  title: 'Pengalaman PKL — M Rizqy Almadani',
  description:
    'Ringkasan pengalaman PKL sebagai Frontend Developer sejak 16 November 2026: landing page MDA Partner, website duluin.com, dan TrulyHealing.',
}

const highlights = [
  { value: 'Nov 2026–sekarang', label: 'PKL masih berjalan sejak 16 November 2026' },
  { value: '3 proyek', label: 'MDA Partner, duluin.com, dan TrulyHealing' },
  { value: '26 diary', label: 'Catatan harian tercatat selama PKL' },
  { value: 'Mobile & desktop', label: 'Tampilan rapi di semua ukuran layar' },
]

const techStack = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'Prisma & MySQL']

const tools = ['Figma', 'Git & GitHub', 'VS Code', 'Docker']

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
          Saya menjalani PKL sebagai Frontend Developer di <strong>PT Duluin</strong> sejak
          16 November 2026. Di halaman ini ringkasannya saja: proyek yang saya kerjakan dan
          keahlian yang saya pakai. Detail pekerjaannya ada di halaman laporan per proyek.
        </p>

        <div className="pkl-stats">
          {highlights.map((item) => (
            <div className="pkl-stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="detail-layout">
          <div className="detail-main">
            <h2>Cerita singkatnya</h2>
            <p>
              PKL saya mulai dengan mengenal produk-produk PT Duluin, lalu mengerjakan landing
              page MDA Partner: halaman Beranda, Produk/Layanan, Karir, Blog, dan Tentang Kami,
              terutama tampilan HP-nya mengikuti desain Figma.
            </p>
            <p>
              Setelah itu saya ikut mengembangkan website duluin.com: memindahkan endpoint dari
              Laravel ke Next.js, membuat dashboard admin, sampai form pendaftaran dinamis
              DuluInnovation yang bisa disusun admin untuk tiap program. Di sela itu saya juga
              menyiapkan proyek TrulyHealing dan halaman berandanya.
            </p>
            <p>
              Dari pengalaman ini saya belajar bekerja dengan kode yang sudah ada, mengikuti
              desain dengan teliti, dan mencari penyebab masalah sampai benar-benar ketemu.
            </p>

            <h2>Proyek yang saya kerjakan</h2>
            <div className="pkl-projects">
              {laporanPekerjaan.map((laporan) => (
                <Link className="pkl-project" href={`/pekerjaan-pkl#${laporan.id}`} key={laporan.id}>
                  <span className="pkl-project-period">
                    {laporan.periode} · {laporan.status}
                  </span>
                  <strong>{laporan.proyek}</strong>
                  <span className="pkl-project-summary">{laporan.ringkasan}</span>
                  <span className="pkl-project-link">
                    Lihat laporan pekerjaannya <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <aside className="detail-aside">
            <dl className="detail-facts">
              <div><dt>Peran</dt><dd>Frontend Developer (PKL)</dd></div>
              <div><dt>Tempat PKL</dt><dd>PT Duluin</dd></div>
              <div><dt>Mulai</dt><dd>16 November 2026</dd></div>
              <div><dt>Status</dt><dd>Masih berjalan</dd></div>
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
              <Link className="detail-cta" href="/pekerjaan-pkl">
                Lihat detail pekerjaan <ArrowUpRight size={16} />
              </Link>
              <Link className="detail-cta detail-cta-secondary" href="/diary-pkl">
                Lihat Diary PKL <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </main>
  )
}
