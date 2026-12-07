import { useEffect, useRef, useState } from 'react'
import { useContent } from '@/content/ContentContext.jsx'
import { SectionHead } from '@/components/SectionHead/SectionHead.jsx'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { isReducedMotion } from '@/lib/motion.js'
import s from './Journey.module.css'

/** Team milestones on a horizontal timeline that scrolls sideways. */
export function Journey() {
  const { journey } = useContent()
  const trackRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [journey.milestones.length])

  if (!journey.milestones.length) return null

  const scroll = (dir) => {
    const el = trackRef.current
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: isReducedMotion() ? 'auto' : 'smooth' })
  }
  const scrollable = !(edge.start && edge.end)

  return (
    <section id="journey" className={s.section} aria-labelledby="journey-title">
      <div className="wrap">
        <SectionHead id="journey" badge="Journey" title={journey.title} lede={journey.lede}>
          {scrollable && (
            <div className={s.arrows}>
              <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Earlier milestones">
                ←
              </button>
              <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label="Later milestones">
                →
              </button>
            </div>
          )}
        </SectionHead>
      </div>

      <Reveal className={s.viewport}>
        <ol ref={trackRef} className={s.track} tabIndex={0} aria-label="Milestones">
          {journey.milestones.map((m, i) => (
            <li key={`${m.date}-${m.title}-${i}`} className={s.item} data-last={i === journey.milestones.length - 1 || undefined}>
              <time className={s.date}>{m.date}</time>
              <span className={s.node} aria-hidden="true" />
              <h3>{m.title}</h3>
              {m.body && <p>{m.body}</p>}
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
