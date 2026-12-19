import { useEffect, useState } from 'react'

const idleDelay = 1000

export default function ScrollReminder() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let timer: number

    function reset() {
      window.clearTimeout(timer)
      setVisible(false)
      if (document.hidden) return

      timer = window.setTimeout(() => {
        const page = document.scrollingElement
        if (!page || document.querySelector('dialog[open]')) return
        const moreContent = page.scrollHeight - page.scrollTop > page.clientHeight + 1
        setVisible(moreContent)
      }, idleDelay)
    }

    // Capture also catches scrolling inside the hero's independent zoom area.
    const events = ['scroll', 'wheel', 'keydown', 'pointerdown', 'pointermove', 'resize'] as const
    for (const event of events) {
      window.addEventListener(event, reset, { capture: true, passive: true })
    }
    document.addEventListener('visibilitychange', reset)
    document.addEventListener('close', reset, true)
    reset()

    return () => {
      window.clearTimeout(timer)
      for (const event of events) window.removeEventListener(event, reset, true)
      document.removeEventListener('visibilitychange', reset)
      document.removeEventListener('close', reset, true)
    }
  }, [])

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 size-8 -translate-x-1/2
        ${visible ? 'opacity-100 motion-safe:transition-opacity motion-safe:duration-200' : 'opacity-0'}`}
    >
      <path d="M16 5v22m-9-9 9 9 9-9" className="stroke-olive" strokeWidth="2" />
      <path d="M16 5v22m-9-9 9 9 9-9" className="stroke-forest" strokeWidth="1" />
    </svg>
  )
}
