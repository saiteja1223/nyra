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

function Home() {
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
        <Route path="/details" element={<Details/>} />
        <Route path="*" element={<h1>404</h1>} />
      </Routes>
    </div>
  );
}