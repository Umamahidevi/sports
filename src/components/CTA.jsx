import { useState } from 'react'
import { SmartImage, Reveal } from './ui'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <section id="cta" className="relative overflow-hidden py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0">
        <SmartImage
          src="https://images.unsplash.com/photo-1772587023179-d70e47f1acc0?auto=format&fit=crop&w=1800&q=80"
          alt="Players competing on the main stage"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-void/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/70 to-void/90" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid-lines [background-size:48px_48px] opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-magenta/15 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow">// Your move</p>
            <h2 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
              Think you've got <span className="gradient-text">what it takes?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-mist">
              Open tryouts run every season. Drop your tag, get scrim invites, early ticket
              access, and first call when academy slots open.
            </p>
          </Reveal>

          <Reveal delay={150}>
            {sent ? (
              <div className="mx-auto mt-10 max-w-md border border-cyan/50 bg-cyan/5 px-6 py-6">
                <div className="font-display text-2xl font-bold uppercase text-cyan">You're in.</div>
                <p className="mt-2 text-sm text-mist">
                  Check your inbox — scrim invites and the tryout brief are on the way.
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.gg"
                  aria-label="Email address"
                  className="flex-1 border border-line bg-void/70 px-5 py-3.5 font-mono text-sm text-ghost outline-none transition-colors placeholder:text-mist/60 focus:border-cyan"
                />
                <button type="submit" className="btn-primary">
                  Sign me up
                </button>
              </form>
            )}
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-widest text-mist">
              <span>✓ Free to enter</span>
              <span>✓ All regions welcome</span>
              <span>✓ No experience gate</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
