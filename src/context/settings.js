import { createContext, useContext } from 'react'

export const SettingsContext = createContext(null)

// Dipakai di komponen: const { t, lang, theme, toggleTheme, toggleLang } = useSettings()
export function useSettings() {
  return useContext(SettingsContext)
}