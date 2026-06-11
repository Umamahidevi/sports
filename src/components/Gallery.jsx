import { SmartImage, SectionHeading, Reveal, ChevronDivider } from './ui'

const shots = [
  {
    src: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1100&q=80',
    alt: 'Roaring esports crowd',
    caption: 'Sold-out arenas',
    eyebrow: 'Highlight',
    span: 'col-span-2 row-span-2',
    big: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1558008258-7ff8888b42b0?auto=format&fit=crop&w=700&q=80',
    alt: 'Team practising at PCs',
    caption: 'The bootcamp',
    delay: 80,
  },
  {
    src: 'https://images.unsplash.com/photo-1558008258-ec20a83db196?auto=format&fit=crop&w=700&q=80',
    alt: 'Players on controllers',
    caption: 'Clutch moments',
    delay: 160,
  },
  {
    src: 'https://images.unsplash.com/photo-1772587023179-d70e47f1acc0?auto=format&fit=crop&w=700&q=80',
    alt: 'Match on the big screen',
    caption: 'Main stage',
    delay: 80,
  },
  {
    src: 'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=700&q=80',
    alt: 'Audience on their feet',
    caption: 'Fans on their feet',
    delay: 160,
  },
  {
    src: 'https://images.unsplash.com/photo-1636036824578-d0d300a4effb?auto=format&fit=crop&w=700&q=80',
    alt: 'Gaming gear close-up',
    caption: 'Engineered to win',
    span: 'col-span-2 md:col-span-1',
    delay: 240,
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="// Gallery" title="Inside the" accent="arena" />
        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-3">
          {shots.map((s, i) => (
            <Reveal key={i} delay={s.delay || 0} as="figure" className={`group relative overflow-hidden border border-line ${s.span || ''}`}>
              <SmartImage
                src={s.src}
                alt={s.alt}
                className="h-full w-full"
                imgClassName="transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-4 right-4">
                {s.eyebrow && (
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">
                    {s.eyebrow}
                  </span>
                )}
                <div className={`font-display font-bold uppercase ${s.big ? 'text-2xl' : 'text-lg'}`}>
                  {s.caption}
                </div>
              </figcaption>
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
