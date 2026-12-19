import Navbar from './components/navbar'
import ScrollReminder from './components/scrollReminder'
import Welcome from './components/welcome'
import ContactUs from './sections/contactUs'
import Hero from './sections/hero'
import Destinations from './sections/destinations'

function App() {
  return (
    <>
      <Welcome />
      <Navbar />
      <ScrollReminder />
      <main>
        <Hero />
        <Destinations />
      </main>
      <ContactUs/>
    </>
  )
}

export default App
