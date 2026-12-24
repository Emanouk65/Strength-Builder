import { useEffect, useState } from 'react'

/**
 * Height in px of whatever covers the bottom of the layout viewport, which in
 * practice is the on-screen keyboard. 0 when it is closed.
 *
 * iOS does not shrink the layout viewport when the keyboard opens, so a
 * `position: fixed; bottom: …` element stays anchored to an edge that is now
 * behind the keyboard, and shows up mid-screen once the page pans. Add this
 * offset to `bottom` to keep such an element on the visible edge.
 */
export function useKeyboardOffset(): number {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const visual = typeof window !== 'undefined' ? window.visualViewport : null
    if (!visual) return
    const update = () => {
      const next = Math.max(0, Math.round(window.innerHeight - visual.height - visual.offsetTop))
      // Ignore a few px of browser-chrome jitter so the element doesn't twitch.
      setOffset(next < 40 ? 0 : next)
    }
    update()
    visual.addEventListener('resize', update)
    visual.addEventListener('scroll', update)
    return () => {
      visual.removeEventListener('resize', update)
      visual.removeEventListener('scroll', update)
    }
  }, [])

  return offset
}
