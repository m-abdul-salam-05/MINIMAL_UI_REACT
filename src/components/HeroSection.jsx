import React from 'react'
import Navbar from './Navbar'
import Starfield from './Starfield'
import DashboardPreview from './DashboardPreview'

export default function HeroSection({ onOpenModal }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-12 pt-1 sm:pb-16"
    >
      {/* Subtle Starry Sky + Volumetric Diagonal Blue Spotlight Beams */}
      <Starfield />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-32 h-[540px] w-[720px] -rotate-24 bg-[radial-gradient(ellipse_at_top_left,rgba(82,93,249,0.42),rgba(46,58,232,0.16)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 h-[420px] w-[760px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(67,76,247,0.22),transparent_70%)] blur-2xl"
      />

      <Navbar onOpenModal={onOpenModal} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-10 text-center sm:px-8 sm:pt-14">
        <h1 className="mx-auto max-w-2xl text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl md:text-[56px] md:leading-[1.08]">
          Act fast when
          <br />
          <span className="bg-gradient-to-b from-white via-white/95 to-[#8E94B8] bg-clip-text text-transparent">
            challenges arise
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#9A9EB3] sm:text-[15px]">
          Complete AI support for incidents, on-call scheduling, and status
          communication—tailored for modern teams.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenModal('demo')}
            className="cursor-pointer rounded-full bg-gradient-to-b from-[#555FFA] to-[#3B44E8] px-6 py-2.5 text-[13px] font-medium text-white shadow-[0_0_28px_rgba(67,76,247,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
          >
            Book a demo
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('trial')}
            className="cursor-pointer rounded-full border border-white/[0.15] bg-white/[0.04] px-6 py-2.5 text-[13px] font-medium text-white/90 backdrop-blur-sm transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] active:scale-[0.98]"
          >
            Try it free
          </button>
        </div>

        <div className="mx-auto mt-10 max-w-5xl sm:mt-12">
          <DashboardPreview />
        </div>
      </div>
    </section>
  )
}
