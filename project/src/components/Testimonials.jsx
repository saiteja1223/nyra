import { useCallback, useEffect, useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export default function Testimonials() {
  const { ref, visible } = useReveal()
  const [active, setActive] = useState(0)
  const [perView, setPerView] = useState(1)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxIndex = Math.max(0, testimonials.length - perView)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setActive((i) => (i >= maxIndex ? 0 : i + 1)), 5000)
    return () => clearInterval(t)
  }, [paused, maxIndex])

  const go = useCallback((dir) => {
    setActive((i) => {
      const next = i + dir
      if (next < 0) return maxIndex
      if (next > maxIndex) return 0
      return next
    })
  }, [maxIndex])

  return (
    <section id="testimonials" className="relative overflow-hidden bg-slate-950 py-24 sm:py-32">
      {/* decorative glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">Our Clients</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Loved by Families Nationwide
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            The true measure of our work is in the words of those who call a NYRA home their own.
          </p>
        </div>

        <div
          className="mt-14 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${active * (100 / perView)}%)` }}
          >
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="shrink-0 px-3"
                style={{ width: `${100 / perView}%` }}
              >
                <figure className="flex h-full flex-col rounded-2xl border border-white/5 bg-slate-900/60 p-7 backdrop-blur-sm transition-all duration-300 hover:border-gold-400/20 hover:bg-slate-900/80 sm:p-8">
                  <Quote className="h-9 w-9 text-gold-400/70" />
                  <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-200">
                    "{t.quote}"
                  </blockquote>
                  <div className="mt-6 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < t.rating ? 'fill-gold-400 text-gold-400' : 'text-slate-600'}`}
                      />
                    ))}
                  </div>
                  <figcaption className="mt-5 flex items-center gap-4 border-t border-white/5 pt-5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-gold-400/40"
                      loading="lazy"
                    />
                    <div>
                      <div className="font-semibold text-white">{t.name}</div>
                      <div className="text-sm text-slate-400">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonials"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition-all hover:border-gold-400/40 hover:bg-gold-400/10 hover:text-gold-300"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-400 ${
                  i === active ? 'w-8 bg-gold-400' : 'w-2 bg-white/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonials"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition-all hover:border-gold-400/40 hover:bg-gold-400/10 hover:text-gold-300"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
