import Navbar from './components/navbar'
import ScrollReminder from './components/scrollReminder'
import Welcome from './components/welcome'
import Hero from './sections/hero'
import { credits, highlights } from './texts'

function App() {
  return (
    <>
      <Welcome />
      <Navbar />
      <ScrollReminder />
      <main>
        <Hero />
        <section id="destinations" className="page-wrap">
          <p className="eyebrow">For first-time visitors</p>
          <h2>Three stops in Assam</h2>
          <div className="grid gap-10 md:grid-cols-3 md:gap-6">
            {highlights.map(({ name, image, alt, description }) => (
              <article key={name}>
                <img src={image} alt={alt} loading="lazy" className="aspect-4/3 w-full rounded-2xl object-cover" />
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <aside className="mt-12 flex flex-col gap-2 rounded-2xl bg-olive p-6 text-cream md:flex-row md:gap-6">
            <strong className="shrink-0">Ferry tip</strong>
            <p>Heading to Majuli from Jorhat? Ask about the last return ferry at Nimati Ghat before you board, so you know how long you have on the island.</p>
          </aside>
        </section>
      </main>
      <footer id="contact" className="bg-forest text-cream">
        <div className="page-wrap">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2>Planning your trip?</h2>
            <a className="action" href="https://assamtourism.gov.in/Contact-Us.php">
              Contact Assam Tourism <span aria-hidden="true">↗</span>
            </a>
          </div>
          <details className="mt-8 text-sm">
            <summary className="cursor-pointer">Photo credits</summary>
            <p className="my-4">Wikimedia Commons photos resized or cropped for display.</p>
            {credits.map(([file, author, version]) => (
              <p key={file} className="mt-2">
                <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${file}`}>{author}</a>
                {' · '}
                <a className="underline" href={`https://creativecommons.org/licenses/by-sa/${version}/`}>CC BY-SA {version}</a>
              </p>
            ))}
          </details>
        </div>
      </footer>
    </>
  )
}

export default App
