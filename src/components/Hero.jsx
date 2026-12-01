import { useSettings } from '../context/settings'
import ScrollIndicator from './ScrollIndicator'
import Tag from './Tag'

// Setiap potongan kalimat berubah warna saat disorot kursor
const styles = {
  light:
    'font-serif text-slate-600 hover:text-neutral-900 dark:text-white/50 dark:hover:text-white',
  bold: 'font-sans font-medium tracking-tight text-neutral-900 hover:text-sky-700 dark:text-white dark:hover:text-sky-300',
  italic: 'font-serif italic text-neutral-900 hover:text-sky-700 dark:text-white dark:hover:text-sky-300',
}

export default function Hero() {
  const { t } = useSettings()

  return (
    <section id="top" className="relative isolate flex min-h-screen flex-col justify-end pb-24 pt-32">

      <h1 className="max-w-6xl text-[2.6rem] leading-[1.12] sm:text-6xl xl:text-[4.25rem]">
        {t.hero.map((part, i) => (
          <span key={i} className={`transition-colors duration-300 ${styles[part.style]}`}>
            {part.text}
          </span>
        ))}
      </h1>

      <ul className="mt-10 flex max-w-3xl flex-wrap gap-2">
        <li className="py-1 pr-2 text-[11px] font-semibold uppercase tracking-wider">{t.servicesLabel}</li>
        {t.services.map((s) => (
          <Tag key={s} as="li">
            {s}
          </Tag>
        ))}
      </ul>

      <ScrollIndicator />
    </section>
  )
}