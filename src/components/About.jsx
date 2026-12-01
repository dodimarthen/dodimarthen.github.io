import { useSettings } from '../context/settings'
import { skills } from '../data/portfolio'
import Section from './Section'
import Tag from './Tag'

export default function About() {
  const { t } = useSettings()

  return (
    <Section id="about" label={t.sections.about}>
      <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6 font-serif text-3xl leading-snug sm:text-4xl">
          {t.aboutText.map((p, i) => (
            <p
              key={i}
              className={`transition-colors duration-300 ${
                i > 0
                  ? 'text-neutral-500 hover:text-neutral-900 dark:text-white/55 dark:hover:text-white'
                  : ''
              }`}
            >
              {p}
            </p>
          ))}
        </div>

        <div>
          <p className="mb-4 text-sm font-medium">{t.skillsLabel}</p>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <Tag key={s} as="li">
                {s}
              </Tag>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}