import { useMemo, useState } from 'react'
import { Calendar, ArrowUpRight } from 'lucide-react'
import { completedProjects, completedCategories } from '../data/content'
import { useReveal } from '../hooks/useReveal'

function GalleryItem({ project, index }) {
  const { ref, visible } = useReveal()
  return (
    <article
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl shadow-xl reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="aspect-[4/5] w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

      {/* Hover overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-400/90 px-3 py-1 text-xs font-semibold text-slate-900 opacity-0 transition-all duration-500 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
          <Calendar className="h-3.5 w-3.5" />
          Completed {project.year}
        </span>
        <h3 className="font-display text-2xl font-bold text-white">{project.name}</h3>
        <div className="mt-1 flex items-center gap-2 text-sm text-slate-300">
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs font-medium uppercase tracking-wider">{project.category}</span>
          <span className="inline-flex items-center gap-1 text-gold-300 opacity-0 transition-all duration-500 group-hover:opacity-100">
            View case study <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Top corner accent */}
      <div className="absolute right-4 top-4 h-12 w-12 rounded-full border border-white/20 bg-slate-900/40 backdrop-blur-md transition-all duration-500 group-hover:bg-gold-400/90 group-hover:border-gold-400" />
    </article>
  )
}

export default function CompletedProjects() {
  const { ref: headerRef, visible: headerVisible } = useReveal()
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(
    () => (filter === 'All' ? completedProjects : completedProjects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="projects" className="relative bg-slate-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={headerRef} className={`mx-auto max-w-2xl text-center reveal ${headerVisible ? 'is-visible' : ''}`}>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">Projects Done</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Completed Landmarks
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            A portfolio of delivered dreams — homes and spaces that now hold thousands of lives.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {completedCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-slate-900 shadow-lg shadow-gold-600/25'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:border-gold-400/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <div key={filter} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <GalleryItem key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
