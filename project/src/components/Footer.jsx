import { Home, Mail, Phone, MapPin, ArrowUp, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react'
import { navLinks } from '../data/content'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/5 bg-slate-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-slate-900">
                <Home className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold text-white">NYRA</span>
                <span className="text-[0.6rem] font-medium uppercase tracking-[0.35em] text-gold-300/80">Homes</span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Where architecture meets aspiration. Crafting luxury residences with trust, quality, and timeless design since 2001.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Facebook, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-gold-400/40 hover:bg-gold-400/10 hover:text-gold-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="text-sm text-slate-400 transition-colors hover:text-gold-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Reach Us</h4>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href="mailto:hello@nyrahomes.com" className="hover:text-gold-300">hello@nyrahomes.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href="tel:+919876543210" className="hover:text-gold-300">+91 98765 43210</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>12 Crescent Avenue, Bandra West,<br />Mumbai 400050, India</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Stay Updated</h4>
            <p className="mt-5 text-sm text-slate-400">Get notified about new launches and exclusive previews.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex items-center gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-gold-400/50 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-gradient-to-r from-gold-400 to-gold-600 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-transform hover:-translate-y-0.5"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} NYRA Homes. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-slate-500 transition-colors hover:text-gold-300">Privacy</a>
            <a href="#" className="text-sm text-slate-500 transition-colors hover:text-gold-300">Terms</a>
            <button
              onClick={scrollTop}
              aria-label="Back to top"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-gold-400/40 hover:bg-gold-400/10 hover:text-gold-300"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
