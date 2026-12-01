import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { SettingsContext } from './settings'
import { content } from '../data/portfolio'

function readSaved(key, allowed) {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value) ? value : null
  } catch {
    return null
  }
}

function initialTheme() {
  const saved = readSaved('theme', ['light', 'dark'])
  if (saved) return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function initialLang() {
  const saved = readSaved('lang', ['en', 'id'])
  if (saved) return saved
  return navigator.language?.startsWith('id') ? 'id' : 'en'
}

// Jalankan perubahan tampilan dengan View Transition (kalau browser mendukung)
function withTransition(kind, update) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduceMotion) {
    update()
    return null
  }
  const root = document.documentElement
  root.dataset.vt = kind // dipakai CSS untuk memilih jenis animasi
  const transition = document.startViewTransition(update)
  transition.finished.finally(() => delete root.dataset.vt)
  return transition
}

export default function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme)
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* abaikan */
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* abaikan */
    }
  }, [lang])

  // Tema: lingkaran yang membesar dari titik klik
  function toggleTheme(event) {
    const next = theme === 'dark' ? 'light' : 'dark'

    const transition = withTransition('theme', () => {
      document.documentElement.classList.toggle('dark', next === 'dark')
      flushSync(() => setTheme(next))
    })
    if (!transition) return

    const x = event?.clientX ?? window.innerWidth / 2
    const y = event?.clientY ?? 0
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
  }

  // Bahasa: teks lama memudar keluar, teks baru memudar masuk
  function toggleLang() {
    const next = lang === 'en' ? 'id' : 'en'
    withTransition('lang', () => {
      flushSync(() => setLang(next))
    })
  }

  const value = {
    theme,
    lang,
    t: content[lang],
    toggleTheme,
    toggleLang,
  }

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}