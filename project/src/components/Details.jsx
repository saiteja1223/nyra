import {react } from 'react'
import { MapPin, ArrowLeft } from 'lucide-react'
function Details(){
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
          <img
            src="../../public/images/1img1.jpeg"
            alt="Project"
            className="h-72 w-full rounded-2xl object-cover"
          />

          <img
            src="../../public/images/1img2.jpeg"
            alt="Project"
            className="h-72 w-full rounded-2xl object-cover"
          />
        </div>

        {/* Content */}
        <div className="px-6 pb-8">
          <h2 className="mb-6 text-center font-display text-3xl font-bold text-gold-400">
            Project Highlights
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-slate-800/70 p-4">
              ✨ <span className="font-semibold">Total Project Area:</span> 17
              Acres
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4">
              ✨ <span className="font-semibold">Total Villas:</span> 220 Premium
              Units
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4">
              ✨ <span className="font-semibold">Facing Options:</span> East &
              West Facing Villas
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4">
              ✨ <span className="font-semibold">Plot Sizes:</span> 180 Sq.
              Yards & 200 Sq. Yards
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4">
              ✨ <span className="font-semibold">Built-up Area:</span> 2,960 Sft
              – 3,690 Sft
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4">
              ✨ <span className="font-semibold">Grand Clubhouse:</span> 30,000
              Sft of Lifestyle Amenities
            </div>

            <div className="rounded-xl bg-slate-800/70 p-4 md:col-span-2">
              ✨ <span className="font-semibold">Approvals:</span> HMDA & RERA
              Approved
            </div>
          </div>
        </div>
      </div>
    </div>
  
        </>
    )
}
export default Details;