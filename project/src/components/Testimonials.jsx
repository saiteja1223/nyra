import { useReveal } from "../hooks/useReveal";

export default function Testimonials() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-slate-950 py-24 sm:py-32"
    >
      {/* Decorative Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          ref={ref}
          className={`mx-auto max-w-3xl text-center reveal ${
            visible ? "is-visible" : ""
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-yellow-400">
            Our Purpose
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Vision & Mission
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            We are committed to delivering trusted real estate solutions with
            honesty, transparency, and customer satisfaction at the heart of
            everything we do.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Vision Card */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-sm transition-all duration-300 hover:border-yellow-400/30 hover:shadow-xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400/10 text-3xl">
              👁️
            </div>

            <h3 className="text-2xl font-bold text-white">Our Vision</h3>

            <p className="mt-5 leading-8 text-slate-300">
              Our vision is to become one of the most trusted real estate
              partners by helping individuals and families find the right
              properties and achieve their dreams. We aim to build lasting
              relationships through integrity, transparency, and exceptional
              customer service.
            </p>
          </div>

          {/* Mission Card */}
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-sm transition-all duration-300 hover:border-emerald-400/30 hover:shadow-xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/10 text-3xl">
              🎯
            </div>

            <h3 className="text-2xl font-bold text-white">Our Mission</h3>

            <p className="mt-5 leading-8 text-slate-300">
              Our mission is to serve as the trusted bridge between property
              owners and buyers, making every transaction smooth and
              transparent. We also provide guidance and support for property
              construction, offering complete real estate solutions from
              purchasing land to building homes and investment properties.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}