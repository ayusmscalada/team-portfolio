import { createElement } from 'react'
import { EnvelopeSimple, GithubLogo, LinkedinLogo, XLogo } from '@/components/ph.jsx'
import { Glyph } from '@/components/glyphs.jsx'

/** Line glyph as a component with the Phosphor-style `size` prop. */
const line = (name) => {
  const Icon = ({ size = 20, ...rest }) => createElement(Glyph, { name, size, ...rest })
  Icon.displayName = `Glyph(${name})`
  return Icon
}

/** Social / link icons by name, so content stays plain strings. */
export const socialIcons = {
  github: GithubLogo,
  linkedin: LinkedinLogo,
  x: XLogo,
  email: EnvelopeSimple,
  dribbble: line('dribbble'),
  instagram: line('instagram'),
  youtube: line('youtube'),
  website: line('globe'),
  // Older content used "writing" for a blog link.
  writing: line('globe'),
}

export const socialIcon = (name) => socialIcons[name] ?? socialIcons.website
