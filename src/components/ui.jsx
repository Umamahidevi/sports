import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'

// Image that gracefully falls back to a branded gradient if the source fails,
// so the layout never breaks even on a flaky connection.
export function SmartImage({ src, alt, className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface2 via-surface to-void">
          <span className="font-display text-4xl tracking-ultra text-line">VANTA</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}

// Fade + rise wrapper triggered on scroll.
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}

// Recurring angled signature divider.
export function ChevronDivider() {
  return (
    <div className="relative h-px w-full" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <svg
        className="absolute left-1/2 top-0 h-4 w-8 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 32 16"
        fill="none"
      >
        <path d="M0 0 L16 14 L32 0" stroke="#FF2E63" strokeWidth="2" />
      </svg>
    </div>
  )
}

export function SectionHeading({ eyebrow, title, accent, align = 'left' }) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl md:text-6xl">
        {title} {accent && <span className="gradient-text">{accent}</span>}
      </h2>
    </Reveal>
  )
}
