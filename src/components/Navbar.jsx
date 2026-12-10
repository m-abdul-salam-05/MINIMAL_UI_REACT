import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Solutions', target: '#unified-platform' },
  { label: 'Products', target: '#capabilities' },
  { label: 'Pricing', modal: 'pricing' },
  { label: 'Careers', modal: 'careers' },
  { label: 'Resources', target: '#foundation' },
]

export default function Navbar({ onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (item) => {
    setMobileOpen(false)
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
    <header className="relative z-40 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="#top"
          className="text-lg font-semibold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          Resq.io
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className="cursor-pointer text-[13px] font-medium text-[#A2A5B9] transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="cursor-pointer rounded-full bg-gradient-to-b from-[#515AF8] to-[#3B44E8] px-5 py-2 text-[13px] font-medium text-white shadow-[0_0_20px_rgba(67,76,247,0.42),inset_0_1px_1px_rgba(255,255,255,0.28)] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            Log in
          </button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-white/85 transition-colors hover:bg-white/10 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mx-5 rounded-2xl border border-white/10 bg-[#0A0B14]/95 p-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#B8BBCF] transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <div className="mt-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenModal('login')
                }}
                className="w-full cursor-pointer rounded-full bg-gradient-to-b from-[#515AF8] to-[#3B44E8] px-5 py-2.5 text-center text-sm font-medium text-white shadow-[0_0_20px_rgba(67,76,247,0.38)]"
              >
                Log in
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
