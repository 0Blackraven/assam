import { useLayoutEffect, useRef, useState } from 'react'
import { useAnimate } from 'framer-motion/mini'
import './welcome.css'

const sessionKey = 'assam:welcomed'
const ease = [0.76, 0, 0.24, 1] as const

export default function Welcome() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(sessionKey) === null
    } catch {
      return true
    }
  })
  const [scope, animate] = useAnimate<HTMLDialogElement>()
  const jaapi = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    if (!visible || !jaapi.current) return
    const dialog = scope.current
    const image = jaapi.current
    let disposed = false
    let ready = false
    let frame: number
    let timeout: number
    let animations: ReturnType<typeof animate>[] = []

    const finish = () => {
      if (!disposed) setVisible(false)
    }

    function syncVisibility() {
      window.clearTimeout(timeout)
      if (!ready && !document.hidden) {
        // Don't spend the image timeout while the tab is in the background.
        timeout = window.setTimeout(finish, 5000)
      }
      for (const animation of animations) {
        if (document.hidden && animation.state === 'running') animation.pause()
        if (!document.hidden && animation.state === 'paused') animation.play()
      }
    }

    async function play() {
      await image.decode()
      if (disposed) return
      ready = true
      window.clearTimeout(timeout)

      await new Promise<void>(resolve => {
        frame = requestAnimationFrame(() => resolve())
      })
      if (disposed) return
      const entrance = animate('.welcome-mark', { opacity: [0, 1] }, { duration: 0.4, ease })
      animations = [entrance]
      syncVisibility()
      await entrance.finished
      if (disposed) return

      // Start the hold only once the mark has actually faded in.
      const exit = { delay: 0.6, duration: 0.6, ease }
      const open = { delay: 1.1, duration: 1, ease }
      animations = [
        animate('.welcome-copy', { opacity: [1, 0] }, exit),
        animate('img', { transform: ['scale(1)', 'scale(0)'] }, exit),
        animate('.welcome-top', { transform: ['translateY(0)', 'translateY(calc(-100% - 1px))'] }, open),
        animate('.welcome-bottom', { transform: ['translateY(0)', 'translateY(calc(100% + 1px))'] }, open),
      ]
      syncVisibility()
      await Promise.all(animations.map(animation => animation.finished))
      if (disposed) return
      try {
        sessionStorage.setItem(sessionKey, '1')
      } catch {
        // Keep the welcome working when browser storage is blocked.
      }
    }

    dialog.showModal()
    document.addEventListener('visibilitychange', syncVisibility)
    syncVisibility()
    play().then(finish, finish)

    return () => {
      disposed = true
      document.removeEventListener('visibilitychange', syncVisibility)
      window.clearTimeout(timeout)
      cancelAnimationFrame(frame)
      animations.forEach(animation => animation.cancel())
      dialog.close()
    }
  }, [animate, scope, visible])

  if (!visible) return null

  return (
    <dialog className="welcome" ref={scope} aria-label="Welcome to Assam" onCancel={event => event.preventDefault()}>
      <div className="welcome-top" />
      <div className="welcome-bottom" />
      <div className="welcome-mark">
        <img ref={jaapi} src="/loaderJaapi.webp" width="1266" height="1243" alt="Assamese Jaapi" fetchPriority="high" />
        <div className="welcome-copy">
          <p lang="as">আদৰণি</p>
          <p>Welcome to Assam</p>
        </div>
      </div>
    </dialog>
  )
}
