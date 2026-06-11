import { SmartImage, SectionHeading, Reveal, ChevronDivider } from './ui'

const events = [
  {
    title: 'Vanta Invitational',
    game: 'Valorant',
    date: 'Jul 12–14',
    location: 'Berlin Arena',
    prize: '$2.0M',
    status: 'Live',
    img: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Circuit Showdown',
    game: 'League of Legends',
    date: 'Aug 02–09',
    location: 'Seoul Dome',
    prize: '$3.5M',
    status: 'Open',
    img: 'https://images.unsplash.com/photo-1767455471543-055dbc6c6700?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Apex Clash',
    game: 'Apex Legends',
    date: 'Sep 20',
    location: 'Austin LAN',
    prize: '$1.2M',
    status: 'Open',
    img: 'https://images.unsplash.com/photo-1636036824578-d0d300a4effb?auto=format&fit=crop&w=900&q=80',
  },
]

export default function Tournaments() {
  return (
    <section id="events" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="// Event highlights" title="Tournaments" accent="on deck" />
          <Reveal delay={150}>
            <a href="#schedule" className="btn-ghost">
              Full calendar
            </a>
          </Reveal>
        </div>

        {/* Featured event */}
        <Reveal delay={100} className="mt-12">
          <div className="group relative grid overflow-hidden border border-line bg-surface lg:grid-cols-2">
            <SmartImage
              src="https://images.unsplash.com/photo-1587095951604-b9d924a3fda0?auto=format&fit=crop&w=1400&q=80"
              alt="Packed esports arena under stage lights"
              className="h-72 lg:h-auto"
              imgClassName="brightness-125 saturate-[1.1] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/10 to-transparent lg:bg-gradient-to-r lg:from-surface/40 lg:via-transparent" />
            <div className="relative flex flex-col justify-center gap-5 p-8 sm:p-12">
              <div className="flex items-center gap-3">
                <span className="clip-tag bg-magenta px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-void">
                  Featured · CS2
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-cyan">
                  Group stage live
                </span>
              </div>
              <h3 className="font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
                World Major <span className="gradient-text">Finals</span>
              </h3>
              <p className="max-w-md text-mist">
                Sixteen of the planet's sharpest squads. One trophy. VANTA enters seeded
                second and hunting the title on home turf.
              </p>
              <div className="flex flex-wrap gap-8 pt-2">
                {[
                  ['Prize pool', '$5.0M'],
                  ['Teams', '16'],
                  ['Venue', 'Berlin'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div className="font-display text-2xl font-bold text-ghost">{v}</div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-mist">
                      {k}
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <a href="#cta" className="btn-primary">
                  Get tickets
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Event grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 120}>
              <article className="group relative h-full overflow-hidden border border-line bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:border-magenta/60 hover:shadow-glow">
                <div className="relative h-44 overflow-hidden">
                  <SmartImage
                    src={e.img}
                    alt={`${e.title} promo art`}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  <span
                    className={`absolute right-3 top-3 clip-tag px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${
                      e.status === 'Live'
                        ? 'bg-magenta text-void'
                        : 'border border-cyan/50 bg-void/70 text-cyan'
                    }`}
                  >
                    {e.status}
                  </span>
                </div>
                <div className="p-6">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                    {e.game}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-none">
                    {e.title}
                  </h3>
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                    <div>
                      <div className="text-ghost">{e.date}</div>
                      <div className="font-mono text-[11px] text-mist">{e.location}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-xl font-bold text-gold">{e.prize}</div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-mist">
                        Prize
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="container-x mt-24">
        <ChevronDivider />
      </div>
    </section>
  )
}
