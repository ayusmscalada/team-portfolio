import { ArrowUp, ArrowUpRight, Copy } from '@/components/ph.jsx'
import { useContent } from '@/content/ContentContext.jsx'
import { useUI } from '@/context/UIContext.jsx'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { Logo } from '@/components/Logo/Logo.jsx'
import { AvatarStack } from '@/components/Avatar/Avatar.jsx'
import { Glyph } from '@/components/glyphs.jsx'
import { socialIcon } from '@/components/icons.js'
import { Rich, plainText } from '@/lib/rich.jsx'
import { scrollToId } from '@/lib/scrollTo.js'
import { visibleSections } from '@/data/sections.js'
import s from './Contact.module.css'

export function Contact() {
  const { copyEmail } = useUI()
  const content = useContent()
  const { team, teamName, contact, members } = content
  const year = new Date().getFullYear()
  const open = !!team.availability?.open
  const socials = (team.socials ?? []).filter((so) => so.url)
  const pages = visibleSections(content).filter((sec) => sec.nav !== false && sec.id !== 'top' && sec.id !== 'contact')

  return (
    <section id="contact" className={s.section} aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal className={s.cta}>
          <div className={s.ctaGlow} aria-hidden="true" />
          <div className={s.ctaMain}>
            {open && team.availability?.label && (
              <p className="pill" data-live="true">
                {team.availability.label}
              </p>
            )}
            <h2 id="contact-title" className={s.title}>
              <Rich text={contact.title} />
            </h2>
            {contact.lede && <p className={s.lede}>{contact.lede}</p>}
          </div>

          <div className={s.ctaSide}>
            {team.email && (
              <a href={`mailto:${team.email}`} className={s.mail}>
                <span>
                  <small>Email us</small>
                  {team.email}
                </span>
                <ArrowUpRight size={22} weight="bold" />
              </a>
            )}
            <div className={s.ctaButtons}>
              {team.email && (
                <button type="button" className="btn btn-ghost" onClick={copyEmail}>
                  <Copy size={16} /> Copy email
                </button>
              )}
              {team.deckUrl && (
                <a className="btn btn-ghost" href={team.deckUrl} target="_blank" rel="noopener">
                  <Glyph name="file" size={17} /> Our deck
                </a>
              )}
            </div>
            {members.people.length > 0 && (
              <p className={s.who}>
                <AvatarStack people={members.people} max={4} size={28} />
                You talk directly to the people who do the work.
              </p>
            )}
          </div>
        </Reveal>
      </div>

      <footer className={s.footer}>
        <div className={`wrap ${s.cols}`}>
          <div className={s.brand}>
            <Logo size={40} />
            <strong>{teamName}</strong>
            {team.tagline && <p>{plainText(team.tagline)}</p>}
          </div>

          {pages.length > 0 && (
            <nav className={s.col} aria-label="Footer">
              <h3>Explore</h3>
              {pages.map((sec) => (
                <a key={sec.id} href={`#${sec.id}`}>
                  {sec.label}
                </a>
              ))}
            </nav>
          )}

          {socials.length > 0 && (
            <div className={s.col}>
              <h3>Follow</h3>
              {socials.map((so, i) => {
                const Icon = socialIcon(so.icon)
                return (
                  <a key={`${so.label}-${i}`} href={so.url} target="_blank" rel="noopener noreferrer">
                    <Icon size={16} /> {so.label}
                  </a>
                )
              })}
            </div>
          )}

          <div className={s.col}>
            <h3>Contact</h3>
            {team.email && <a href={`mailto:${team.email}`}>{team.email}</a>}
            {team.location && <span>{team.location}</span>}
            {team.deckUrl && (
              <a href={team.deckUrl} target="_blank" rel="noopener">
                Our deck ↗
              </a>
            )}
          </div>
        </div>

        <div className={`wrap ${s.legal}`}>
          <span>
            © {year} {teamName}. All rights reserved.
          </span>
          <button type="button" className={s.top} onClick={() => scrollToId('top')}>
            Back to top <ArrowUp size={14} weight="bold" />
          </button>
        </div>

        <p className={s.wordmark} aria-hidden="true">
          {teamName}
        </p>
      </footer>
    </section>
  )
}
