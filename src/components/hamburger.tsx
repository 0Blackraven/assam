import { useEffect, useRef } from 'react'

type Props = { links: readonly { label: string; href: string }[] }

export default function Hamburger({ links }: Props) {
  const drawer = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    const closeOnDesktop = () => {
      if (desktop.matches) drawer.current?.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => drawer.current?.showModal()}
        className="-mr-2 grid size-12 place-items-center rounded-full active:scale-95"
      >
        <svg aria-hidden="true" width="24" height="24" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M2 5h20M2 12h20M2 19h20" />
        </svg>
      </button>
      <dialog
        ref={drawer}
        aria-label="Navigation menu"
        className="nav-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(85vw,22rem)] bg-cream text-forest"
        onClick={event => {
          if (event.target === event.currentTarget) drawer.current?.close()
        }}
      >
        <div className="section-x min-h-full">
          <div className="flex h-16 items-center justify-end">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => drawer.current?.close()}
              className="-mr-2 grid size-12 place-items-center rounded-full active:scale-95"
            >
              <svg aria-hidden="true" width="24" height="24" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => drawer.current?.close()}
              className="block border-b border-forest/15 py-6 text-xl font-display"
            >
              {label}
            </a>
          ))}
        </div>
      </dialog>
    </div>
  )
}

