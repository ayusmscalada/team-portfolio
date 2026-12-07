import { useRef } from 'react'
import { glyphNames } from '@/components/glyphs.jsx'
import { DeckManager, Group, ImageField, List, MemberPicker, Num, Row, Select, Tags, Text, Toggle, useEditor } from './fields.jsx'

const RICH = 'Wrap words in *asterisks* to show them in the brand gradient.'
const YEARS = 'Type {years} to insert the years since the team was founded, kept up to date automatically.'
const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** A unique id for a new item in `list`, based on `title`. */
function useUniqueId(list) {
  const ref = useRef(list)
  ref.current = list
  return (title, fallback) => {
    const base = slug(title) || fallback
    let id = base
    for (let n = 2; (ref.current ?? []).some((x) => x.id === id); n++) id = `${base}-${n}`
    return id
  }
}

const ACCENT_OPTIONS = [
  ['violet', 'Violet → cyan'],
  ['blue', 'Blue → purple'],
  ['emerald', 'Emerald → cyan'],
  ['coral', 'Coral → amber'],
  ['lime', 'Lime → cyan'],
  ['rose', 'Rose → purple'],
]

const SOCIAL_ICONS = [
  ['github', 'GitHub'],
  ['linkedin', 'LinkedIn'],
  ['x', 'X / Twitter'],
  ['dribbble', 'Dribbble'],
  ['instagram', 'Instagram'],
  ['youtube', 'YouTube'],
  ['website', 'Website'],
  ['email', 'Email'],
]

/* ---- Team & brand ------------------------------------------------------ */

export function TeamForm() {
  return (
    <>
      <Group title="Identity" hint="Your team name appears in the header, footer, browser tab and hero.">
        <Text path={['team', 'name']} label="Team name" placeholder="Lumen Labs" />
        <Row>
          <Text path={['team', 'eyebrow']} label="What you are" placeholder="Product engineering studio" hint="Short line used in the browser tab and footer." />
          <Text path={['team', 'monogram']} label="Logo letters" maxLength={3} hint="Empty = the team name's initials." />
        </Row>
        <ImageField path={['team', 'logo']} label="Logo image (optional)" hint="A square logo (PNG with transparency, or SVG exported to PNG). Replaces the logo letters everywhere." empty="No logo: the logo letters are shown" />
      </Group>
      <Group title="Brand colour" hint="Buttons, highlights and the background glow use this pair of colours, in both light and dark mode.">
        <Select path={['team', 'accent']} label="Accent" options={ACCENT_OPTIONS} />
      </Group>
      <Group title="Details">
        <Row>
          <Text path={['team', 'location']} label="Location" placeholder="Remote · Worldwide" />
          <Num path={['team', 'founded']} label="Year founded" min={1970} max={2100} hint="Used for {years}." />
        </Row>
      </Group>
      <Group title="Clients" hint="Names shown in the scrolling strip under the hero. Leave empty to hide the strip.">
        <Text path={['team', 'clientsLabel']} label="Strip label" placeholder="Trusted by teams at" />
        <Tags path={['team', 'clients']} label="Client names" />
      </Group>
    </>
  )
}

/* ---- Hero ---------------------------------------------------------------- */

export function HeroForm() {
  return (
    <>
      <Group title="Headline" hint="The first thing visitors read.">
        <Text path={['team', 'headline']} label="Headline" multiline rows={2} hint={RICH} />
        <Text path={['team', 'tagline']} label="Intro" multiline rows={3} hint={`Also used for search engines and link previews. ${RICH}`} />
      </Group>
      <Group title="Buttons">
        <Row>
          <Text path={['team', 'ctaSecondary']} label="Contact button (main)" placeholder="Start a project" />
          <Text path={['team', 'ctaPrimary']} label="Work button" placeholder="See our work" />
        </Row>
      </Group>
      <Group title="Availability" hint="When on, a green “live” badge with this message shows in the hero and the contact section.">
        <Toggle path={['team', 'availability', 'open']} label="Taking on new work" />
        <Text path={['team', 'availability', 'label']} label="Message" placeholder="Booking new projects for Q1 2027" />
      </Group>
    </>
  )
}

