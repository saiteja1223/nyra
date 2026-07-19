import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import OngoingProjects from './components/OngoingProjects'
import CompletedProjects from './components/CompletedProjects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        {/* <About />
        <OngoingProjects />
        <CompletedProjects />
        <Testimonials /> */}
        <Contact />
      </main>
      {/* <Footer /> */}
    </div>
  )
}
