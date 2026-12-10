import React from 'react'
import { Compass, Zap, Infinity as InfinityIcon, Orbit } from 'lucide-react'

const LOGOS = [
  { name: 'NETFLIX', type: 'wordmark' },
  { name: 'Trace', icon: Compass },
  { name: 'Recharge', icon: Zap },
  { name: 'Automation', icon: InfinityIcon },
  { name: 'Orbita', icon: Orbit },
]

export default function LogoStrip() {
  return (
    <section
      aria-label="Trusted teams"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:justify-between sm:gap-x-8">
        {LOGOS.map((logo) => {
          const Icon = logo.icon
          return (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-white/75 transition-opacity duration-200 hover:text-white"
            >
              {logo.type === 'wordmark' ? (
                <span className="text-base font-bold tracking-[0.14em] sm:text-lg">
                  {logo.name}
                </span>
              ) : (
                <>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-white/5">
                    <Icon className="h-3.5 w-3.5 text-white" strokeWidth={2.2} />
                  </span>
                  <span className="text-sm font-semibold tracking-tight sm:text-base">
                    {logo.name}
                  </span>
                </>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
