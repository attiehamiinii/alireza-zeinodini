import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects, site } from '../data'

const encode = (data) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join('&')

export default function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 0.8], [0.7, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'read-request', ...data }),
      })
      if (!res.ok) throw new Error('bad response')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full border-b border-paper/25 bg-transparent py-3 text-base text-paper placeholder:text-paper/30 focus:border-amber focus:outline-none transition-colors'

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden px-6 pb-16 pt-32 sm:px-12 sm:pt-44">
      <motion.div style={{ scale, opacity }} className="mx-auto max-w-[1300px] origin-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Now accepting reads</p>
        <h2 className="mt-6 font-display text-[clamp(2.8rem,9vw,8.5rem)] font-light italic leading-[0.92] text-paper">
          Let&rsquo;s make something
          <br />
          <span className="not-italic font-semibold">worth watching.</span>
        </h2>
      </motion.div>

      <div className="mx-auto mt-20 grid max-w-[1300px] gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">Direct</p>
            <a
              href={`mailto:${site.email}`}
              data-cursor="Email"
              className="mt-2 inline-block font-display text-2xl text-paper underline decoration-amber decoration-2 underline-offset-8 transition-colors hover:text-amber sm:text-4xl"
            >
              {site.email}
            </a>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">Elsewhere</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="rounded-full border border-paper/25 px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-amber hover:text-amber"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-paper/50">
            Producers, managers, agents and directors: tell me which project caught your eye and I&rsquo;ll
            send the script, one-sheet and deck within two business days.
          </p>
        </div>

        <form
          name="read-request"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={onSubmit}
          className="space-y-7"
        >
          <input type="hidden" name="form-name" value="read-request" />
          <p className="hidden">
            <label>
              Don&rsquo;t fill this out: <input name="bot-field" />
            </label>
          </p>
          <div className="grid gap-7 sm:grid-cols-2">
            <input className={field} name="name" placeholder="Your name" required aria-label="Your name" />
            <input className={field} type="email" name="email" placeholder="Email" required aria-label="Email" />
          </div>
          <input className={field} name="company" placeholder="Company / role" aria-label="Company or role" />
          <select
            name="project"
            aria-label="Project"
            defaultValue=""
            className={`${field} appearance-none`}
          >
            <option value="" className="bg-ink">Which project? (optional)</option>
            {projects.map((p) => (
              <option key={p.id} value={p.title} className="bg-ink">
                {p.title}
              </option>
            ))}
            <option value="General" className="bg-ink">General / not sure yet</option>
          </select>
          <textarea
            className={`${field} min-h-28 resize-none`}
            name="message"
            rows={4}
            placeholder="A line or two about what you’re looking for"
            aria-label="Message"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            data-cursor="Send"
            className="group inline-flex items-center gap-4 rounded-full bg-amber px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.25em] text-ink transition-transform hover:scale-[1.03] disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send request'}
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </button>
          <p role="status" className="min-h-5 font-mono text-xs tracking-wide">
            {status === 'sent' && <span className="text-amber">Thank you — your note is in. Talk soon.</span>}
            {status === 'error' && (
              <span className="text-ember">
                Couldn&rsquo;t send that from here — please email me directly.
              </span>
            )}
          </p>
        </form>
      </div>

      <footer className="mx-auto mt-28 flex max-w-[1300px] flex-col items-start justify-between gap-4 border-t border-paper/10 pt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/40 sm:flex-row sm:items-center">
        <span>&copy; {new Date().getFullYear()} {site.name}</span>
        <span>All scripts protected &middot; Please don&rsquo;t distribute</span>
        <span>The End &#10022;</span>
      </footer>
    </section>
  )
}
