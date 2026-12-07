import { useState } from 'react'
import { ArrowUpRight, GithubLogo } from '@/components/ph.jsx'
import { useContent } from '@/content/ContentContext.jsx'
import { AvatarStack } from '@/components/Avatar/Avatar.jsx'
import { Cover } from '@/components/Cover/Cover.jsx'
import { SectionHead } from '@/components/SectionHead/SectionHead.jsx'
import { Reveal } from '@/components/motion/Reveal.jsx'
import { ProjectSheet } from './ProjectSheet.jsx'
import s from './Projects.module.css'

const pad = (n) => String(n).padStart(2, '0')

/** Projects as large alternating rows: framed visual on one side, the story on the other. */
export function Projects() {
  const { projects, projectsIntro } = useContent()
  const [openId, setOpenId] = useState(null)
  const recordNo = (p) => pad(projects.indexOf(p) + 1)

  if (!projects.length) return null // every project is hidden in the admin

  return (
    <section id="projects" className={s.section} aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead id="projects" badge="Selected work" title={projectsIntro.title} lede={projectsIntro.lede} />

        <ol className={s.list}>
          {projects.map((p, i) => {
            const live = p.links?.live
            const repo = p.links?.repo
            return (
              <Reveal as="li" key={p.id} className={s.item}>
                <button type="button" className={s.visual} onClick={() => setOpenId(p.id)} aria-label={`Open case study: ${p.title}`} aria-haspopup="dialog">
                  <span className={s.frame}>
                    <Cover seed={p.id} image={p.image} alt="" className={s.cover} />
                  </span>
                  <span className={s.view} aria-hidden="true">
                    View case study <ArrowUpRight size={14} weight="bold" />
                  </span>
                </button>

                <div className={s.body}>
                  <p className={s.meta}>
                    <span className={s.index}>{pad(i + 1)}</span>
                    {[p.client, p.year].filter(Boolean).join(' · ')}
                  </p>
                  <h3 className={s.title}>{p.title}</h3>
                  {p.kicker && <p className={s.kicker}>{p.kicker}</p>}
                  <p className={s.summary}>{p.summary}</p>

                  {p.metrics?.length > 0 && (
                    <dl className={s.metrics}>
                      {p.metrics.slice(0, 3).map((m, k) => (
                        <div key={`${m.label}-${k}`}>
                          <dd>{m.value}</dd>
                          <dt>{m.label}</dt>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className={s.actions}>
                    <button type="button" className="btn btn-primary" onClick={() => setOpenId(p.id)} aria-haspopup="dialog">
                      Case study <ArrowUpRight size={14} weight="bold" />
                    </button>
                    {live && (
                      <a className={s.link} href={live} target="_blank" rel="noopener noreferrer">
                        Live site ↗
                      </a>
                    )}
                    {repo && (
                      <a className={s.link} href={repo} target="_blank" rel="noopener noreferrer">
                        <GithubLogo size={15} /> Code
                      </a>
                    )}
                  </div>

                  {(p.crew.length > 0 || p.stack?.length > 0) && (
                    <div className={s.foot}>
                      {p.crew.length > 0 && (
                        <span className={s.crew} title={`Built by ${p.crew.map((m) => m.name).join(', ')}`}>
                          <AvatarStack people={p.crew} max={4} size={28} />
                          <span>Built by {p.crew.map((m) => m.name.split(' ')[0]).join(', ')}</span>
                        </span>
                      )}
                      {p.stack?.length > 0 && <span className={s.stack}>{p.stack.slice(0, 4).join(' / ')}</span>}
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>

      <ProjectSheet project={projects.find((p) => p.id === openId) ?? null} list={projects} recordNo={recordNo} onNavigate={setOpenId} onClose={() => setOpenId(null)} />
    </section>
  )
}
