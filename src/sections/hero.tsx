import Button from '../components/button'
import HeroCollage from '../components/heroCollage'
import { mainTagline1, mainTagline2, secondaryTagline } from '../texts'

export default function Hero() {
  return (
    <section id="home" className="full-bleed text-olive">
      <HeroCollage>
        <div className="flex flex-col gap-8 landscape:w-1/2">
          <div className='space-y-2'>
            <h1 className="text-xl md:text-3xl lg:text-6xl">
              {mainTagline1} <span className="block">{mainTagline2}</span>
            </h1>
            <p className="text-balance lg:text-lg">{secondaryTagline}</p>
          </div>
          <Button
            variant="rounded"
            className="text-xl font-display font-normal"
            onClick={() => document.getElementById('destinations')?.scrollIntoView()}
          >
            Explore
          </Button>
        </div>
      </HeroCollage>
    </section>
  )
}
