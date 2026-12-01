import { useSettings } from '../context/settings'

export default function ThemeToggle() {
  const { theme, toggleTheme, t } = useSettings()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t.themeLabel}
      title={t.themeLabel}
      className="relative flex h-6 w-11 shrink-0 items-center rounded-full border border-neutral-900/25 px-0.5 transition-colors hover:border-neutral-900/60 dark:border-white/30 dark:hover:border-white/70"
    >
      <span
        className={`flex h-[18px] w-[18px] items-center justify-center rounded-full bg-neutral-900 text-stone-100 transition-transform duration-300 dark:bg-white dark:text-neutral-900 ${
          dark ? 'translate-x-5' : 'translate-x-0'
        }`}
      >
        {dark ? (
          // bulan
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
        ) : (
          // matahari
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        )}
      </span>
    </button>
  )
}