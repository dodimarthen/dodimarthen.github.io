import { useSettings } from '../context/settings'
import { experience } from '../data/portfolio'
import Section from './Section'

export default function Experience() {
  const { t, lang } = useSettings()

  return (
    <Section id="experience" label={t.sections.experience}>
      <ol>
        {experience.map((e) => (
          <li
            key={e.period + e.role.en}
            className="group grid gap-4 border-b border-neutral-900/10 py-10 transition-colors duration-300 first:pt-0 dark:border-white/10 md:-mx-4 md:grid-cols-[1fr_2fr_2fr] md:px-4 md:first:pt-10 md:hover:bg-neutral-900/[0.04] dark:md:hover:bg-white/[0.04]"
          >
            <span className="text-sm tabular-nums text-neutral-500 transition-colors duration-300 group-hover:text-neutral-900 dark:text-white/50 dark:group-hover:text-white">
              {e.period}
            </span>
            <div className="transition-transform duration-300 motion-safe:group-hover:translate-x-2">
              <h3 className="font-serif text-3xl transition-colors duration-300 group-hover:text-sky-700 dark:group-hover:text-sky-300">
                {e.role[lang]}
              </h3>
              <p className="mt-1 text-sm text-neutral-500 dark:text-white/60">{e.org[lang]}</p>
            </div>
            <ul className="space-y-2 text-neutral-600 transition-colors duration-300 group-hover:text-neutral-900 dark:text-white/70 dark:group-hover:text-white/90">
              {e.points[lang].map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}