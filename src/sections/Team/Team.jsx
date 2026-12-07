import { useContent } from '@/content/ContentContext.jsx'
import { SectionHead } from '@/components/SectionHead/SectionHead.jsx'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { Avatar } from '@/components/Avatar/Avatar.jsx'
import { Glyph } from '@/components/glyphs.jsx'
import { socialIcon } from '@/components/icons.js'
import s from './Team.module.css'

const LINK_NAMES = { github: 'GitHub', linkedin: 'LinkedIn', x: 'X', dribbble: 'Dribbble', instagram: 'Instagram', youtube: 'YouTube', website: 'Website', email: 'Email' }

/** The team: portrait cards with name and role over the photo; skills appear on hover. */
export function Team() {
  const { members } = useContent()
  if (!members.people.length) return null

  return (
    <section id="team" className={s.section} aria-labelledby="team-title">
      <div className="wrap">
        <SectionHead id="team" badge="Team" title={members.title} lede={members.lede} />

        <ul className={s.grid}>
          {members.people.map((m, i) => {
            const links = (m.links ?? []).filter((l) => l.url)
            return (
              <Reveal as="li" key={m.id ?? `${m.name}-${i}`} className={s.card} delay={(i % 4) * 70}>
                <div className={s.portrait}>
                  {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : <Avatar name={m.name} size="100%" className={s.initials} />}
                  {m.badge && <span className={s.badge}>{m.badge}</span>}

                  <div className={s.caption}>
                    {m.skills?.length > 0 && (
                    <ul className={s.skills} aria-label={`${m.name}'s skills`}>
                      {m.skills.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    )}
                    <h3>{m.name}</h3>
                    <p>{m.role}</p>
                  </div>
                </div>

                <div className={s.meta}>
                  {m.bio && <p className={s.bio}>{m.bio}</p>}
                  <div className={s.foot}>
                    {m.location && (
                      <span className={s.where}>
                        <Glyph name="pin" size={14} /> {m.location}
                      </span>
                    )}
                    {links.length > 0 && (
                      <ul className={s.links}>
                        {links.map((l, k) => {
                          const Icon = socialIcon(l.icon)
                          const name = `${m.name} on ${LINK_NAMES[l.icon] ?? 'the web'}`
                          const href = l.icon === 'email' && !l.url.startsWith('mailto:') ? `mailto:${l.url}` : l.url
                          return (
                            <li key={`${l.icon}-${k}`}>
                              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                                <Icon size={17} />
                              </a>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
