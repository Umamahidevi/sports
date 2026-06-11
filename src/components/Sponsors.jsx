import { SectionHeading, Reveal, ChevronDivider } from './ui'

const marquee = [
  'HYPERION',
  'NOVA GEAR',
  'PULSE ENERGY',
  'CIRCUIT BANK',
  'AXIOM',
  'VECTOR',
  'ZEN PERIPHERALS',
  'OVERCLOCK',
]

const tiers = [
  {
    label: 'Title partner',
    items: [{ name: 'HYPERION', note: 'Official hardware' }],
  },
  {
    label: 'Premier partners',
    items: [
      { name: 'PULSE', note: 'Energy' },
      { name: 'AXIOM', note: 'Apparel' },
      { name: 'VECTOR', note: 'Connectivity' },
    ],
  },
  {
    label: 'Official partners',
    items: [
      { name: 'NOVA GEAR', note: 'Peripherals' },
      { name: 'CIRCUIT BANK', note: 'Finance' },
      { name: 'OVERCLOCK', note: 'Cooling' },
      { name: 'ZEN', note: 'Audio' },
    ],
  },
]

export default function Sponsors() {
  return (
    <section id="partners" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="// Backed by" title="Our" accent="partners" align="center" />
      </div>

      {/* Infinite marquee */}
      <div className="relative mt-12 overflow-hidden border-y border-line py-6">
        <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-void to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-void to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-16">
          {[...marquee, ...marquee].map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-display text-2xl font-bold uppercase tracking-widest text-mist/60 transition-colors hover:text-ghost"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* Tiered grid */}
      <div className="container-x mt-14 space-y-10">
        {tiers.map((tier, ti) => (
          <Reveal key={tier.label} delay={ti * 100}>
            <div>
              <div className="mb-4 flex items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-ultra text-cyan">
                  {tier.label}
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <div
                className={`grid gap-px overflow-hidden border border-line bg-line ${
                  tier.items.length === 1
                    ? 'grid-cols-1'
                    : tier.items.length <= 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {tier.items.map((it) => (
                  <div
                    key={it.name}
                    className="group flex flex-col items-center justify-center gap-1.5 bg-void/80 px-6 py-10 transition-colors hover:bg-surface"
                  >
                    <span className="font-display text-2xl font-bold uppercase tracking-wide text-mist transition-colors group-hover:text-ghost sm:text-3xl">
                      {it.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-mist/70">
                      {it.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="container-x mt-16 text-center">
        <Reveal>
          <a href="#cta" className="btn-ghost">
            Become a partner
          </a>
        </Reveal>
      </div>
      <div className="container-x mt-24">
        <ChevronDivider />
      </div>
    </section>
  )
}
