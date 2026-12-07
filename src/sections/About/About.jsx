import { useContent } from '@/content/ContentContext.jsx'
import { SectionHead } from '@/components/SectionHead/SectionHead.jsx'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { TeamOrbit } from '@/components/TeamOrbit/TeamOrbit.jsx'
import { Glyph } from '@/components/glyphs.jsx'
import { Rich } from '@/lib/rich.jsx'
import s from './About.module.css'

const statValue = (st) => `${st.prefix ?? ''}${st.value ?? ''}${st.suffix ?? ''}`

/** About as a bento grid: story, the crew orbit, big numbers, then values. */
export function About() {
  const { about, members, team } = useContent()
  const people = members.people
  const cities = [...new Set(people.map((p) => p.location).filter(Boolean))]

  return (
    <section id="about" className={s.section} aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead id="about" badge="About us" title={about.title} />

        <div className={s.bento}>
          <Reveal className={`card ${s.story}`} data-full={people.length === 0 || undefined}>
            {about.statement && (
              <p className={s.statement}>
                <Rich text={about.statement} />
              </p>
            )}
            <div className={s.paras}>
              {about.paragraphs.map((p, i) => (
                <p key={i}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
          </Reveal>

          {people.length > 0 && (
          <Reveal className={`card ${s.crew}`} delay={80}>
            <div className={s.orbit}>
              <TeamOrbit />
            </div>
            <div className={s.crewText}>
              <strong>
                {people.length} {people.length === 1 ? 'person' : 'people'}
                {cities.length > 1 && `, ${cities.length} cities`}
              </strong>
              <span>
                <Glyph name="pin" size={14} /> {cities.length > 1 ? cities.slice(0, 4).join(' · ') : team.location}
              </span>
            </div>
          </Reveal>
          )}

          {about.stats.map((st, i) => (
            <Reveal key={`${st.label}-${i}`} className={`card ${s.stat}`} delay={i * 60} style={{ '--span': Math.max(3, Math.floor(12 / about.stats.length)) }}>
              <strong>{statValue(st)}</strong>
              <span>{st.label}</span>
            </Reveal>
          ))}
        </div>

        {about.values.length > 0 && (
          <ol className={s.values} aria-label="Our values">
            {about.values.map((v, i) => (
              <Reveal as="li" key={`${v.title}-${i}`} className={s.value} delay={i * 70}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
