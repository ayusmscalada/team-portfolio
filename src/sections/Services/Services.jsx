import { ArrowUpRight } from '@/components/ph.jsx'
import { useContent } from '@/content/ContentContext.jsx'
import { SectionHead } from '@/components/SectionHead/SectionHead.jsx'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { Glyph } from '@/components/glyphs.jsx'
import s from './Services.module.css'

/** What the team offers: a sticky heading beside a list of numbered rows. */
export function Services() {
  const { services, team } = useContent()
  if (!services.items.length) return null

  return (
    <section id="services" className={s.section} aria-labelledby="services-title">
      <div className={`wrap ${s.layout}`}>
        <div className={s.aside}>
          <SectionHead id="services" badge="Services" title={services.title} lede={services.lede} layout="stack" />
          <a className="btn btn-ghost" href="#contact">
            {team.ctaSecondary || 'Start a project'} <ArrowUpRight size={15} weight="bold" />
          </a>
        </div>

        <ol className={s.list}>
          {services.items.map((it, i) => (
            <Reveal as="li" key={`${it.title}-${i}`} className={s.row} delay={(i % 3) * 60}>
              <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
              <div className={s.body}>
                <h3>
                  <span className={s.icon}>
                    <Glyph name={it.icon} size={20} />
                  </span>
                  {it.title}
                </h3>
                {it.description && <p className={s.desc}>{it.description}</p>}
                {it.tags?.length > 0 && (
                  <ul className={`chips ${s.tags}`}>
                    {it.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
