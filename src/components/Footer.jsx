import { useSettings } from '../context/settings'
import { profile } from '../data/portfolio'

export default function Footer() {
  const { t } = useSettings()

  return (
    <footer className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-neutral-900/10 px-6 py-8 text-sm text-neutral-500 dark:border-white/10 dark:text-white/50 sm:flex-row sm:justify-between lg:px-12">
      <span>
        © {new Date().getFullYear()} {profile.name}. {t.footer}
      </span>
      <div className="flex gap-6">
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="link-underline transition-colors duration-300 hover:text-neutral-900 dark:hover:text-white"
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  )
}