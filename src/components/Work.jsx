import { useState } from 'react'
import { useSettings } from '../context/settings'
import { projects } from '../data/portfolio'
import Section, { Title } from './Section'
import Tag from './Tag'
import Lightbox from './Lightbox'

export default function Work() {
  const { t, lang } = useSettings()
  const [preview, setPreview] = useState(null) // project yang gambarnya sedang dibuka

  return (
    <Section id="work" label={t.sections.work}>
      <Title parts={t.workTitle} />

      <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="group">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-900/5 ring-1 ring-transparent transition duration-500 group-hover:shadow-2xl group-hover:ring-neutral-900/15 motion-safe:group-hover:-translate-y-1 dark:bg-white/5 dark:group-hover:ring-white/20">
              {p.image && (
                <button
                  type="button"
                  onClick={() => setPreview(p)}
                  aria-label={`${lang === 'id' ? 'Perbesar' : 'Enlarge'}: ${p.title}`}
                  className="flex h-full w-full cursor-zoom-in items-center justify-center"
                >
                  <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
                </button>
              )}
            </div>

            <div className="mt-6 flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-3xl transition-colors duration-300 group-hover:text-sky-700 dark:group-hover:text-sky-300">
                {p.title}
                <span className="ml-2 inline-block text-2xl opacity-0 transition duration-300 group-hover:opacity-100 motion-safe:-translate-x-2 motion-safe:group-hover:translate-x-0">
                  ↗
                </span>
              </h3>
              <span className="text-sm text-neutral-500 dark:text-white/50">{p.year}</span>
            </div>
            <p className="mt-2 text-neutral-600 dark:text-white/70">{p.description[lang]}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {p.tech.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="link-underline">
                  {t.demo} ↗
                </a>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer" className="link-underline">
                  {t.source} ↗
                </a>
              )}
              {p.restricted && (
                <span className="inline-flex items-center gap-2 text-neutral-500 dark:text-white/50">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  {t.restricted}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {preview && (
        <Lightbox src={preview.image} alt={preview.title} onClose={() => setPreview(null)} />
      )}
    </Section>
  )
}