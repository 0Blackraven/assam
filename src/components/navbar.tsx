import { useLayoutEffect } from 'react'
import { useAnimate } from 'framer-motion/mini'
import Hamburger from './hamburger'
import NavbarLogo from './navbarLogo'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scope, animate] = useAnimate<HTMLElement>()

  useLayoutEffect(() => {
    const header = scope.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let floating = window.scrollY > 0
    let animation: ReturnType<typeof animate> | undefined

    function render(immediate: boolean) {
      const inset = floating ? '16px' : '0px'
      const styles = {
        transform: `translateY(${inset})`,
        marginLeft: inset,
        marginRight: inset,
        borderRadius: floating ? '24px' : '0px',
        boxShadow: `0 8px 24px rgb(40 54 24 / ${floating ? 0.14 : 0})`,
        backgroundColor: floating
          ? 'var(--color-cream)'
          : 'color-mix(in srgb, var(--color-cream), transparent)',
      }
      animation?.stop()
      if (immediate || reduced.matches) {
        Object.assign(header.style, styles)
      } else {
        animation = animate(header, styles, {
          duration: floating ? 0.32 : 0.24,
          ease: [0.23, 1, 0.32, 1],
        })
      }
    }

    function update() {
      const next = window.scrollY > 0
      if (next === floating) return
      floating = next
      render(false)
    }

    const sync = () => render(true)
    sync()
    reduced.addEventListener('change', sync)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      animation?.stop()
      reduced.removeEventListener('change', sync)
      window.removeEventListener('scroll', update)
    }
  }, [scope, animate])

  return (
    <header ref={scope} className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className={`flex h-16 items-center justify-between px-6 text-forest md:px-8 `}
      >
        <a href="#home" aria-label="Assam home">
          <NavbarLogo className="text-2xl" />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="py-4 text-sm font-medium transition-colors hover:text-olive">
              <span>{label}</span>
            </a>
          ))}
        </div>
        <Hamburger links={links} />
      </nav>
    </header>
  )
}


