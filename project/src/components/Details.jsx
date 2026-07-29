import {react } from 'react'
import { MapPin, ArrowLeft } from 'lucide-react'
import { useParams } from "react-router-dom";
import { projectsDetails } from '../data/content';
function Details(){
   const { id } = useParams();

  const details = projectsDetails.find((detail) => detail.id === id);
   console.log(details)
    return(
        <>
         <div
      
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-900 shadow-2xl"
      >
        {/* Close button */}
        <button
          className="absolute left-0 top-4 rounded-full p-0 text-gray-500 hover:text-red-400"
          onClick={() => window.history.back()}
        >
          <ArrowLeft className="h-10 w-10" strokeWidth={5} />
        </button>

        {/* Images */}
        <div className="grid gap-4 p-6 md:grid-cols-2">
          {details.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="Project"
              className="h-72 w-full rounded-2xl object-cover"
            />
          ))}
          
        </div>

        {/* Content */}
        <div className="px-6 pb-8">
          <h2 className="mb-6 text-center font-display text-3xl font-bold text-gold-400">
            Project Highlights
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {details.bulletpoints.map((bullet, index) => (
               <div className="rounded-xl bg-slate-800/70 p-4">
              ✨ <span className="font-semibold">{bullet}</span>
            </div>
              
            ))}
           
          </div>

        </div>
          <div>
            {details.paragraph}
          </div>
      </div>
    </div>
  
        </>
    )
}
export default Details;