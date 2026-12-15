import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { getProject, projects, repoUrl } from '@/lib/projects'

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: `${project.title} — M Rizqy Almadani`,
    description: project.description,
  }
}

export default async function KaryaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const index = projects.indexOf(project)
  const previous = projects[index - 1]
  const next = projects[index + 1]
  const totalLabel = String(projects.length).padStart(2, '0')

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Link aria-label="M Rizqy Almadani, ke beranda" className="brand-mark flex items-center gap-2" href="/">
          <span className="brand-symbol">m.</span>
          <span className="text-sm font-semibold tracking-tight">M Rizqy Almadani</span>
        </Link>
        <Link className="detail-back" href="/#karya">
          <ArrowLeft size={16} /> Semua karya
        </Link>
      </header>

      <article className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <p className="eyebrow text-muted-foreground">
          KARYA {String(index + 1).padStart(2, '0')} / {totalLabel} · {project.type.toUpperCase()} · {project.year}
        </p>
        <h1 className="detail-title">{project.title}<span className="text-primary">.</span></h1>
        <p className="detail-lead">{project.description}</p>

        <div className={`project-image detail-hero ${project.className}`}>
          <Image
            alt={`Sampul repositori ${project.title}`}
            className="project-photo"
            fill
            priority
            sizes="(max-width: 1100px) 100vw, 1200px"
            src={project.image}
          />
          <span className="project-index">{String(index + 1).padStart(2, '0')} / {totalLabel}</span>
        </div>

        <div className="detail-layout">
          <div className="detail-main">
            <h2>Tentang karya ini</h2>
            <p>{project.overview}</p>

            <h2>Fitur utama</h2>
            <ul className="detail-features">
              {project.features.map((feature) => (
                <li key={feature}>
                  <span className="detail-check"><Check size={14} /></span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="detail-aside">
            <dl className="detail-facts">
              <div><dt>Kategori</dt><dd>{project.type}</dd></div>
              <div><dt>Tahun</dt><dd>{project.year}</dd></div>
              <div><dt>Status</dt><dd>{project.status}</dd></div>
              <div><dt>Bahasa utama</dt><dd>{project.language}</dd></div>
              <div><dt>Repositori</dt><dd>{project.repo}</dd></div>
            </dl>

            <p className="skill-label">Tech Stack</p>
            <div className="skill-list">
              {project.techStack.map((tech) => <span key={tech}>{tech}</span>)}
            </div>

            <div className="detail-actions">
              <a className="detail-cta" href={repoUrl(project)} rel="noreferrer" target="_blank">
                Lihat di GitHub <ArrowUpRight size={16} />
              </a>
              {project.liveUrl ? (
                <a className="detail-cta detail-cta-secondary" href={project.liveUrl} rel="noreferrer" target="_blank">
                  {project.liveLabel ?? 'Buka demo'} <ArrowUpRight size={16} />
                </a>
              ) : null}
            </div>
          </aside>
        </div>

        <nav aria-label="Navigasi antar karya" className="detail-nav">
          {previous ? (
            <Link className="detail-nav-link" href={`/karya/${previous.slug}`}>
              <span><ArrowLeft size={15} /> Karya sebelumnya</span>
              <strong>{previous.title}</strong>
            </Link>
          ) : <span />}
          {next ? (
            <Link className="detail-nav-link detail-nav-next" href={`/karya/${next.slug}`}>
              <span>Karya berikutnya <ArrowRight size={15} /></span>
              <strong>{next.title}</strong>
            </Link>
          ) : <span />}
        </nav>
      </article>
    </main>
  )
}
