import { useEffect, useState } from 'react'
import { useSettings } from '../context/settings'
import { profile } from '../data/portfolio'
import ThemeToggle from './ThemeToggle'
import LangToggle from './LangToggle'
import Clock from './Clock'

export default function Header() {
  const { t } = useSettings()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className="link-underline font-serif text-xl opacity-70 transition-opacity duration-300 hover:opacity-100"
    >
      {t.nav[id]}
    </a>
  )

  return (
    <header
        className={`fixed inset-x-0 top-0 z-50 ${
            scrolled || open ? 'bg-white/60 backdrop-blur-md dark:bg-[#0a0a0a]/60' : ''
        }`}
        >
      <div className="mx-auto grid max-w-7xl grid-cols-2 items-center px-6 py-5 lg:grid-cols-3 lg:px-12">
        {/* Kiri: nama */}
        <a href="#top" className="group text-sm leading-tight">
          <span className="block font-medium transition-colors duration-300 group-hover:text-sky-700 dark:group-hover:text-sky-300">
            {profile.name}
          </span>
          <span className="block text-neutral-500 dark:text-white/60">{t.role}</span>
        </a>

        {/* Tengah: menu + toggle tema */}
        <nav className="hidden items-center justify-center gap-8 lg:flex">
          {link('work')}
          {link('about')}
          <ThemeToggle />
          {link('experience')}
          {link('contact')}
        </nav>

        {/* Kanan: bahasa, kota, jam */}
        <div className="flex items-center justify-end gap-4">
          <LangToggle />
          <div className="hidden text-right text-sm leading-tight sm:block">
            <span className="block font-medium">{profile.city}</span>
            <span className="block text-neutral-500 dark:text-white/60">
              <Clock />
            </span>
          </div>
          <div className="lg:hidden">
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={t.menu}
            aria-expanded={open}
            className="text-xl lg:hidden"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Menu HP */}
      {open && (
        <nav className="flex flex-col gap-4 px-6 pb-8 lg:hidden">
          {link('work')}
          {link('about')}
          {link('experience')}
          {link('contact')}
        </nav>
      )}
    </header>
  )
}