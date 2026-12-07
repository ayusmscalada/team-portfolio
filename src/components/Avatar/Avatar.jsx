import { hashString } from '@/lib/hash.js'
import { cx } from '@/lib/cx.js'
import s from './Avatar.module.css'

const len = (v) => (typeof v === 'number' ? `${v}px` : v)

const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase() || '?'

/**
 * A person's photo, or their initials on a gradient picked from their name
 * (stable, so the same person always gets the same colours).
 */
export function Avatar({ name, photo, size = 40, className, title }) {
  const hue = hashString(name || '?') % 360
  return (
    <span
      className={cx(s.avatar, className)}
      style={{ '--size': len(size), '--h': hue }}
      title={title}
      aria-hidden={title ? undefined : true}
    >
      {photo ? <img src={photo} alt="" loading="lazy" /> : initials(name)}
    </span>
  )
}

/** Overlapping row of avatars, with a +N chip when there are more than `max`. */
export function AvatarStack({ people, max = 5, size = 32, className }) {
  const shown = people.slice(0, max)
  const more = people.length - shown.length
  return (
    <span className={cx(s.stack, className)} style={{ '--size': len(size) }}>
      {shown.map((p) => (
        <Avatar key={p.id ?? p.name} name={p.name} photo={p.photo} size={size} title={p.name} />
      ))}
      {more > 0 && <span className={s.more}>+{more}</span>}
    </span>
  )
}
