import { useContent } from '@/content/ContentContext.jsx'
import { Avatar } from '@/components/Avatar/Avatar.jsx'
import { Logo } from '@/components/Logo/Logo.jsx'
import s from './TeamOrbit.module.css'

const MAX = 12

/** One orbit ring; avatars counter-rotate so faces stay upright. */
function Ring({ people, radius, duration, reverse, offset = 0, dots }) {
  return (
    <div className={s.ring} data-reverse={reverse} style={{ '--r': radius, '--dur': `${duration}s` }}>
      {Array.from({ length: dots }, (_, i) => (
        <span key={`d${i}`} className={s.dot} style={{ '--a': `${(360 / dots) * i + 360 / dots / 2 + offset}deg` }} />
      ))}
      {people.map((p, i) => (
        <span key={p.id ?? p.name} className={s.slot} style={{ '--a': `${offset + (360 / people.length) * i}deg` }}>
          <span className={s.upright}>
            <Avatar name={p.name} photo={p.photo} size="13cqw" title={`${p.name}, ${p.role}`} className={s.avatar} />
          </span>
        </span>
      ))}
    </div>
  )
}

/**
 * Hero visual: the team logo at the centre with the members' avatars on two
 * slowly counter-rotating orbits. Pauses on hover.
 */
export function TeamOrbit() {
  const { members, teamName } = useContent()
  const people = members.people.slice(0, MAX)
  const outer = people.filter((_, i) => i % 2 === 0)
  const inner = people.filter((_, i) => i % 2 === 1)
  const names = people.map((p) => p.name).join(', ')

  return (
    <div className={s.orbit} role="img" aria-label={names ? `${teamName}: ${names}` : teamName}>
      <div className={s.glow} />
      <Ring people={outer} radius={43} duration={90} dots={6} />
      <Ring people={inner} radius={27} duration={70} reverse offset={45} dots={4} />
      <div className={s.center}>
        <span className={s.pulse} />
        <Logo size="20cqw" />
      </div>
    </div>
  )
}
