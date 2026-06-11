import { useRef } from 'react'
import { SmartImage, SectionHeading, Reveal, ChevronDivider } from './ui'

const players = [
  {
    handle: 'PHANTOM',
    name: 'Eli Vance',
    role: 'Duelist · IGL',
    rating: '1.42',
    img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=700&q=80',
    accent: 'magenta',
  },
  {
    handle: 'KESTREL',
    name: 'Mina Cho',
    role: 'Mid Laner',
    rating: '1.38',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80',
    accent: 'cyan',
  },
  {
    handle: 'VOLT',
    name: 'Diego Reyes',
    role: 'Entry Fragger',
    rating: '1.51',
    img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=700&q=80',
    accent: 'magenta',
  },
  {
    handle: 'NOVA',
    name: 'Aisha Khan',
    role: 'Support · Sentinel',
    rating: '1.29',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=700&q=80',
    accent: 'cyan',
  },
]

function PlayerCard({ p, delay }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`
  }
  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateY(0)'
  }

  const ring = p.accent === 'cyan' ? 'hover:border-cyan/60 hover:shadow-glow-cyan' : 'hover:border-magenta/60 hover:shadow-glow'

  return (
    <Reveal delay={delay}>
      <article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={`group relative overflow-hidden border border-line bg-surface transition-[transform,border-color,box-shadow] duration-200 ease-out ${ring}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative h-80 overflow-hidden">
          <SmartImage
            src={p.img}
            alt={`${p.handle} player portrait`}
            className="h-full w-full"
            imgClassName="grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
          <span className="absolute left-4 top-4 font-mono text-xs uppercase tracking-widest text-mist">
            {p.role}
          </span>
          {/* Rating badge, slides up on hover */}
          <div className="absolute right-4 top-4 translate-y-[-4px] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="clip-tag bg-accent-gradient px-3 py-1.5 text-center">
              <div className="font-display text-sm font-bold leading-none text-void">{p.rating}</div>
              <div className="font-mono text-[8px] uppercase tracking-wider text-void/80">Rating</div>
            </div>
          </div>
        </div>
        <div className="relative p-6">
          <div className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
          <h3 className="font-display text-3xl font-bold uppercase leading-none">{p.handle}</h3>
          <p className="mt-1.5 font-mono text-xs uppercase tracking-widest text-mist">{p.name}</p>
        </div>
      </article>
    </Reveal>
  )
}

export default function Players() {
  return (
    <section id="roster" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="// Active roster" title="The" accent="starting five" />
          <Reveal delay={150}>
            <p className="max-w-xs text-sm text-mist">
              Hand-picked from open trials and academy ladders. Every seat earned, every
              round contested.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {players.map((p, i) => (
            <PlayerCard key={p.handle} p={p} delay={i * 110} />
          ))}
        </div>

        {/* Coach / bench strip */}
        <Reveal delay={120} className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-6 border border-line bg-surface/60 px-7 py-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-accent-gradient font-display text-lg font-bold text-void">
                C
              </div>
              <div>
                <div className="font-display text-lg font-bold uppercase">Coach · Marek Dvořák</div>
                <div className="font-mono text-xs uppercase tracking-widest text-mist">
                  3× Major-winning strategist
                </div>
              </div>
            </div>
            <a href="#cta" className="btn-ghost">
              View full org chart
            </a>
          </div>
        </Reveal>
      </div>
      <div className="container-x mt-24">
        <ChevronDivider />
      </div>
    </section>
  )
}
