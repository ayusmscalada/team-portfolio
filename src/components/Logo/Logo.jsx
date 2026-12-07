import { useContent } from '@/content/ContentContext.jsx'
import { cx } from '@/lib/cx.js'
import s from './Logo.module.css'

/**
 * The team's logo: the uploaded logo image when there is one (Team → Logo in
 * the admin), otherwise the logo letters on a brand-gradient tile. `size` is
 * pixels or any CSS length.
 */
export function Logo({ size = 36, className, label }) {
  const { team, monogram } = useContent()
  const ratio = monogram.length > 2 ? 0.3 : monogram.length > 1 ? 0.38 : 0.5
  return (
    <span
      className={cx(s.logo, team.logo && s.image, className)}
      style={{ '--size': typeof size === 'number' ? `${size}px` : size, '--ratio': ratio }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {team.logo ? <img src={team.logo} alt="" /> : monogram}
    </span>
  )
}