/* ---- About --------------------------------------------------------------- */

export function AboutForm() {
  return (
    <>
      <Group title="Story">
        <Text path={['about', 'title']} label="Section title" hint={RICH} />
        <Text path={['about', 'statement']} label="Opening statement" multiline rows={3} hint={RICH} />
        <List path={['about', 'paragraphs']} label="Paragraphs" hint={YEARS} newItem="" addLabel="Add paragraph" itemTitle={(p) => p.slice(0, 60)}>
          {(base) => <Text path={base} label="Paragraph" multiline rows={5} />}
        </List>
      </Group>
      <Group title="Numbers" hint="Big figures next to your story. Four work best.">
        <List path={['about', 'stats']} newItem={{ value: '', suffix: '', label: '' }} addLabel="Add number" itemTitle={(st) => st.label && `${st.value}${st.suffix ?? ''} ${st.label}`}>
          {(base) => (
            <>
              <Row>
                <Text path={[...base, 'value']} label="Number" placeholder="60" hint="Or {years}." />
                <Text path={[...base, 'suffix']} label="Suffix" placeholder="+, %, M+" />
              </Row>
              <Text path={[...base, 'label']} label="Label" />
            </>
          )}
        </List>
      </Group>
      <Group title="Values" hint="How you work, as short numbered points.">
        <List path={['about', 'values']} newItem={{ title: '', body: '' }} addLabel="Add value" itemTitle={(p) => p.title}>
          {(base) => (
            <>
              <Text path={[...base, 'title']} label="Title" />
              <Text path={[...base, 'body']} label="Text" multiline rows={2} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/* ---- Services ------------------------------------------------------------ */

const SERVICE_ICONS = glyphNames.filter((n) => !['dribbble', 'instagram', 'youtube', 'file', 'pin'].includes(n)).map((n) => [n, n[0].toUpperCase() + n.slice(1)])

export function ServicesForm() {
  return (
    <>
      <Group title="Section">
        <Text path={['services', 'title']} label="Title" hint={RICH} />
        <Text path={['services', 'lede']} label="Intro" multiline rows={2} />
      </Group>
      <Group title="Services" hint="One card each. Use the arrows to reorder. Remove them all to hide the section.">
        <List path={['services', 'items']} newItem={{ icon: 'zap', title: 'New service', description: '', tags: [] }} addLabel="Add service" itemTitle={(it) => it.title}>
          {(base) => (
            <>
              <Row>
                <Text path={[...base, 'title']} label="Title" />
                <Select path={[...base, 'icon']} label="Icon" options={SERVICE_ICONS} />
              </Row>
              <Text path={[...base, 'description']} label="Description" multiline rows={3} />
              <Tags path={[...base, 'tags']} label="Tags" hint="Tools, deliverables or highlights." />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/* ---- Team members ------------------------------------------------------ */

export function MembersForm() {
  const { draft } = useEditor()
  const uniqueId = useUniqueId(draft.members?.people)
  return (
    <>
      <Group title="Section">
        <Text path={['members', 'title']} label="Title" hint={RICH} />
        <Text path={['members', 'lede']} label="Intro" multiline rows={2} />
      </Group>
      <Group title="People" hint="Everyone shown on the site and in the hero orbit. Use the eye button to hide someone without deleting them, and the arrows to reorder.">
        <List
          path={['members', 'people']}
          newItem={() => ({ id: uniqueId('new member', 'member'), name: '', role: '', badge: '', location: '', photo: '', bio: '', skills: [], links: [] })}
          addLabel="Add person"
          hideable
          itemTitle={(m) => m.name && `${m.name}${m.role ? ` · ${m.role}` : ''}`}
        >
          {(base) => (
            <>
              <Toggle path={[...base, 'hidden']} label="Show on the site" invert />
              <Row>
                <Text path={[...base, 'name']} label="Name" />
                <Text path={[...base, 'role']} label="Role" placeholder="Lead Engineer" />
              </Row>
              <Row>
                <Text path={[...base, 'badge']} label="Badge (optional)" placeholder="Founder" />
                <Text path={[...base, 'location']} label="Location" placeholder="Berlin" />
              </Row>
              <ImageField path={[...base, 'photo']} label="Photo" hint="A square photo works best. Uploads are resized and converted to WebP." empty="No photo: initials are shown" />
              <Text path={[...base, 'bio']} label="Short bio" multiline rows={3} />
              <Tags path={[...base, 'skills']} label="Skills" />
              <List path={[...base, 'links']} label="Links" newItem={{ icon: 'linkedin', url: '' }} addLabel="Add link" itemTitle={(l) => l.url && `${l.icon} · ${l.url.replace(/^https?:\/\//, '')}`} defaultOpen>
                {(lb) => (
                  <Row>
                    <Select path={[...lb, 'icon']} label="Type" options={SOCIAL_ICONS} />
                    <Text path={[...lb, 'url']} label="URL" placeholder="https://…" />
                  </Row>
                )}
              </List>
              <Text path={[...base, 'id']} label="ID" hint="Links this person to projects. Must be unique; changing it removes them from projects they are ticked on." />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/* ---- Projects ------------------------------------------------------------ */

export function ProjectsForm() {
  const { draft } = useEditor()
  const uniqueId = useUniqueId(draft.projects)
  return (
    <>
      <Group title="Section">
        <Text path={['projectsIntro', 'title']} label="Title" hint={RICH} />
        <Text path={['projectsIntro', 'lede']} label="Intro" multiline rows={2} />
      </Group>
      <Group title="Projects" hint="Use the eye button to show or hide a project from visitors (hidden projects stay here). Use the arrows to reorder.">
        <List
          path={['projects']}
          newItem={() => ({
            id: uniqueId('new project', 'project'),
            title: 'New project',
            kicker: '',
            client: '',
            year: new Date().getFullYear(),
            role: '',
            members: [],
            stack: [],
            summary: '',
            metrics: [],
            caseStudy: [
              { heading: 'Problem', body: '' },
              { heading: 'Approach', body: '' },
              { heading: 'Outcome', body: '' },
            ],
            links: { live: '', repo: '' },
            image: '',
            hidden: true,
          })}
          addLabel="Add project"
          hideable
          itemTitle={(p) => p.title && `${p.title}${p.year ? ` · ${p.year}` : ''}`}
        >
          {(base) => (
            <>
              <Toggle path={[...base, 'hidden']} label="Show this project on the site" invert />
              <Row>
                <Text path={[...base, 'title']} label="Name" />
                <Num path={[...base, 'year']} label="Year" min={1990} max={2100} />
              </Row>
              <Row>
                <Text path={[...base, 'client']} label="Client" placeholder="Northwind" />
                <Text path={[...base, 'kicker']} label="One-line category" placeholder="Realtime logistics platform" />
              </Row>
              <Text path={[...base, 'role']} label="Our role" placeholder="Design, web & backend" />
              <MemberPicker path={[...base, 'members']} label="Built by" hint="Their avatars show on the card and in the case study." />
              <Text path={[...base, 'summary']} label="Summary" multiline rows={3} />
              <ImageField path={[...base, 'image']} label="Cover image" hint="Screenshots look best at 16:9. Uploads are resized and converted to WebP." />
              <Tags path={[...base, 'stack']} label="Tech stack" hint="The first six show on the card." />
              <Row>
                <Text path={[...base, 'links', 'live']} label="Live URL" type="url" placeholder="https://…" />
                <Text path={[...base, 'links', 'repo']} label="Source code URL" type="url" placeholder="https://github.com/…" />
              </Row>
              <List path={[...base, 'metrics']} label="Key metrics (first 3 on the card)" newItem={{ value: '', label: '' }} addLabel="Add metric" itemTitle={(m) => m.value && `${m.value} ${m.label}`} defaultOpen>
                {(mb) => (
                  <Row>
                    <Text path={[...mb, 'value']} label="Value" placeholder="−63%" />
                    <Text path={[...mb, 'label']} label="Label" placeholder="p95 latency" />
                  </Row>
                )}
              </List>
              <List path={[...base, 'caseStudy']} label="Case study" newItem={{ heading: '', body: '' }} addLabel="Add section" itemTitle={(c) => c.heading}>
                {(cb) => (
                  <>
                    <Text path={[...cb, 'heading']} label="Heading" />
                    <Text path={[...cb, 'body']} label="Text" multiline rows={4} />
                  </>
                )}
              </List>
              <Text path={[...base, 'id']} label="ID" hint="Used internally and for the generated cover pattern. Must be unique." />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/* ---- Journey ------------------------------------------------------------- */

export function JourneyForm() {
  return (
    <>
      <Group title="Section">
        <Text path={['journey', 'title']} label="Title" hint={RICH} />
        <Text path={['journey', 'lede']} label="Intro" multiline rows={2} />
      </Group>
      <Group title="Milestones" hint="Shown top to bottom on a timeline. Remove them all to hide the section.">
        <List path={['journey', 'milestones']} newItem={{ date: String(new Date().getFullYear()), title: '', body: '' }} addLabel="Add milestone" itemTitle={(m) => m.title && `${m.date} · ${m.title}`}>
          {(base) => (
            <>
              <Row>
                <Text path={[...base, 'date']} label="Date" placeholder="2024 or Mar 2024" />
                <Text path={[...base, 'title']} label="Title" />
              </Row>
              <Text path={[...base, 'body']} label="Text" multiline rows={2} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/* ---- Testimonials ------------------------------------------------------ */

export function TestimonialsForm() {
  return (
    <>
      <Group title="Section">
        <Text path={['testimonials', 'title']} label="Title" hint={RICH} />
      </Group>
      <Group title="Quotes" hint="Only publish real quotes you have permission to use. The starter quotes are placeholders: replace or hide them. With none visible, the section is hidden.">
        <List path={['testimonials', 'items']} newItem={{ quote: '', name: '', role: '', company: '', photo: '' }} addLabel="Add quote" hideable itemTitle={(t) => t.name && `${t.name}${t.company ? ` · ${t.company}` : ''}`}>
          {(base) => (
            <>
              <Toggle path={[...base, 'hidden']} label="Show on the site" invert />
              <Text path={[...base, 'quote']} label="Quote" multiline rows={4} />
              <Row>
                <Text path={[...base, 'name']} label="Name" />
                <Text path={[...base, 'role']} label="Role" placeholder="CTO" />
                <Text path={[...base, 'company']} label="Company" />
              </Row>
              <ImageField path={[...base, 'photo']} label="Photo (optional)" empty="No photo: initials are shown" />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/* ---- Contact ------------------------------------------------------------- */

export function ContactForm() {
  return (
    <>
      <Group title="Contact">
        <Text path={['team', 'email']} label="Team email" type="email" />
        <Text path={['contact', 'title']} label="Section title" hint={RICH} />
        <Text path={['contact', 'lede']} label="Intro" multiline rows={2} />
      </Group>
      <Group title="Team deck" hint="Upload a deck or one-pager and pick the one visitors can open. Your choice goes live when you save. Deleting a file removes it from storage.">
        <DeckManager />
      </Group>
      <Group title="Team links" hint="Shown in the contact section and the command menu.">
        <List path={['team', 'socials']} newItem={{ label: '', icon: 'github', url: '' }} addLabel="Add link" itemTitle={(so) => so.label}>
          {(base) => (
            <Row>
              <Text path={[...base, 'label']} label="Name" placeholder="GitHub" />
              <Select path={[...base, 'icon']} label="Icon" options={SOCIAL_ICONS} />
              <Text path={[...base, 'url']} label="URL" type="url" placeholder="https://…" />
            </Row>
          )}
        </List>
      </Group>
    </>
  )
}
