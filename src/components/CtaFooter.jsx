import React from 'react'
import Starfield from './Starfield'

const LEFT_LINKS = [
  { label: 'Solutions', target: '#unified-platform' },
  { label: 'Products', target: '#capabilities' },
  { label: 'Pricing', modal: 'pricing' },
]

const RIGHT_LINKS = [
  { label: 'Careers', modal: 'careers' },
  { label: 'Resources', target: '#foundation' },
  { label: 'Privacy & Policy', modal: 'privacy' },
]

export default function CtaFooter({ onOpenModal }) {
  const handleLinkClick = (item) => {
    if (item.modal) {
      onOpenModal(item.modal)
      return
    }
    const el = document.querySelector(item.target)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="relative overflow-hidden pt-16 pb-8 sm:pt-24">
      <Starfield />

      {/* Upward-sweeping Volumetric Blue Spotlight Beams */}
      <div
        aria-hidden="true"
        className="animate-beam-shimmer pointer-events-none absolute inset-x-0 bottom-0 h-[440px] bg-[radial-gradient(ellipse_65%_70%_at_50%_95%,rgba(79,88,255,0.42),rgba(46,58,232,0.14)_50%,transparent_78%)] blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 h-[340px] w-[260px] -translate-x-1/2 bg-gradient-to-t from-[#5E68FF]/35 via-[#434CF7]/15 to-transparent blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <span className="text-sm font-medium tracking-tight text-[#D5D8EB]">
          Resq.io
        </span>

        <h2 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-[54px]">
          Book Your Demo Today
        </h2>

        <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[#A1A5BB] sm:text-sm">
          Ready to streamline your incident management?
          <br />
          Schedule a call with our experts today
        </p>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenModal('demo')}
            className="cursor-pointer rounded-full bg-gradient-to-b from-[#5B65FC] to-[#3B44E8] px-7 py-3 text-sm font-medium text-white shadow-[0_0_38px_rgba(79,70,229,0.62),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
          >
            Book a demo
          </button>
        </div>

        {/* Footer Links Row */}
        <div className="mt-20 flex flex-col items-center justify-between gap-5 text-xs text-[#8D91A8] sm:mt-24 sm:flex-row">
          <div className="flex items-center gap-7">
            {LEFT_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item)}
                className="cursor-pointer transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-7">
            {RIGHT_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item)}
                className="cursor-pointer transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Frosted Bottom Dock Bar */}
        <div className="mt-7 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-3.5 backdrop-blur-md">
          <a
            href="#top"
            className="text-xs font-medium tracking-tight text-white/90 hover:text-white"
          >
            Resq.io
          </a>

          <div className="hidden items-center gap-7 text-xs text-[#6E728A] sm:flex">
            <button
              type="button"
              onClick={() => handleLinkClick(LEFT_LINKS[0])}
              className="cursor-pointer transition-colors hover:text-white/80"
            >
              Solutions
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(LEFT_LINKS[1])}
              className="cursor-pointer transition-colors hover:text-white/80"
            >
              Products
            </button>
            <span className="text-white/25">·</span>
            <span className="text-[11px] text-[#666A82]">
              © {new Date().getFullYear()} Resq.io
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="cursor-pointer text-xs font-medium text-white/80 transition-colors hover:text-white"
          >
            Log in
          </button>
        </div>
      </div>
    </footer>
  )
}
