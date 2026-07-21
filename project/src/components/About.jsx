import { Award, Hammer, ShieldCheck, Leaf } from 'lucide-react'
import { stats } from '../data/content'
import { useReveal, useCountUp } from '../hooks/useReveal'

function StatItem({ stat, start }) {
  const value = useCountUp(stat.value, 2200, start)
  return (
    <div className="text-center">
      <div className="font-display text-3xl font-bold text-gold-gradient sm:text-4xl">
        {value.toLocaleString()}{stat.suffix}
      </div>
      <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400 sm:text-sm">{stat.label}</div>
    </div>
  )
}

const pillars = [
  { icon: ShieldCheck, title: 'Trust', text: 'Transparent dealings and on-time delivery, every single time.' },
  { icon: Hammer, title: 'Quality', text: 'Premium materials and craftsmanship that ages beautifully.' },
  { icon: Award, title: 'Architecture', text: 'Award-winning design rooted in context and light.' },
  { icon: Leaf, title: 'Sustainability', text: 'Green spaces and efficient systems woven into every plan.' },
]

export default function About() {
  const { ref, visible } = useReveal()

  return (
    <section id="about" className="relative bg-slate-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={ref} className={`grid gap-14 lg:grid-cols-2 lg:gap-20 reveal ${visible ? 'is-visible' : ''}`}>
          {/* Left: story */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">About NYRA Homes</span>
            <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Building more than homes — <span className="text-gold-gradient">building legacies.</span>
            </h3>
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
             At NYRA Homes, we believe a home is more than just a place to live—it's where memories are created and dreams come to life. We specialize in developing premium gated villa communities that offer exceptional design, modern amenities, and peaceful surroundings.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Our commitment to quality construction, transparent dealings, and customer satisfaction has made us a trusted name in the real estate industry. Every project is carefully planned to provide a perfect balance of luxury, convenience, and long-term value.</p>

            <div className="mt-10 grid grid-cols-2 gap-5 sm:gap-6">
              {pillars.map((p) => (
                <div key={p.title} className="group rounded-xl border border-white/5 bg-white/[0.03] p-5 transition-all duration-300 hover:border-gold-400/30 hover:bg-white/[0.06]">
                  <p.icon className="h-7 w-7 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-3 text-base font-semibold text-white">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{p.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-4 sm:space-y-5">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                  alt="Luxury interior"
                  className="aspect-[3/4] w-full rounded-2xl object-cover shadow-xl transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                />
                {/* <img
                  src="https://images.unsplash.com/photo-1600566942657-d6075f7e8d0f?auto=format&fit=crop&w=800&q=80"
                  alt="Modern facade"
                  className="aspect-square w-full rounded-2xl object-cover shadow-xl transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                /> */}
              </div>
              <div className="space-y-4 sm:space-y-5 pt-10 sm:pt-14">
                <img
                  src="https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=800&q=80"
                  alt="Pool terrace"
                  className="aspect-square w-full rounded-2xl object-cover shadow-xl transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1600573472556-e636c2acda88?auto=format&fit=crop&w=800&q=80"
                  alt="Stairwell"
                  className="aspect-[3/4] w-full rounded-2xl object-cover shadow-xl transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </div>
            {/* Floating accent */}
            {/* <div className="absolute -left-4 top-1/2 hidden -translate-y-1/2 rounded-2xl border border-gold-400/30 bg-slate-900/90 px-6 py-5 shadow-2xl backdrop-blur-md lg:block">
              <div className="font-display text-3xl font-bold text-gold-gradient">24+</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-300">Years of<br />Excellence</div>
            </div> */}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-10 sm:grid-cols-4 sm:px-10">
          {stats.map((s) => (
            <StatItem key={s.label} stat={s} start={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
