import { useEffect, useState } from 'react'
import { useSettings } from '../context/settings'
import { profile } from '../data/portfolio'

export default function Clock() {
  const { lang } = useSettings()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const text = now.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', {
    timeZone: profile.timeZone,
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: lang === 'en',
  })

  return <span className="tabular-nums">{text}</span>
}