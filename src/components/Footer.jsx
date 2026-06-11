const columns = [
  {
    title: 'Compete',
    links: ['Open tryouts', 'Academy program', 'Schedule', 'Rankings'],
  },
  {
    title: 'Org',
    links: ['About VANTA', 'Roster', 'Careers', 'Press kit'],
  },
  {
    title: 'Fans',
    links: ['Watch live', 'Store', 'Newsletter', 'Discord'],
  },
]

const socials = ['Twitch', 'YouTube', 'X', 'Discord', 'TikTok']

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <svg className="h-8 w-8" viewBox="0 0 64 64" aria-hidden="true">
                <defs>
                  <linearGradient id="footg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FF2E63" />
                    <stop offset="1" stopColor="#2DE2E6" />
                  </linearGradient>
                </defs>
                <path d="M14 18 L32 46 L50 18 L42 18 L32 33 L22 18 Z" fill="url(#footg)" />
              </svg>
              <span className="font-display text-xl font-bold uppercase tracking-[0.25em]">
                Vanta
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm text-mist">
              A competitive esports organization built on relentless practice, sharp
              strategy, and a fanbase that never sits down.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#cta"
                  className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-mist transition-colors hover:border-magenta hover:text-ghost"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[10px] uppercase tracking-ultra text-cyan">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#cta"
                      className="text-sm text-mist transition-colors hover:text-ghost"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-widest text-mist">
            © 2026 VANTA Esports — Demo project
          </p>
          <div className="flex gap-6 font-mono text-[11px] uppercase tracking-widest text-mist">
            <a href="#top" className="transition-colors hover:text-ghost">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-ghost">
              Terms
            </a>
            <a href="#top" className="transition-colors hover:text-ghost">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
