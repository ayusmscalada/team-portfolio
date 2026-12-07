import { List, Moon, Sun } from '@/components/ph.jsx'
import { useContent } from '@/content/ContentContext.jsx'
import { sections, visibleSections } from '@/data/sections.js'
import { useUI } from '@/context/UIContext.jsx'
import { useScrollSpy } from '@/lib/scrollSpy.js'
import { Logo } from '@/components/Logo/Logo.jsx'
import s from './Hud.module.css'

/** Top bar: logo + team name, section links, contact button, theme toggle (menu on phones). */
export function Hud() {
  const { theme, toggleTheme, openPalette } = useUI()
  const content = useContent()
  const { teamName } = content
  const index = useScrollSpy((st) => st.index)
  const scrolled = useScrollSpy((st) => st.progress > 0.002)
  const active = sections[index]?.id
  // Contact has its own button; only link to sections with something to show.
  const navSections = visibleSections(content).filter((sec) => sec.nav !== false && sec.id !== 'top' && sec.id !== 'contact')

  return (
    <header className={s.hud} data-scrolled={scrolled}>
      <div className={s.bar}>
        <a href="#top" className={s.brand} aria-label={`${teamName}, back to top`}>
          <Logo size={38} />
          <span>{teamName}</span>
        </a>

        <nav className={s.nav} aria-label="Main navigation">
          {navSections.map((sec) => (
            <a key={sec.id} href={`#${sec.id}`} aria-current={active === sec.id ? 'location' : undefined}>
              {sec.label}
            </a>
          ))}
        </nav>

        <div className={s.tools}>
          <button className={s.icon} onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className={`btn btn-primary ${s.cta}`}>
            Let’s talk
          </a>
          <button className={`${s.icon} ${s.menu}`} onClick={openPalette} aria-label="Open navigation menu" aria-haspopup="dialog">
            <List size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
