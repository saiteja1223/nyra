// import Navbar from './components/Navbar'
// import Hero from './components/Hero'
// import About from './components/About'
// import OngoingProjects from './components/OngoingProjects'
// import CompletedProjects from './components/CompletedProjects'
// import Testimonials from './components/Testimonials'
// import Contact from './components/Contact'
// import Footer from './components/Footer'

// export default function App() {
//   return (
//     <div className="min-h-screen bg-slate-900 text-slate-100">
//       <Navbar />
//       <main>
//         <Hero />
//         <About />
//        {/*  <OngoingProjects />
//         <CompletedProjects />
//         <Testimonials /> */}
//         <Contact />
//       </main>
//       {/* <Footer /> */}
//     </div>
//   )
// }
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import OngoingProjects from './components/OngoingProjects'
import CompletedProjects from './components/CompletedProjects'
import Contact from "./components/Contact";
import Testimonials from './components/Testimonials'
import Adminlogin from "../src/pages/Adminlogin";
import Details from "./components/Details";
import Details1 from "./components/Details1";
import { Phone } from 'lucide-react'

function Home() {
   const handleNav = (href) => {
   
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Testimonials />
        <OngoingProjects />
        {/* <CompletedProjects />  */}
        
        <Contact />
        <button
  onClick={() => handleNav("#contact")}
  className="fixed bottom-4 right-4 z-50 flex lg:hidden items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-4 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-1"
>
  <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
  Get in Touch
</button>
      </main>
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Adminlogin />} />
        <Route path="/details/:id" element={<Details/>} />
        <Route path="/details1" element={<Details1/>} />
        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </div>
  );
}