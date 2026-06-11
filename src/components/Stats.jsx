import { SmartImage, SectionHeading, Reveal, ChevronDivider } from './ui'
import { useCountUp } from '../hooks/useReveal'

const stats = [
  { target: 28, prefix: '', suffix: '', decimals: 0, label: 'Major titles', sub: 'Across 5 titles' },
  { target: 64, prefix: '$', suffix: 'M', decimals: 0, label: 'Prize won', sub: 'Lifetime earnings' },
  { target: 91.4, prefix: '', suffix: '%', decimals: 1, label: 'Series win rate', sub: 'Last 12 months' },
  { target: 12, prefix: '', suffix: 'M', decimals: 0, label: 'Fans worldwide', sub: 'Across platforms' },
]

const achievements = [
  { year: '2025', title: 'World Major Champions', detail: 'Defeated IRONCLAD 3–1 in Berlin' },
  { year: '2024', title: 'Triple Crown Season', detail: 'Swept all three regional circuits' },
  { year: '2024', title: 'Most Valuable Roster', detail: 'PHANTOM named Circuit MVP' },
  { year: '2023', title: 'Undefeated Group Stage', detail: '18–0 run through Worlds groups' },
]

function StatCard({ s, delay }) {
  const [ref, value] = useCountUp(s.target)
  const display = s.decimals ? value.toFixed(s.decimals) : Math.round(value)
  return (
    <Reveal delay={delay}>
      <div ref={ref} className="group relative overflow-hidden border border-line bg-surface p-7 transition-colors hover:border-gold/50">
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gold/10 blur-2xl transition-opacity group-hover:opacity-100" />
        <div className="relative font-display text-5xl font-bold tracking-tight text-ghost sm:text-6xl">
          {s.prefix}
          {display}
          <span className="text-gold">{s.suffix}</span>
        </div>
        <div className="relative mt-3 font-display text-sm font-semibold uppercase tracking-widest text-ghost">
          {s.label}
        </div>
        <div className="relative mt-1 font-mono text-[11px] uppercase tracking-wider text-mist">
          {s.sub}
        </div>
      </div>
    </Reveal>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="relative py-24 sm:py-32">
      {/* ambient gold wash for the achievements zone */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />
      <div className="container-x relative">
        <SectionHeading eyebrow="// Track record" title="Numbers that" accent="don't lie" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} s={s} delay={i * 110} />
          ))}
        </div>

        {/* Achievements timeline */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="flex items-center gap-3">
              <TrophyIcon />
              <h3 className="font-display text-3xl font-bold uppercase leading-none">
                Trophy <span className="gradient-text">cabinet</span>
              </h3>
            </div>
            <p className="mt-5 max-w-sm text-mist">
              Four seasons, one obsession: the lift. VANTA has turned every finals
              appearance since 2023 into a story worth replaying.
            </p>
            <div className="mt-8 relative overflow-hidden border border-line">
              <SmartImage
                src="https://images.unsplash.com/photo-1587095951604-b9d924a3fda0?auto=format&fit=crop&w=900&q=80"
                alt="VANTA on stage under arena lights"
                className="h-48 w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-gold">2025 · Berlin</div>
                <div className="font-display text-xl font-bold uppercase">World Champions</div>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="border border-line bg-surface p-5">
                <div className="font-display text-4xl font-bold text-gold">9</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-mist">
                  Finals appearances
                </div>
              </div>
              <div className="border border-line bg-surface p-5">
                <div className="font-display text-4xl font-bold text-gold">7</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-mist">
                  Trophies lifted
                </div>
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-magenta via-line to-cyan" />
            <div className="space-y-7">
              {achievements.map((a, i) => (
                <Reveal key={i} delay={i * 100}>
                  <div className="relative pl-9">
                    <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold bg-void" />
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold tracking-widest text-gold">
                        {a.year}
                      </span>
                      <h4 className="font-display text-xl font-bold uppercase leading-none">
                        {a.title}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-sm text-mist">{a.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="container-x mt-24">
        <ChevronDivider />
      </div>
    </section>
  )
}

function TrophyIcon() {
  return (
    <svg className="h-8 w-8 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 4h12v4a6 6 0 0 1-12 0V4Z" />
      <path d="M6 6H4a2 2 0 0 0 2 2M18 6h2a2 2 0 0 1-2 2" />
      <path d="M12 14v4M8 21h8M9 21v-3h6v3" />
    </svg>
  )
}
