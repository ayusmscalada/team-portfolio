/**
 * Pointer spotlight for card grids: put `onPointerMove={spotlight}` on the
 * list and the `spot` class on each card. Sets --mx/--my on the card under
 * the pointer; base.css draws a soft accent glow there.
 */
export function spotlight(e) {
  if (e.pointerType === 'touch') return
  const card = e.target.closest?.('.spot')
  if (!card) return
  const r = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - r.left}px`)
  card.style.setProperty('--my', `${e.clientY - r.top}px`)
}
