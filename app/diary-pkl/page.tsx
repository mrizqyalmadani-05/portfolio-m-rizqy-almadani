import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { diaryPkl } from '@/lib/diary-pkl'

export const metadata: Metadata = {
  title: 'Diary PKL — M Rizqy Almadani',
  description:
    'Catatan keseharian dan perkembangan saya selama PKL sebagai Frontend Developer, dari yang terbaru.',
}

export default function DiaryPklPage() {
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
        <p className="eyebrow text-muted-foreground">PENGALAMAN PKL · DIARY HARIAN · 2026</p>
        <h1 className="detail-title">Diary PKL<span className="text-primary">.</span></h1>
        <p className="detail-lead">
          Catatan keseharian dan perkembangan saya selama PKL sebagai Frontend Developer.
          Diary terbaru ada di paling atas.
        </p>

        <div className="diary-chips">
          <span>Terbaru di atas</span>
          <span>Untuk laporan PKL</span>
          <span>Catatan perkembangan</span>
        </div>

        <div className="diary-timeline">
          {diaryPkl.map((entry) => (
            <section className="diary-entry" key={entry.date}>
              <h2>{entry.date}</h2>
              <ul>
                {entry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
          <p className="diary-next">
            Diary hari berikutnya nanti ditambahkan di paling atas, jadi urutannya selalu dari yang terbaru.
          </p>
        </div>

        <Link className="detail-back diary-back" href="/pengalaman-pkl">
          <ArrowLeft size={16} /> Kembali ke Pengalaman PKL
        </Link>
      </article>
    </main>
  )
}
