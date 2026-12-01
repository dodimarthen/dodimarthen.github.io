import { useSettings } from '../context/settings'

export default function ScrollIndicator() {
  const { t } = useSettings()
  const word = `${t.scroll} · `.toUpperCase()
  const ring = word.repeat(Math.ceil(30 / word.length))

  return (
    <a
      href="#work"
      aria-label={t.scroll}
      className="group absolute bottom-16 right-0 hidden h-28 w-28 items-center justify-center opacity-60 transition-opacity duration-300 hover:opacity-100 md:flex"
    >
      <svg
        viewBox="0 0 100 100"
        className="animate-spin-slow absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-110"
      >
        <defs>
          <path id="scroll-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current text-[8.5px] tracking-[0.25em]">
          <textPath href="#scroll-ring">{ring}</textPath>
        </text>
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 transition-transform duration-300 motion-safe:group-hover:translate-y-1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M12 3v18M5 14l7 7 7-7" />
      </svg>
    </a>
  )
}