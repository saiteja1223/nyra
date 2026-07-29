import { useState,useRef } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useReveal } from '../hooks/useReveal'
import emailjs from '@emailjs/browser';

const contactInfo = [
  { icon: Mail, label: 'Email Us', value: 'info@nyrashomes.com', href: 'mailto:info@nyrashomes.com' },
  { icon: Phone, label: 'Call Us', value: '+91 97302 13904', href: 'tel:+919730213904' },
  { icon: MapPin, label: 'Visit Us', value: 'PragathiNagar, Hyderabad, Telanagana ', href: '#contact' },
]

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
]

const initialForm = { name: '', email: '', phone: '', message: '' }

export default function Contact() {
  const { ref, visible } = useReveal()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
   const form1 = useRef();

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!form.email.trim()) e.email = 'Please enter your email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address'
    if (!form.message.trim()) e.message = 'Please tell us how we can help'
    else if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters'
    return e
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const eMap = validate()
    setErrors(eMap)
    if (Object.keys(eMap).length > 0) return

    setStatus('loading')
    try {
      // const { error } = await supabase.from('contact_messages').insert({
      //   name: form.name.trim(),
      //   email: form.email.trim(),
      //   phone: form.phone.trim() || null,
      //   message: form.message.trim(),
      // })
       await emailjs.sendForm(
      'service_o0ga4ij',
      'template_wgc66ya',
       form1.current,
      'yCn_eaVlC0lBTNmA8'
      ).then((result) => {
      console.log(result.text);
      alert("Email sent");
      setForm(initialForm)
       setTimeout(() => {
      setStatus("idle");
    }, 5000);
    }, (error) => {
      alert("Email not sent");
      console.log(error.text);
    });
    } catch (err) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 6000)
    }
    //   if (error) throw error
    //   setStatus('success')
    //   setForm(initialForm)
    //   setTimeout(() => setStatus('idle'), 6000)
    // } catch (err) {
    //   setStatus('error')
    //   setTimeout(() => setStatus('idle'), 6000)
    }
  

  const fieldClass = (name) =>
    `w-full rounded-xl border bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 ${
      errors[name]
        ? 'border-red-400/60 focus:ring-red-400/40'
        : 'border-white/10 focus:border-gold-400/50 focus:ring-gold-400/30'
    }`

  return (
    <section id="contact" className="relative bg-slate-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">Get in Touch</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Let's Find Your Future Home
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            Have a question or want to schedule a private viewing? Our team responds within 24 hours.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: info */}
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/5 bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-8 sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">Contact Information</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Reach out through any channel below — we'd love to hear from you.
              </p>

              <ul className="mt-8 space-y-6">
                {contactInfo.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      className="group flex items-start gap-4"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold-400/20 bg-gold-400/10 text-gold-400 transition-all duration-300 group-hover:scale-105 group-hover:bg-gold-400 group-hover:text-slate-900">
                        <c.icon className="h-5 w-5" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{c.label}</span>
                        <span className="mt-0.5 text-base font-medium text-white transition-colors group-hover:text-gold-300">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Follow Us</div>
              <div className="mt-4 flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/40 hover:bg-gold-400/10 hover:text-gold-300"
                  >
                    <s.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-8 sm:p-10">
            <form onSubmit={onSubmit} ref={form1} noValidate className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Name"
                  className={fieldClass('name')}
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="Email"
                    className={fieldClass('email')}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-200">Phone <span className="text-slate-500">(optional)</span></label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="Phone Number"
                    className={fieldClass('phone')}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell us about your dream home..."
                  className={`${fieldClass('message')} resize-none`}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-4 text-sm font-semibold text-slate-900 shadow-lg shadow-gold-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {status === 'loading' && (<><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>)}
                {status === 'success' && (<><CheckCircle2 className="h-4 w-4" /> Message Sent!</>)}
                {status === 'idle' && (<><Send className="h-4 w-4 transition-transform group-hover:translate-x-1" /> Send Message</>)}
                {status === 'error' && (<>Please try again</>)}
              </button>

              {status === 'success' && (
                <p className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300 animate-fade-in">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Thank you! Our team will reach out within 24 hours.
                </p>
              )}
              {status === 'error' && (
                <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300 animate-fade-in">
                  Something went wrong. Please try again or email us directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
