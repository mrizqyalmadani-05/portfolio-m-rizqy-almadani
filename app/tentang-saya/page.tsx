import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Tentang Saya — M Rizqy Almadani',
  description:
    'Cerita M Rizqy Almadani: pelajar pengembangan perangkat lunak yang membangun aplikasi web, API, aplikasi Android, dan tools sederhana untuk menyelesaikan masalah nyata.',
}

const highlights = [
  { value: '7', label: 'Karya yang sudah dibuat dan ditampilkan' },
  { value: 'Web & Android', label: 'Dua bidang yang paling sering saya kerjakan' },
  { value: 'Frontend Developer', label: 'Peran saya saat PKL' },
  { value: 'Perbanyak Aksi', label: 'Prinsip yang saya pegang saat belajar' },
]

const journey = [
  'Saya mulai dari rasa ingin tahu pada dunia pengembangan web. Dari situ, saya belajar membuat halaman website yang rapi dan nyaman dibuka, baik dari HP maupun komputer.',
  'Setelah terbiasa dengan tampilan website, saya belajar membuat bagian belakangnya juga. Saya membuat sistem peminjaman alat dan aplikasi perpustakaan digital dengan Laravel, lengkap dengan API agar datanya bisa dipakai aplikasi lain.',
  'Saya juga belajar membuat aplikasi Android. Hasilnya antara lain SnapDoc, aplikasi pemindai dokumen jadi PDF, dan WiFi QR Scanner untuk membagikan kata sandi WiFi lewat kode QR.',
  'Selain itu, saya membuat tools sederhana seperti Converter Image Free untuk mengubah format gambar. Bagi saya, karya yang baik adalah karya yang benar-benar membantu penggunanya.',
]

const skills = [
  'TypeScript',
  'React / Next.js',
  'Tailwind CSS',
  'Laravel',
  'Kotlin / Jetpack Compose',
  'Python',
  'REST API',
]

const goals = [
  'Terus mengasah kemampuan membuat website dan aplikasi yang rapi, cepat, dan mudah dipakai.',
  'Belajar bekerja sama dalam tim dan mengikuti cara kerja yang baik, seperti yang saya alami saat PKL.',
  'Membuat karya yang bermanfaat dan bisa dipakai banyak orang.',
]

export default function TentangSayaPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link aria-label="M Rizqy Almadani, ke beranda" className="brand-mark flex items-center gap-2" href="/">
          <span className="brand-symbol">m.</span>
          <span className="text-sm font-semibold tracking-tight">M Rizqy Almadani</span>
        </Link>
        <Link className="detail-back" href="/#tentang">
          <ArrowLeft size={16} /> Kembali ke beranda
        </Link>
      </header>

      <article className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <p className="eyebrow text-muted-foreground">TENTANG SAYA</p>
        <h1 className="detail-title">Halo, saya Rizqy<span className="text-primary">.</span></h1>
        <p className="detail-lead">
          Saya lahir di Bandung dan berasal dari Pangalengan. Sekarang saya bersekolah di
          SMKN 7 Baleendah, jurusan Rekayasa Perangkat Lunak (RPL). Saya suka membangun
          aplikasi web, API, aplikasi Android, dan tools sederhana. Saya percaya tiap
          kesulitan pasti ada kemudahan, jadi jangan pernah ragu dengan dirimu — perbanyak
          aksi.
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
            <h2>Jejak sekolah saya</h2>
            <ul className="detail-features">
              <li>
                <span className="detail-check"><Check size={14} /></span>
                <span><strong>SDN Manggahang 02</strong> — sekolah dasar</span>
              </li>
              <li>
                <span className="detail-check"><Check size={14} /></span>
                <span><strong>SMPN 1 Pangalengan</strong> — sekolah menengah pertama</span>
              </li>
              <li>
                <span className="detail-check"><Check size={14} /></span>
                <span>
                  <strong>SMKN 7 Baleendah</strong> — Rekayasa Perangkat Lunak (RPL), yang sedang
                  saya jalani sekarang
                </span>
              </li>
            </ul>

            <h2>Perjalanan belajar saya</h2>
            {journey.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2>Yang sedang saya jalani</h2>
            <p>
              Saat ini saya sedang PKL sebagai Frontend Developer. Salah satu tugas yang sudah
              saya selesaikan adalah mengerjakan landing page MDA Partner: membuat halaman
              Beranda, Produk/Layanan, Karir, Blog, dan Tentang Kami, serta memastikan
              tampilannya rapi di HP dan desktop.
            </p>
            <p>
              Pengalaman itu mengajari saya bekerja dengan kode yang sudah ada, mengikuti desain
              dengan teliti, dan mencari penyebab masalah tampilan sampai benar-benar ketemu.
            </p>
            <p>
              <Link className="text-link" href="/pengalaman-pkl">
                Baca cerita pengalaman PKL saya <ArrowUpRight size={16} />
              </Link>
            </p>

            <h2>Tujuan ke depan</h2>
            <ul className="detail-features">
              {goals.map((goal) => (
                <li key={goal}>
                  <span className="detail-check"><Check size={14} /></span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>

          </div>

          <aside className="detail-aside">
            <dl className="detail-facts">
              <div><dt>Nama</dt><dd>M Rizqy Almadani</dd></div>
              <div><dt>Asal</dt><dd>Pangalengan, lahir di Bandung</dd></div>
              <div><dt>Sekolah</dt><dd>SMKN 7 Baleendah — RPL</dd></div>
              <div><dt>Fokus</dt><dd>Aplikasi web, API, dan Android</dd></div>
              <div><dt>Sedang dijalani</dt><dd>PKL sebagai Frontend Developer</dd></div>
              <div><dt>Prinsip</dt><dd>Perbanyak Aksi</dd></div>
            </dl>

            <p className="skill-label">Keahlian</p>
            <div className="skill-list">
              {skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>

            <div className="detail-actions">
              <a className="detail-cta" href="mailto:rizqybelajar8@gmail.com">
                Kirim email <ArrowUpRight size={16} />
              </a>
              <a
                className="detail-cta detail-cta-secondary"
                href="https://github.com/mrizqyalmadani-05"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={16} />
              </a>
              <a
                className="detail-cta detail-cta-secondary"
                href="https://www.instagram.com/iqy_iting"
                target="_blank"
                rel="noreferrer"
              >
                Instagram <ArrowUpRight size={16} />
              </a>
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
