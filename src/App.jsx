import React, { useState } from 'react'
import HeroSection from './components/HeroSection'
import LogoStrip from './components/LogoStrip'
import IssuesEveryDaySection from './components/IssuesEveryDaySection'
import UnifiedPlatformSection from './components/UnifiedPlatformSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import FoundationSection from './components/FoundationSection'
import CtaFooter from './components/CtaFooter'
import ActionModal from './components/ActionModal'

export default function App() {
  const [modalType, setModalType] = useState(null)

  return (
    <div className="min-h-screen bg-[#040408] text-white">
      <main>
        <HeroSection onOpenModal={setModalType} />
        <LogoStrip />
        <IssuesEveryDaySection />
        <UnifiedPlatformSection />
        <CapabilitiesSection onOpenModal={setModalType} />
        <FoundationSection />
      </main>

      <CtaFooter onOpenModal={setModalType} />

      <ActionModal
        modalType={modalType}
        onClose={() => setModalType(null)}
        onSwitchModal={(next) => setModalType(next)}
      />
    </div>
  )
}
