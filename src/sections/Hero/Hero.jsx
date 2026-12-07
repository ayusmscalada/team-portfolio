import { ArrowUpRight } from '@/components/ph.jsx'
import { useContent } from '@/content/ContentContext.jsx'
import { AvatarStack } from '@/components/Avatar/Avatar.jsx'
import { Rich } from '@/lib/rich.jsx'
import s from './Hero.module.css'

export function Hero() {
  const { team, members, projects } = useContent()
  const people = members.people
  const open = !!team.availability?.open
  const pill = open && team.availability?.label ? team.availability.label : team.eyebrow
  const cities = new Set(people.map((p) => p.location).filter(Boolean)).size

  return (
    <section id="top" className={s.hero} aria-labelledby="hero-title">
      <div className={`wrap ${s.intro}`}>
        {pill && (
          <p className="pill" data-live={open}>
            {pill}
          </p>
        )}
        <h1 id="hero-title" className={s.title}>
          <Rich text={team.headline} />
        </h1>
        {team.tagline && (
          <p className={s.summary}>
            <Rich text={team.tagline} />
          </p>
        )}

        <div className={s.actions}>
          <a className="btn btn-primary" href="#contact">
            {team.ctaSecondary || 'Start a project'} <ArrowUpRight size={16} weight="bold" />
          </a>
          <a className="btn btn-ghost" href={projects.length ? '#projects' : '#services'}>
            {team.ctaPrimary || 'See our work'}
          </a>
        </div>

        {people.length > 0 && (
          <a className={s.crew} href="#team">
            <AvatarStack people={people} max={5} size={30} />
            <span>
              <strong>{people.length}</strong> {people.length === 1 ? 'maker' : 'makers'}
              {cities > 1 ? (
                <>
                  {' '}
                  in <strong>{cities}</strong> cities
                </>
              ) : (
                team.location && ` · ${team.location}`
              )}
            </span>
          </a>
        )}
      </div>

      {team.clients?.length > 0 && <Clients label={team.clientsLabel} names={team.clients} />}
    </section>
  )
}

/** Endless strip of client names; the list is doubled so the loop is seamless. */
function Clients({ label, names }) {
  return (
    <div className={s.clients}>
      {label && <p className={s.clientsLabel}>{label}</p>}
      <div className={s.marquee}>
        <ul className={s.track} style={{ '--dur': `${Math.max(24, names.length * 5)}s` }}>
          {[...names, ...names].map((n, i) => (
            <li key={`${n}-${i}`} aria-hidden={i >= names.length || undefined}>
              <span className={s.mark} aria-hidden="true" />
              {n}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
