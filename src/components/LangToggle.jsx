import { useSettings } from '../context/settings'

export default function LangToggle() {
  const { lang, toggleLang, t } = useSettings()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.langLabel}
      title={t.langLabel}
      className="relative grid shrink-0 grid-cols-2 rounded-full border border-neutral-900/25 p-0.5 text-[11px] font-semibold dark:border-white/30"
    >
      {/* Penanda yang bergeser */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-neutral-900 transition-transform duration-300 ease-out dark:bg-white ${
          lang === 'id' ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      {['en', 'id'].map((code) => (
        <span
          key={code}
          className={`relative px-2 py-0.5 uppercase transition-colors duration-300 ${
            lang === code ? 'text-white dark:text-neutral-900' : 'text-neutral-900/60 dark:text-white/60'
          }`}
        >
          {code}
        </span>
      ))}
    </button>
  )
}