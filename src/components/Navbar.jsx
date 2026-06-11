import { useEffect, useState } from 'react'

const links = [
  { label: 'Events', href: '#events' },
  { label: 'Roster', href: '#roster' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Stats', href: '#stats' },
  { label: 'Partners', href: '#partners' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-void/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-x flex h-20 items-center justify-between py-4">
        <a href="#top" className="group flex items-center gap-2.5">
          <svg className="h-8 w-8" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
              <linearGradient id="navg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FF2E63" />
                <stop offset="1" stopColor="#2DE2E6" />
              </linearGradient>
            </defs>
            <path d="M14 18 L32 46 L50 18 L42 18 L32 33 L22 18 Z" fill="url(#navg)" />
          </svg>
          <span className="font-display text-xl font-bold uppercase tracking-[0.25em] text-ghost">
            Vanta
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative font-mono text-xs uppercase tracking-widest text-mist transition-colors hover:text-ghost"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent-gradient transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a href="#cta" className="btn-primary hidden md:inline-flex">
          Join VANTA
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center border border-line text-ghost md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-5 bg-current transition-all ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 bg-current transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-5 bg-current transition-all ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-line bg-void/95 backdrop-blur-xl transition-[max-height] duration-300 md:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="container-x flex flex-col gap-1 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-lg uppercase tracking-wide text-mist transition-colors hover:text-magenta"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href="#cta" onClick={() => setOpen(false)} className="btn-primary w-full">
              Join VANTA
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
