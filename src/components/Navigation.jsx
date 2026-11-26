import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import ThemeToggle from './ThemeToggle'
import { useClock } from '../hooks/useClock'

const links = [
  ['About', '#about'],
  ['AI', '#ai'],
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

function Navigation({ theme, onToggleTheme, name, availability }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const time = useClock()

  useEffect(() => {
    const ids = links.map(([, href]) => href.slice(1))
    function onScroll() {
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#home" className="brand" aria-label={`${name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">
            {initials}
          </span>
          <span className="brand-name">{name}</span>
        </a>

        <nav className="navlinks" aria-label="Sections">
          {links.map(([label, href]) => (
            <a key={href} href={href} aria-current={active === href.slice(1) ? 'true' : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <span className="status" title="Availability and local time in New Delhi">
            <i aria-hidden="true" />
            {availability}
            <span className="status-time">, {time} IST</span>
          </span>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX size={17} /> : <FiMenu size={17} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="wrap mobile-menu" aria-label="Sections">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}

export default Navigation
