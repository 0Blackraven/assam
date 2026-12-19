import { useLayoutEffect } from 'react'
import { useAnimate } from 'framer-motion/mini'

const words = [
  { lang: 'as', text: 'অসম' },
  { lang: 'hi', text: 'असम' },
  { lang: 'en', text: 'ASSAM' },
]

const wordDuration = 3
const cycle = words.length * wordDuration

export default function NavbarLogo({ className = '' }: { className?: string }) {
  const [scope, animate] = useAnimate<HTMLSpanElement>()

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const letters = scope.current.querySelectorAll<HTMLSpanElement>('[data-letter]')
    const animations: ReturnType<typeof animate>[] = []

    function stop() {
      animations.forEach(animation => animation.cancel())
      animations.length = 0
    }

    function syncVisibility() {
      for (const animation of animations) {
        if (document.hidden) animation.pause()
        else animation.play()
      }
    }

    function start() {
      stop()
      letters.forEach(letter => {
        const word = Number(letter.dataset.word)
        const i = Number(letter.dataset.letter)
        letter.style.opacity = reduced.matches && word === 0 ? '1' : '0'
        if (reduced.matches) return

        // The rightmost letter enters last and leaves first.
        const enter = i * 0.1
        const exit = wordDuration - 0.24 - i * 0.08
        animations.push(animate(letter, {
          opacity: [0, 1, 1, 0, 0],
          transform: ['translateX(-4px)', 'translateX(0)', 'translateX(0)', 'translateX(-4px)', 'translateX(-4px)'],
        }, {
          delay: word * wordDuration + enter,
          duration: cycle,
          repeat: Infinity,
          times: [0, 0.24 / cycle, (exit - enter) / cycle, (exit + 0.18 - enter) / cycle, 1],
          ease: [[0.23, 1, 0.32, 1], 'linear', [0.77, 0, 0.175, 1], 'linear'],
        }))
      })
      syncVisibility()
    }

    start()
    reduced.addEventListener('change', start)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      stop()
      reduced.removeEventListener('change', start)
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [scope, animate])

  return (
    <span
      ref={scope}
      role="img"
      aria-label="Assam"
      className={`inline-grid whitespace-nowrap text-left font-display ${className}`}
    >
      {words.map(({ lang, text }, index) => (
        <span key={lang} lang={lang} aria-hidden="true" className="col-start-1 row-start-1">
          {Array.from(text, (letter, i) => (
            <span key={i} data-word={index} data-letter={i} className="inline-block opacity-0">
              {letter}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}
