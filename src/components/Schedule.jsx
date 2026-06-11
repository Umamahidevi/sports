import { SectionHeading, Reveal, ChevronDivider } from './ui'

const matches = [
  {
    day: 'FRI',
    date: 'Jul 12',
    time: '18:00 CET',
    game: 'Valorant',
    opp: 'NOXUS',
    event: 'Invitational · Semis',
    state: 'upcoming',
  },
  {
    day: 'SAT',
    date: 'Jul 13',
    time: '20:30 CET',
    game: 'CS2',
    opp: 'IRONCLAD',
    event: 'World Major · Group A',
    state: 'live',
  },
  {
    day: 'SUN',
    date: 'Jul 14',
    time: '17:00 CET',
    game: 'League',
    opp: 'SOLSTICE',
    event: 'Circuit · Quarterfinal',
    state: 'upcoming',
  },
  {
    day: 'TUE',
    date: 'Jul 16',
    time: '19:00 CET',
    game: 'Apex',
    opp: 'RIFT GG',
    event: 'Apex Clash · Round 2',
    state: 'upcoming',
  },
  {
    day: 'WED',
    date: 'Jul 10',
    time: 'Final',
    game: 'CS2',
    opp: 'ZENITH',
    event: 'Qualifier · Won 2–0',
    state: 'won',
  },
]

const stateStyles = {
  live: { label: 'Live now', cls: 'bg-magenta text-void', dot: true },
  upcoming: { label: 'Upcoming', cls: 'border border-line text-mist', dot: false },
  won: { label: 'Win', cls: 'border border-cyan/50 text-cyan', dot: false },
}

export default function Schedule() {
  return (
    <section id="schedule" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="// Fixtures" title="Match" accent="schedule" />

        <div className="mt-12 overflow-hidden border border-line">
          {matches.map((m, i) => {
            const s = stateStyles[m.state]
            return (
              <Reveal key={i} delay={i * 80}>
                <div
                  className={`group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line px-5 py-5 transition-colors last:border-b-0 hover:bg-surface sm:grid-cols-[80px_1fr_auto_auto] sm:gap-6 sm:px-7 ${
                    m.state === 'live' ? 'bg-magenta/[0.06]' : ''
                  }`}
                >
                  {/* Date block */}
                  <div className="text-center">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-mist">
                      {m.day}
                    </div>
                    <div className="font-display text-xl font-bold leading-none text-ghost">
                      {m.date}
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-cyan">{m.time}</div>
                  </div>

                  {/* Matchup */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-bold uppercase text-ghost sm:text-xl">
                        VANTA
                      </span>
                      <span className="font-display text-sm text-magenta">VS</span>
                      <span className="truncate font-display text-lg font-bold uppercase text-mist transition-colors group-hover:text-ghost sm:text-xl">
                        {m.opp}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-mist">
                      <span className="text-cyan">{m.game}</span> · {m.event}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="hidden sm:block">
                    <span
                      className={`clip-tag inline-flex items-center gap-2 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest ${s.cls}`}
                    >
                      {s.dot && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-void" />
                      )}
                      {s.label}
                    </span>
                  </div>

                  {/* Action */}
                  <a
                    href="#cta"
                    className="font-mono text-xs uppercase tracking-widest text-mist transition-colors hover:text-cyan"
                  >
                    {m.state === 'won' ? 'VOD →' : 'Remind →'}
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120} className="mt-6 text-center sm:text-left">
          <a href="#cta" className="btn-ghost">
            Sync to calendar
          </a>
        </Reveal>
      </div>
      <div className="container-x mt-24">
        <ChevronDivider />
      </div>
    </section>
  )
}
