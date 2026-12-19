import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { animateMini, scroll } from 'framer-motion/dom'
import { preload } from 'react-dom'

// Insets run clockwise from the top. The center takes 25% in landscape and 40% in portrait.
const photos = [
  {
    file: 'park.webp',
    alt: 'One-horned rhinoceros by the water in Kaziranga',
    zoom: 1,
    position: 'inset-0',
  },
  {
    file: 'bihu.webp',
    alt: 'Bihu celebrations in Assam',
    zoom: 7,
    position: 'inset-[12%_27.5%_62.5%_37.5%] pb-4 portrait:inset-[12%_6%_70%_30%] portrait:pb-2',
  },
  {
    file: 'rangGhar.webp',
    alt: 'Rang Ghar in Sivasagar',
    zoom: 8,
    position: 'inset-[18%_62.5%_37.5%_16%] pr-4 portrait:inset-[50%_70%_30%_4%] portrait:pr-2 portrait:pt-2',
  },
  {
    file: 'panimurWaterfall.webp',
    alt: 'Panimur waterfall',
    zoom: 5,
    position: 'inset-[37.5%_12%_37.5%_62.5%] pl-4 portrait:inset-[50%_4%_30%_70%] portrait:pl-2 portrait:pt-2',
  },
  {
    file: 'teaGarden.webp',
    alt: 'Tea gardens of Assam',
    zoom: 9,
    position: 'inset-[62.5%_58%_10%_12%] pt-4 portrait:inset-[70%_30%_12%_10%] portrait:pt-2',
  },
  {
    file: 'majuli.jpg',
    alt: 'Sunset reflected in the water on Majuli Island',
    zoom: 6,
    position: 'inset-[62.5%_35%_12%_42%] pt-4 pl-4 portrait:inset-[18%_70%_50%_4%] portrait:p-0 portrait:pr-2',
  },
  {
    file: 'culinary.webp',
    alt: 'Assamese cuisine',
    zoom: 7,
    position: 'inset-[62.5%_19%_16%_65%] pt-4 pl-4 portrait:inset-[30%_4%_50%_70%] portrait:pt-0 portrait:pl-2',
  },
]

const startLayout = {
  landscape: { x: 24, y: 0, size: 0.64, parkSize: 0.25 },
  portrait: { x: 0, y: 22, size: 0.68, parkSize: 0.4 },
}

