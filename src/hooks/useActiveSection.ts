import { useEffect, useState } from 'react'

/** Tracks which section is currently under the sticky header. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const probe = window.scrollY + Math.min(window.innerHeight * 0.32, 220)
      let current = ''
      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        const top = element.offsetTop
        if (probe >= top && probe < top + element.offsetHeight) {
          current = id
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [ids])

  return active
}
