import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { laporanPekerjaan } from '@/lib/pekerjaan-pkl'

export const metadata: Metadata = {
  title: 'Pekerjaan Selama PKL — M Rizqy Almadani',
  description:
    'Laporan pekerjaan saya di tiap proyek selama PKL sebagai Frontend Developer: nama pekerjaan, waktu, alat dan bahan, langkah kerja, masalah, pemecahan, dan hasil akhir.',
}

export default function PekerjaanPklPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link aria-label="M Rizqy Almadani, ke beranda" className="brand-mark flex items-center gap-2" href="/">
          <span className="brand-symbol">m.</span>
          <span className="text-sm font-semibold tracking-tight">M Rizqy Almadani</span>
        </Link>
        <Link className="detail-back" href="/pengalaman-pkl">
          <ArrowLeft size={16} /> Pengalaman PKL
        </Link>
      </header>

      <article className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <p className="eyebrow text-muted-foreground">PENGALAMAN PKL · LAPORAN PER PROYEK · 2026</p>
        <h1 className="detail-title">Pekerjaan Selama PKL<span className="text-primary">.</span></h1>
        <p className="detail-lead">
          Laporan pekerjaan saya di tiap proyek selama PKL, dari yang paling baru. Isinya mengikuti
          format laporan: nama pekerjaan, waktu, alat dan bahan, langkah kerja, masalah,
          pemecahan, dan hasil akhir.
        </p>

        <nav aria-label="Pilih proyek" className="report-tabs">
          {laporanPekerjaan.map((laporan) => (
            <a href={`#${laporan.id}`} key={laporan.id}>
              {laporan.proyek}
            </a>
          ))}
        </nav>

        <div className="report-list">
          {laporanPekerjaan.map((laporan) => (
            <section className="report-card" id={laporan.id} key={laporan.id}>
              <p className="report-period">
                {laporan.periode} · {laporan.status}
              </p>
              <h2>{laporan.proyek}</h2>
              <p className="report-summary">{laporan.ringkasan}</p>

              <h3>1. Nama pekerjaan</h3>
              <p>{laporan.namaPekerjaan}</p>

              <h3>2. Waktu pengerjaan</h3>
              <p>{laporan.waktu}</p>

              <h3>3. Alat yang digunakan</h3>
              <div className="skill-list">
                {laporan.alat.map((alat) => (
                  <span key={alat}>{alat}</span>
                ))}
              </div>

              <h3>4. Bahan yang digunakan</h3>
              <ul className="detail-features">
                {laporan.bahan.map((bahan) => (
                  <li key={bahan}>
                    <span className="detail-check"><Check size={14} /></span>
                    <span>{bahan}</span>
                  </li>
                ))}
              </ul>

              <h3>5. Langkah kerja</h3>
              <div className="report-steps">
                {laporan.langkah.map((langkah) => (
                  <section className="report-step" key={langkah.judul}>
                    <p className="report-step-period">{langkah.periode}</p>
                    <h4>{langkah.judul}</h4>
                    <ul>
                      {langkah.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              <h3>6. Masalah yang ditemukan</h3>
              <ul className="report-plain-list">
                {laporan.masalah.map((masalah) => (
                  <li key={masalah}>{masalah}</li>
                ))}
              </ul>

              <h3>7. Pemecahan masalah</h3>
              <ul className="report-plain-list">
                {laporan.pemecahan.map((pemecahan) => (
                  <li key={pemecahan}>{pemecahan}</li>
                ))}
              </ul>

              <div className="report-result">
                <h3>Hasil akhir</h3>
                <p>{laporan.hasil}</p>
              </div>
            </section>
          ))}
        </div>

        <div className="report-footer-links">
          <Link className="detail-back" href="/pengalaman-pkl">
            <ArrowLeft size={16} /> Kembali ke Pengalaman PKL
          </Link>
          <Link className="detail-back" href="/diary-pkl">
            Lihat Diary PKL <ArrowUpRight size={16} />
          </Link>
        </div>
      </article>
    </main>
  )
}