export default function HeroCollage({ children }: { children?: ReactNode }) {
  for (const { file } of photos) {
    preload(`/collage/${file}`, { as: 'image' })
  }

  const container = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const target = container.current
    const composition = frame.current
    if (!target || !composition) return
    if (window.scrollY <= 0) target.scrollTop = 0

    const track = (element: HTMLElement, keyframes: Parameters<typeof animateMini>[1]) => {
      const animation = animateMini(element, keyframes, { ease: 'linear' })
      const detach = scroll(animation, { container: target })
      return () => {
        animation.cancel()
        detach()
      }
    }

    const orientation = window.matchMedia('(orientation: portrait)')
    const layers = composition.querySelectorAll<HTMLElement>('[data-zoom]')
    const cleanup: (() => void)[] = []

    // Use the same resolved transform before first paint and at scroll position zero.
    const zoom = (element: HTMLElement, from: string, to: string) => {
      element.style.transform = from
      cleanup.push(track(element, { transform: [from, to] }))
    }

    const applyLayout = () => {
      cleanup.splice(0).forEach(stop => stop())
      const { x, y, size, parkSize } = orientation.matches ? startLayout.portrait : startLayout.landscape
      zoom(composition, `translate(${x}%, ${y}%) scale(${size})`, 'translate(0%, 0%) scale(1)')
      layers.forEach(layer => {
        const end = Number(layer.dataset.zoom)
        zoom(layer, `scale(${end === 1 ? parkSize : 1})`, `scale(${end})`)
        const image = layer.querySelector<HTMLImageElement>('img[data-fade]')
        if (image) cleanup.push(track(image, { opacity: [1, 0.75, 0.25, 0, 0] }))
      })
    }
    applyLayout()
    orientation.addEventListener('change', applyLayout)

    // Let native scrolling chain to the page only at the end of the zoom.
    // On the way back, scroll the page to the top before zooming out.
    const atEnd = () => target.scrollHeight - target.clientHeight - target.scrollTop <= 1
    const syncZoom = () => {
      target.toggleAttribute('data-zooming', window.scrollY <= 0 && !atEnd())
    }
    const syncPage = () => {
      const onPage = window.scrollY > 0
      if (target.hasAttribute('data-on-page') === onPage) return
      target.toggleAttribute('data-on-page', onPage)
      if (onPage) target.scrollTop = target.scrollHeight
      syncZoom()
    }

    // The fixed header sits outside the native scroll area.
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || window.scrollY > 0 || target.contains(event.target as Node)) return
      if (document.querySelector('dialog[open]') || (event.deltaY > 0 && atEnd())) return
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? target.clientHeight : 1
      event.preventDefault()
      target.scrollTop += event.deltaY * unit
    }

    const keydown = (event: KeyboardEvent) => {
      if (event.target !== document.body || window.scrollY > 0 || event.ctrlKey || event.altKey || event.metaKey) return
      const page = target.clientHeight * 0.9
      const steps: Record<string, number> = {
        ArrowDown: 40, ArrowUp: -40, PageDown: page, PageUp: -page,
        ' ': event.shiftKey ? -page : page, Home: -target.scrollHeight, End: target.scrollHeight,
      }
      const step = steps[event.key]
      if (!step || (step > 0 && atEnd())) return
      event.preventDefault()
      target.scrollTop += step
    }

    const resize = new ResizeObserver(() => {
      if (window.scrollY > 0) target.scrollTop = target.scrollHeight
      syncZoom()
    })
    resize.observe(target)
    syncPage()
    syncZoom()
    target.addEventListener('scroll', syncZoom, { passive: true })
    window.addEventListener('scroll', syncPage, { passive: true })
    window.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('keydown', keydown)

    return () => {
      orientation.removeEventListener('change', applyLayout)
      cleanup.forEach(stop => stop())
      resize.disconnect()
      target.removeEventListener('scroll', syncZoom)
      window.removeEventListener('scroll', syncPage)
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('keydown', keydown)
      target.removeAttribute('data-zooming')
      target.removeAttribute('data-on-page')
    }
  }, [])

  return (
    <div
      ref={container}
      role="region"
      aria-label="Assam photo zoom"
      tabIndex={0}
      className="relative h-dvh overflow-y-auto scrollbar-none data-on-page:overflow-y-hidden"
    >
      <div className="sticky top-0 isolate h-dvh overflow-hidden">
        <div ref={frame} className="pointer-events-none absolute inset-0 -z-20">
          {photos.map(({ file, alt, zoom, position }) => (
            <div
              key={file}
              data-zoom={zoom}
              className="absolute inset-0"
            >
              <div className={`absolute ${position}`}>
                <img
                  src={`/collage/${file}`}
                  data-fade={file === 'park.webp' ? undefined : ''}
                  alt={alt}
                  draggable={false}
                  className={`h-full w-full object-cover ${zoom === 1 ? 'object-[14%_58%]' : ''}`}
                />
              </div>
            </div>
          ))}
        </div>
        {children && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-cream/95 via-cream/80 via-35% to-transparent to-60%
              mask-[linear-gradient(black_60%,transparent_90%)] portrait:bg-linear-to-b portrait:via-30% portrait:to-54%"
          />
        )}
        <div className="section-x absolute inset-x-0 top-24 landscape:top-1/2 landscape:-translate-y-1/2 [@media(max-height:640px)_and_(orientation:portrait)]:top-20">
          {children}
        </div>
      </div>
      <div aria-hidden="true" className="h-[200dvh]" />
    </div>
  )
}
