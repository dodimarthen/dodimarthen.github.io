import { useSettings } from '../context/settings'
import { profile } from '../data/portfolio'
import Section, { Title } from './Section'

const btn =
  'rounded-full px-6 py-3 text-sm font-semibold transition duration-200 hover:shadow-lg motion-safe:hover:-translate-y-0.5'
const outline =
  'border border-neutral-900/25 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white dark:border-white/30 dark:hover:border-white dark:hover:bg-white dark:hover:text-neutral-900'

export default function Contact() {
  const { t } = useSettings()

  return (
    <Section id="contact" label={t.sections.contact}>
      <Title parts={[...t.contactTitle, '']} />
      <p className="mt-6 max-w-md text-neutral-600 dark:text-white/70">{t.contactText}</p>

      <a
        href={`mailto:${profile.email}`}
        className="group mt-10 inline-flex items-baseline gap-3 break-all font-serif text-3xl transition-colors duration-300 hover:text-sky-700 sm:text-5xl dark:hover:text-sky-300"
      >
        <span className="link-underline">{profile.email}</span>
        <span className="text-2xl transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 sm:text-4xl">
          ↗
        </span>
      </a>

      <div className="mt-12 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}`}
          className={`${btn} bg-neutral-900 text-white hover:bg-sky-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-sky-300`}
        >
          {t.emailMe}
        </a>
        {profile.whatsapp && (
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className={`${btn} ${outline}`}
          >
            {t.whatsapp}
          </a>
        )}
        <a href={profile.cvUrl} download className={`${btn} ${outline}`}>
          {t.downloadCv}
        </a>
      </div>
    </Section>
  )
}