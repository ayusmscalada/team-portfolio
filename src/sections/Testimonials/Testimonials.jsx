import { useEffect, useState } from 'react'
import { useContent } from '@/content/ContentContext.jsx'
import { SectionHead } from '@/components/SectionHead/SectionHead.jsx'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { Avatar } from '@/components/Avatar/Avatar.jsx'
import { isReducedMotion } from '@/lib/motion.js'
import s from './Testimonials.module.css'

const ROTATE_MS = 8000

/**
 * One large quote at a time, with tabs to switch. Rotates on its own unless
 * the visitor hovers, focuses a tab or has animations off.
 */
export function Testimonials() {
  const { testimonials } = useContent()
  const items = testimonials.items
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = items[Math.min(active, items.length - 1)]

  useEffect(() => {
    if (paused || items.length < 2 || isReducedMotion()) return
    const t = setTimeout(() => setActive((a) => (a + 1) % items.length), ROTATE_MS)
    return () => clearTimeout(t)
  }, [active, paused, items.length])

  if (!items.length) return null

  return (
    <section id="testimonials" className={s.section} aria-labelledby="testimonials-title">
      <div className="wrap">
        <SectionHead id="testimonials" badge="Testimonials" title={testimonials.title} />

        <Reveal className={s.panel} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <span className={s.mark} aria-hidden="true">
            “
          </span>
          <figure key={active} className={s.quote} aria-live="polite">
            <blockquote>
              <p>{current.quote}</p>
            </blockquote>
            <figcaption>
              <Avatar name={current.name} photo={current.photo} size={48} />
              <span>
                <strong>{current.name}</strong>
                <span>{[current.role, current.company].filter(Boolean).join(', ')}</span>
              </span>
            </figcaption>
          </figure>

          {items.length > 1 && (
            <div className={s.tabs} role="tablist" aria-label="Choose a testimonial">
              {items.map((t, i) => (
                <button
                  key={`${t.name}-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={s.tab}
                  onClick={() => setActive(i)}
                  style={{ '--dur': `${ROTATE_MS}ms` }}
                  data-running={i === active && !paused && !isReducedMotion() ? 'true' : undefined}
                >
                  <span className={s.progress} aria-hidden="true" />
                  <strong>{t.company || t.name}</strong>
                  <span>{t.company ? t.name : t.role}</span>
                </button>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
