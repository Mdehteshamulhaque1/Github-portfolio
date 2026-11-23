import { useEffect, useState } from 'react'

const THEME_KEY = 'portfolio-theme'

function initialTheme() {
  const fromQuery = new URLSearchParams(window.location.search).get('theme')
  if (fromQuery === 'light' || fromQuery === 'dark') {
    return fromQuery
  }

  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') {
    return saved
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  return {
    theme,
    toggleTheme: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
  }
}
