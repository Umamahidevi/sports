import { SmartImage } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <SmartImage
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=2000&q=80"
          alt="Esports arena bathed in stage light"
          className="h-full w-full"
          imgClassName="brightness-125 saturate-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/65 to-void/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid-lines [background-size:48px_48px] opacity-20" />

      <div className="container-x relative flex min-h-[calc(100vh-5rem)] flex-col justify-center pb-28 pt-10">
        <div className="max-w-2xl">
          <div
            className="mb-8 inline-flex items-center gap-3 border border-line bg-void/40 px-4 py-2 opacity-0 backdrop-blur animate-riseIn"
            style={{ animationDelay: '0.05s' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-magenta opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-magenta" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-mist">
              Season 9 · Global Circuit live
            </span>
          </div>

          <h1
            className="font-display text-7xl font-bold uppercase leading-[0.9] tracking-tight opacity-0 animate-riseIn sm:text-8xl lg:text-9xl"
            style={{ animationDelay: '0.15s' }}
          >
            <span className="block">Built to</span>
            <span className="block gradient-text">dominate</span>
          </h1>

          <p
            className="mt-7 max-w-md text-lg leading-relaxed text-mist opacity-0 animate-riseIn"
            style={{ animationDelay: '0.3s' }}
          >
            A competitive esports organization fielding world-class rosters across five
            titles. Train, compete, and chase the trophy lift.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-4 opacity-0 animate-riseIn"
            style={{ animationDelay: '0.45s' }}
          >
            <a href="#cta" className="btn-primary">
              Try out for the roster
            </a>
            <a href="#schedule" className="btn-ghost">
              <PlayIcon /> Watch live
            </a>
          </div>

          <div
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 opacity-0 animate-riseIn"
            style={{ animationDelay: '0.6s' }}
          >
            {[
              ['28', 'Major titles'],
              ['#2', 'World ranking'],
              ['$64M', 'Prize earned'],
            ].map(([n, l], i, arr) => (
              <div key={l} className="flex items-center gap-x-8">
                <div>
                  <div className="font-display text-4xl font-bold leading-none">{n}</div>
                  <div className="mt-1.5 font-mono text-[10px] uppercase tracking-widest text-mist">
                    {l}
                  </div>
                </div>
                {i < arr.length - 1 && <span className="hidden h-9 w-px bg-line sm:block" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next-match ticker */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-line bg-void/60 backdrop-blur">
        <div className="container-x flex items-center justify-between gap-4 py-3.5 font-mono text-xs uppercase tracking-widest">
          <div className="flex items-center gap-2.5 text-mist">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-magenta" /> Next match
          </div>
          <div className="hidden items-center gap-2 text-ghost sm:flex">
            <span className="font-display font-bold">VANTA</span>
            <span className="text-magenta">vs</span>
            <span className="font-display font-bold text-mist">NOXUS</span>
            <span className="text-mist">· Grand Final · Berlin</span>
          </div>
          <div className="text-cyan">in 02:14:09</div>
        </div>
      </div>
    </section>
  )
}

function PlayIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}
