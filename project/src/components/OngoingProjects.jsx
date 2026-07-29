import { MapPin, ArrowRight, Ruler, LayoutGrid , X } from 'lucide-react'
import { ongoingProjects } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import { useState } from "react";
import { Link, useNavigate} from "react-router-dom";



function ProjectCard({ project, index }) {
  const { ref, visible } = useReveal()
  const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate(); 
  function  handelDetailsRoute(id){
    console.log(id,"event")
    console.log("clicked")
    navigate(`/details/${id}`)

  }
  return (
    <article
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-800/40 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold-400/30 hover:shadow-2xl hover:shadow-black/40 reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-gold-400/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-900 backdrop-blur-sm">
          {project.tag}
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900/70 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-gold-400" />
          {project.location}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover:text-gold-300">{project.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{project.units}</p>

        <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5"><Ruler className="h-4 w-4 text-gold-400" />{project.area}</span>
          <span className="inline-flex items-center gap-1.5"><LayoutGrid className="h-4 w-4 text-gold-400" />{project.tag}</span>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-slate-400">Construction Progress</span>
            <span className="text-gold-300">{project.progress}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-400 to-gold-600 transition-all duration-1000 ease-out"
              style={{ width: visible ? `${project.progress}%` : '0%' }}
            />
          </div>
        </div>

        <button  onClick={()=>handelDetailsRoute(project.id)}  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-gold-400/40 hover:bg-gold-400/10 hover:text-gold-300 group-hover:border-gold-400/30">
          View Details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      <>
  
</>
    </article>
    
  
  )
}

export default function OngoingProjects() {
  const { ref, visible } = useReveal()
  return (
    <section id="ongoing" className="relative bg-slate-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">Currently Building</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ongoing Projects
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            Residences taking shape across India's most sought-after addresses — each one a promise in progress.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {ongoingProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
            
          ))}
       
        </div>
      </div>
    </section>
  )
}
