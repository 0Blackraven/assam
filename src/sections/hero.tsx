import Button from '../components/button'
import HeroCollage from '../components/heroCollage'
import { mainTagline1, mainTagline2, secondaryTagline } from '../texts'

export default function Hero() {
  return (
    <section id="home" className="-mx-6 text-olive">
      <HeroCollage>
        <div className="flex flex-col gap-6 landscape:w-1/2 landscape:pr-6">
          <div>
            <h1 className="text-xl font-bold md:text-3xl lg:text-6xl">
              {mainTagline1} <span className="block">{mainTagline2}</span>
            </h1>
            <p className="mt-4 text-balance px-2 lg:text-lg">{secondaryTagline}</p>
          </div>
          <Button
            variant="rounded"
            className="text-xl"
            onClick={() => document.getElementById('destinations')?.scrollIntoView()}
          >
            Explore
          </Button>
        </div>
      </HeroCollage>
    </section>
  )
}
