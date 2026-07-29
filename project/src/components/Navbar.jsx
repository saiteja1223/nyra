import { useEffect, useState } from 'react'
import { Menu, X, Home, Phone } from 'lucide-react'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive('#' + entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-2xl shadow-black/40' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNav('#home') }} className="group flex items-center gap-3">
            {/* <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-slate-900 shadow-lg shadow-gold-600/20 transition-transform duration-300 group-hover:scale-105">
              <Home className="h-5 w-5" strokeWidth={2.4} />
            </span> */}
            <span  className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-slate-900 shadow-lg shadow-gold-600/20 transition-transform duration-300 group-hover:scale-105">
                <img src='../.././NyraHomes.png' ></img>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-wide text-white">NYRA</span>
              <span className="text-[0.6rem] font-medium uppercase tracking-[0.35em] text-gold-300/80">Homes</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active === link.href ? 'text-gold-300' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-4 right-4 -bottom-0.5 h-px origin-left bg-gold-400 transition-transform duration-300 ${
                      active === link.href ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <button
              onClick={() => handleNav('#contact')}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-gold-600/25 transition-all duration-300 hover:shadow-xl hover:shadow-gold-600/40 hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Get in Touch
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden grid h-11 w-11 place-items-center rounded-lg text-slate-100 transition-colors hover:bg-white/10"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-400 ease-out ${
          open ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass border-t border-white/10 px-5 py-6">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <li key={link.href} style={{ animationDelay: `${i * 50}ms` }}>
                <a
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href) }}
                  className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                    active === link.href ? 'bg-gold-400/10 text-gold-300' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {/* <button
            onClick={() => handleNav('#contact')}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg"
          >
            <Phone className="h-4 w-4" /> Get in Touch
          </button> */}
        </div>
      </div>
    </header>
    
  )
}
