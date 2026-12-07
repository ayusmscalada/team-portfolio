import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import bundled from '@/data/content.json'
import { API_BASE, fetchContent } from '@/lib/api.js'

/**
 * Site content (team, members, services, projects, …) is served by the
 * backend (/api/content, stored in Vercel Blob) and edited from the admin
 * page. main.jsx fetches it before the first render (started from index.html,
 * in parallel with the JS download); src/data/content.json is only the
 * fallback if the backend is unreachable or has nothing yet. Open pages pick
 * up saves by themselves (see the refresh below), tabs in the same browser
 * update at once (BroadcastChannel), and the admin preview frame updates per
 * keystroke.
 */
const ContentContext = createContext(null)

export const CONTENT_CHANNEL = 'portfolio-content'
export const DRAFT_MESSAGE = 'portfolio:draft'

export const ACCENTS = ['violet', 'blue', 'emerald', 'coral', 'lime', 'rose']

const isPreview = () => window.parent !== window && new URLSearchParams(location.search).has('preview')

/** True for anything this site can render: team content, or the older single-person content. */
export const isContent = (c) => !!(c && typeof c === 'object' && (c.team || c.profile) && Array.isArray(c.projects))

/**
 * Converts content saved by the earlier single-person version of this site
 * (top-level `profile`) into the team layout. Projects (and their uploaded
 * images) are kept; everything else starts from the bundled team content.
 * Team content is returned unchanged.
 */
export function migrate(raw) {
  if (!raw || raw.team) return raw
  if (!raw.profile) return raw
  const p = raw.profile
  return {
    ...structuredClone(bundled),
    team: {
      ...structuredClone(bundled.team),
      email: p.email || bundled.team.email,
      socials: Array.isArray(p.socials) && p.socials.length ? p.socials.map(({ label, icon, url }) => ({ label, icon, url })) : bundled.team.socials,
    },
    projectsIntro: raw.projectsIntro ?? bundled.projectsIntro,
    projects: (raw.projects ?? []).map((pr) => ({ client: '', members: [], ...pr })),
  }
}

const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')

/** Fills derived values: {years} placeholders, file URLs, monogram, lookups. */
export function resolveContent(input) {
  const raw = migrate(input)
  const team = raw.team ?? {}
  const now = new Date().getFullYear()
  const years = Math.max(1, now - (Number(team.founded) || now))
  const fill = (v) => {
    // Stored files are served by the backend at /api/files/…
    if (typeof v === 'string') return v.startsWith('/api/files/') ? API_BASE + v : v.replaceAll('{years}', String(years))
    if (Array.isArray(v)) return v.map(fill)
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]))
    return v
  }
  const c = fill(raw)
  const visible = (list) => (Array.isArray(list) ? list.filter((x) => x && !x.hidden) : [])

  c.team = { socials: [], clients: [], availability: {}, ...c.team }
  c.about = { paragraphs: [], stats: [], values: [], ...c.about }
  c.services = { items: [], ...c.services }
  c.journey = { milestones: [], ...c.journey }
  c.contact = { ...c.contact }
  c.projectsIntro = { ...c.projectsIntro }
  // Items switched off in the admin are not shown to visitors.
  c.projects = visible(c.projects)
  c.members = { ...c.members, people: visible(c.members?.people) }
  c.testimonials = { ...c.testimonials, items: visible(c.testimonials?.items) }

  c.teamName = team.name?.trim() || 'Our team'
  c.monogram = (team.monogram || initials(c.teamName) || '·').slice(0, 3).toUpperCase()
  c.memberById = Object.fromEntries(c.members.people.map((m) => [m.id, m]))
  // The visible members who worked on each project, in the order listed.
  c.projects = c.projects.map((p) => ({ ...p, crew: (Array.isArray(p.members) ? p.members : []).map((id) => c.memberById[id]).filter(Boolean) }))
  return c
}

export function ContentProvider({ initial, children }) {
  const [raw, setRaw] = useState(() => (isContent(initial) ? initial : bundled))

  useEffect(() => {
    // Admin preview frame: drafts arrive from the parent window.
    if (isPreview()) {
      const onMsg = (e) => {
        if (e.origin === location.origin && e.data?.type === DRAFT_MESSAGE) setRaw(e.data.content)
      }
      window.addEventListener('message', onMsg)
      window.parent.postMessage({ type: 'portfolio:ready' }, location.origin)
      return () => window.removeEventListener('message', onMsg)
    }

    let bc
    try {
      bc = new BroadcastChannel(CONTENT_CHANNEL)
      bc.onmessage = (e) => isContent(e.data) && setRaw(e.data)
    } catch {
      /* unsupported: fine */
    }

    // Admin saves reach open pages by themselves: re-check the backend when the
    // tab comes back into view and once a minute while it is visible. The page
    // only re-renders when the content actually changed.
    let last = JSON.stringify(isContent(initial) ? initial : null)
    const refresh = () => {
      if (document.visibilityState !== 'visible') return
      fetchContent().then((next) => {
        if (!isContent(next)) return
        const text = JSON.stringify(next)
        if (text === last) return
        last = text
        setRaw(next)
      })
    }
    const timer = setInterval(refresh, 60_000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      bc?.close()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  const content = useMemo(() => {
    try {
      return resolveContent(raw)
    } catch {
      return resolveContent(bundled)
    }
  }, [raw])

  const { teamName } = content
  const { eyebrow, accent } = content.team

  useEffect(() => {
    document.title = eyebrow ? `${teamName} - ${eyebrow}` : teamName
  }, [teamName, eyebrow])

  // The brand colour is chosen in the admin (Team → Brand colour).
  useEffect(() => {
    document.documentElement.dataset.accent = ACCENTS.includes(accent) ? accent : ACCENTS[0]
  }, [accent])

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}

export const useContent = () => useContext(ContentContext)
