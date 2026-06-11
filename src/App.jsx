import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Tournaments from './components/Tournaments'
import Players from './components/Players'
import Gallery from './components/Gallery'
import Schedule from './components/Schedule'
import Stats from './components/Stats'
import Sponsors from './components/Sponsors'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="aurora-wrap" aria-hidden="true">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <Tournaments />
        <Players />
        <Gallery />
        <Schedule />
        <Stats />
        <Sponsors />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
