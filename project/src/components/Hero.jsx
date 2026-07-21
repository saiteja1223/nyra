import { useEffect, useState } from 'react'
import { Search, MapPin, Building2, CircleDot, ChevronDown, ArrowRight } from 'lucide-react'
import { locationTypes,propertyTypes, propertyStatuses } from '../data/content'

const slides = [
  'https://images.unsplash.com/photo-1600596542845-0d6c7d4e7c2e?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80',
]

function Select({ icon: Icon, label, options, value, onChange }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative flex-1 min-w-[12rem]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="flex w-full items-center gap-3 rounded-xl bg-white/5 px-4 py-3.5 text-left transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold-400/60"
      >
        <Icon className="h-5 w-5 shrink-0 text-gold-400" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.65rem] font-medium uppercase tracking-wider text-slate-400">{label}</span>
          <span className="truncate text-sm font-medium text-white">{value}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="absolute left-0 right-0 top-full z-20 mt-2 max-h-60 overflow-auto rounded-xl border border-white/10 bg-slate-800/95 p-1.5 shadow-2xl backdrop-blur-xl animate-slide-down">
          <li>
            <button
              type="button"
              onMouseDown={() => { onChange('Any'); setOpen(false) }}
              className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              Any
            </button>
          </li>
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onMouseDown={() => { onChange(opt); setOpen(false) }}
                className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Hero() {
  const [slide, setSlide] = useState(0)
  const [location, setLocation] = useState('Any')
  const [type, setType] = useState('Any')
  const [status, setStatus] = useState('Any')

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  const onSearch = (e) => {
    e.preventDefault()
    document.querySelector('#ongoing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      {/* Slides */}
      <div className="absolute inset-0">
        {slides.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={src}
              alt="Luxury architecture"
              className={`h-full w-full object-cover ${i === slide ? 'animate-ken-burns' : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/55 to-slate-950/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-slate-950/40" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pt-28 pb-36 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Crafted Living Since 2025
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-white animate-fade-up sm:text-5xl lg:text-7xl">
            Where Architecture
            <br />
            Meets <span className="text-gold-gradient">Aspiration</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 animate-fade-up sm:text-lg" style={{ animationDelay: '120ms' }}>
            NYRA Homes crafts residences where timeless design, uncompromising quality, and thoughtful spaces come together — homes that don't just shelter, but inspire.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '220ms' }}>
            <button
              onClick={() => document.querySelector('#ongoing')?.scrollIntoView({ behavior: 'smooth' })}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-xl shadow-gold-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-gold-600/40"
            >
              Explore Residences
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10"
            >
              View Completed Projects
            </button>
          </div>
        </div>

        {/* Search / filter bar */}
        <form
          onSubmit={onSearch}
          className="mt-14 w-full max-w-5xl animate-fade-up rounded-2xl border border-white/10 bg-slate-900/70 p-3 shadow-2xl backdrop-blur-xl sm:p-4"
          style={{ animationDelay: '320ms' }}
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* <div className="flex flex-1 items-center gap-3 rounded-xl bg-white/5 px-4 py-3.5 transition-colors hover:bg-white/10"> */}
              {/* <MapPin className="h-5 w-5 shrink-0 text-gold-400" /> */}
              {/* <input
                type="text"
                placeholder="Search by location..."
                className="w-full bg-transparent text-sm font-medium text-white placeholder:text-slate-400 focus:outline-none"
              /> */}
              <Select icon={MapPin} label="Location Type" options={locationTypes} value={location} onChange={setLocation} />
              {/* <Select label="Location Type" options={location} value={type} onChange={setLocation}></Select> */}
            {/* </div> */}
            <Select icon={Building2} label="Property Type" options={propertyTypes} value={type} onChange={setType} />
            <Select icon={CircleDot} label="Status" options={propertyStatuses} value={status} onChange={setStatus} />
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
              Search
            </button>
          </div>
        </form>

        {/* Slide indicators */}
        <div className="mt-10 flex items-center gap-2.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === slide ? 'w-10 bg-gold-400' : 'w-4 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <span className="h-2 w-1 rounded-full bg-gold-400 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
