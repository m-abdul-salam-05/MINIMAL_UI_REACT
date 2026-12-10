import React, { useState } from 'react'

const FLOATING_TAGS = [
  {
    id: 'minute',
    label: 'Fix is a minute out',
    x: '24%',
    y: '22%',
    lineHeight: 54,
    delay: '0s',
  },
  {
    id: 'rhythm',
    label: 'Perfect rhythm',
    x: '72%',
    y: '34%',
    lineHeight: 72,
    delay: '1.2s',
  },
  {
    id: 'active',
    label: 'All systems active',
    x: '20%',
    y: '54%',
    lineHeight: 46,
    delay: '0.6s',
  },
  {
    id: 'mitigated',
    label: 'Mitigated',
    x: '68%',
    y: '68%',
    lineHeight: 60,
    delay: '1.8s',
  },
  {
    id: 'resolved',
    label: 'Incidents resolved',
    x: '30%',
    y: '83%',
    lineHeight: 42,
    delay: '2.4s',
    highlight: true,
  },
]

export default function IssuesEveryDaySection() {
  const [activeTag, setActiveTag] = useState('resolved')

  return (
    <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#090A13] p-7 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)] sm:p-10 md:p-12">
        {/* Deep cosmic blue right-side ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(67,76,247,0.34),transparent_68%)] blur-2xl"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl">
              Issues arise
              <br />
              every day
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9296AC]">
              Issues arise every day. Outages are inevitable, but with the right
              approach, chaos isn&apos;t.
            </p>
          </div>

          {/* Right Constellation + Suspended Status Tags */}
          <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/[0.05] bg-[#06070F]/70 sm:h-72 lg:col-span-7">
            {/* Constellation SVG network */}
            <svg
              aria-hidden="true"
              viewBox="0 0 520 280"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              preserveAspectRatio="none"
            >
              <g stroke="rgba(129,140,248,0.22)" strokeWidth="1">
                <line x1="80" y1="50" x2="210" y2="105" />
                <line x1="210" y1="105" x2="380" y2="75" />
                <line x1="210" y1="105" x2="155" y2="195" />
                <line x1="380" y1="75" x2="430" y2="185" />
                <line x1="155" y1="195" x2="335" y2="225" />
                <line x1="335" y1="225" x2="430" y2="185" />
              </g>
              {[
                [80, 50],
                [210, 105],
                [380, 75],
                [155, 195],
                [430, 185],
                [335, 225],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="2.2"
                  fill="#93C5FD"
                  opacity="0.7"
                />
              ))}
            </svg>

            {/* Suspended Glowing Pills */}
            {FLOATING_TAGS.map((tag) => {
              const isSelected = activeTag === tag.id
              return (
                <div
                  key={tag.id}
                  className="animate-float-subtle absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: tag.x,
                    top: tag.y,
                    animationDelay: tag.delay,
                  }}
                >
                  {/* Vertical drop thread above tag */}
                  <div
                    aria-hidden="true"
                    className="mx-auto w-px bg-gradient-to-b from-transparent via-indigo-400/40 to-indigo-400/75"
                    style={{ height: `${tag.lineHeight}px`, marginTop: `-${tag.lineHeight}px` }}
                  />
                  <button
                    type="button"
                    onClick={() => setActiveTag(tag.id)}
                    onMouseEnter={() => setActiveTag(tag.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-all duration-200 ${
                      isSelected
                        ? 'border-indigo-400/70 bg-[#2C35B8]/70 text-white shadow-[0_0_24px_rgba(79,70,229,0.55)]'
                        : 'border-white/[0.12] bg-[#131628]/85 text-[#B4B8CE] hover:border-indigo-400/45 hover:text-white'
                    }`}
                  >
                    {tag.label}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
