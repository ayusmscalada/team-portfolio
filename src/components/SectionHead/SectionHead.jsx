import { useContent } from '@/content/ContentContext.jsx'
import { visibleSections } from '@/data/sections.js'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { Rich } from '@/lib/rich.jsx'
import s from './SectionHead.module.css'

/**
 * Section header: a numbered eyebrow ("02 — Services"), the title (*emphasis*
 * in the brand gradient) and an optional lede. `layout="split"` puts the lede
 * in a right-hand column; `"stack"` keeps everything in one column. Numbers
 * follow the visible sections, so hiding one renumbers the rest.
 */
export function SectionHead({ id, title, lede, badge, layout = 'split', children }) {
  const content = useContent()
  const n = visibleSections(content)
    .filter((sec) => sec.id !== 'top')
    .findIndex((sec) => sec.id === id)
  return (
    <Reveal as="header" className={s.head} data-layout={layout}>
      <div className={s.main}>
        <p className={s.eyebrow}>
          {n >= 0 && <span className={s.num}>{String(n + 1).padStart(2, '0')}</span>}
          <span className={s.rule} aria-hidden="true" />
          {badge}
        </p>
        <h2 className={s.title} id={`${id}-title`}>
          <Rich text={title} />
        </h2>
      </div>
      {(lede || children) && (
        <div className={s.side}>
          {lede && <p className={s.lede}>{lede}</p>}
          {children}
        </div>
      )}
    </Reveal>
  )
}
