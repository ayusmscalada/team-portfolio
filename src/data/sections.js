/**
 * Page sections, in order. `id` is the URL hash (#team), `label` shows in
 * the top navigation and command menu, and `nav: false` keeps a section in
 * the command menu only. Sections with no visible items (for example no
 * testimonials) are left out of the page automatically.
 */
export const sections = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'team', label: 'Team' },
  { id: 'projects', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'testimonials', label: 'Testimonials', nav: false },
  { id: 'contact', label: 'Contact' },
]

export const sectionById = Object.fromEntries(sections.map((s) => [s.id, s]))

/** Sections that have something to show for this (resolved) content. */
export function visibleSections(c) {
  const empty = {
    services: !c.services.items.length,
    team: !c.members.people.length,
    projects: !c.projects.length,
    journey: !c.journey.milestones.length,
    testimonials: !c.testimonials.items.length,
  }
  return sections.filter((s) => !empty[s.id])
}
