import { useEffect, useRef } from 'react'
import { Avatar } from '@/components/Avatar/Avatar.jsx'
import { Cover } from '@/components/Cover/Cover.jsx'
import s from './ProjectSheet.module.css'

const LINK_LABELS = { live: 'Visit live site', repo: 'View source' }

/**
 * Case-study side sheet built on native <dialog> (focus trap, Esc, inert
 * background for free). ← / → step through the projects.
 */
export function ProjectSheet({ project, list, recordNo, onNavigate, onClose }) {
  const ref = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0)
  }, [project?.id])

  const position = project ? list.findIndex((p) => p.id === project.id) : -1
  const step = (dir) => {
    if (position < 0 || list.length < 2) return
    onNavigate(list[(position + dir + list.length) % list.length].id)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  const p = project
  const links = p ? Object.entries(p.links ?? {}).filter(([, url]) => url) : []
  const crew = p?.crew ?? []
  const facts = p
    ? [
        ['Client', p.client],
        ['Year', p.year],
        ['Our role', p.role],
      ].filter(([, v]) => v)
    : []

  return (
    <dialog
      ref={ref}
      className={s.sheet}
      aria-labelledby="sheet-title"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {p && (
        <>
          <header className={s.top}>
            <span className={s.crumb} title={p.title}>
              {p.title}
            </span>
            <div className={s.nav}>
              <button type="button" className={s.navBtn} onClick={() => step(-1)} aria-label="Previous project">
                ←
              </button>
              <span className={s.count}>
                {position + 1}/{list.length}
              </span>
              <button type="button" className={s.navBtn} onClick={() => step(1)} aria-label="Next project">
                →
              </button>
              <button type="button" className={s.closeBtn} onClick={() => ref.current.close()}>
                Close <kbd>esc</kbd>
              </button>
            </div>
          </header>

          <div ref={scrollRef} className={s.scroll}>
            <Cover seed={p.id} image={p.image} alt={`${p.title} cover`} index={recordNo(p)} caption={p.kicker} className={s.cover} />

            {p.kicker && <p className={s.label}>{p.kicker}</p>}
            <h2 id="sheet-title" className={s.title}>
              {p.title}
            </h2>

            {facts.length > 0 && (
              <dl className={s.facts}>
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            <p className={s.summary}>{p.summary}</p>

            {p.metrics?.length > 0 && (
              <dl className={s.metrics}>
                {p.metrics.map((m, i) => (
                  <div key={`${m.label}-${i}`} className={s.metric}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {(p.caseStudy ?? []).map(({ heading, body: text }, i) => (
              <section key={i} className={s.block}>
                <h3>
                  <span className={s.blockIdx}>{String(i + 1).padStart(2, '0')}</span>
                  {heading}
                </h3>
                <p>{text}</p>
              </section>
            ))}

            {crew.length > 0 && (
              <section className={s.block}>
                <h3>
                  <span className={s.blockIdx}>↳</span>
                  Built by
                </h3>
                <ul className={s.crew}>
                  {crew.map((m) => (
                    <li key={m.id}>
                      <Avatar name={m.name} photo={m.photo} size={40} />
                      <span>
                        <strong>{m.name}</strong>
                        <span>{m.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {p.stack?.length > 0 && (
              <ul className={`chips ${s.stack}`} aria-label="Stack">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}

            {links.length > 0 && (
              <div className={s.links}>
                {links.map(([kind, url], i) => (
                  <a key={kind} href={url} target="_blank" rel="noopener noreferrer" className={`btn ${i === 0 ? 'btn-primary' : 'btn-ghost'}`}>
                    {LINK_LABELS[kind] ?? kind} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  )
}
