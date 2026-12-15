import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { studioConfig } from './config/studioConfig'
import { StructuredData } from './components/StructuredData'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { MarqueeBand } from './components/MarqueeBand'
import { AboutSection } from './components/AboutSection'
import { ProgramsSection } from './components/ProgramsSection'
import { FacilitiesSection } from './components/FacilitiesSection'
import { MembershipSection } from './components/MembershipSection'
import { TrainersSection } from './components/TrainersSection'
import { BmiCalculatorSection } from './components/BmiCalculatorSection'
import { GallerySection } from './components/GallerySection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { FaqSection } from './components/FaqSection'
import { ContactLocationSection } from './components/ContactLocationSection'
import { Footer } from './components/Footer'
import { MobileStickyBar } from './components/MobileStickyBar'
import { EnquiryModal } from './components/EnquiryModal'
import { PrivacyModal } from './components/PrivacyModal'

export function App() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [selectedMembership, setSelectedMembership] = useState<string>('Quarterly')
  const [selectedGoal, setSelectedGoal] = useState<string>('')

  useEffect(() => {
    document.title = studioConfig.seo.title
    const canonicalUrl = studioConfig.seo.siteUrl
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)

    const robotsMeta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (robotsMeta) {
      robotsMeta.setAttribute(
        'content',
        studioConfig.seo.allowIndexing ? 'index, follow' : 'noindex, nofollow',
      )
    }
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const openEnquiryWith = (opts?: { membership?: string; goal?: string }) => {
    if (opts?.membership) setSelectedMembership(opts.membership)
    if (opts?.goal !== undefined) setSelectedGoal(opts.goal)
    setEnquiryModalOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <StructuredData />
      <div className="min-h-screen bg-[#080808] text-[#F5F5F0]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar onJoinClick={() => openEnquiryWith()} />

        <main id="main-content">
          <HeroSection
            onExploreMembership={() => scrollTo('membership')}
            onDiscoverStudio={() => scrollTo('about')}
          />

          <MarqueeBand />

          <AboutSection onExploreStudio={() => scrollTo('facilities')} />

          <ProgramsSection
            onSelectProgramForEnquiry={(programTitle) =>
              openEnquiryWith({ goal: programTitle })
            }
          />

          <FacilitiesSection />

          <MembershipSection
            onSelectPlan={(planName) => openEnquiryWith({ membership: planName })}
          />

          <TrainersSection
            onEnquireTrainer={(goal) => openEnquiryWith({ goal })}
          />

          <BmiCalculatorSection />

          <GallerySection />

          <TestimonialsSection />

          <FinalCtaSection
            onEnquireMembership={() => openEnquiryWith()}
            onVisitStudio={() => scrollTo('contact')}
          />

          <FaqSection />

          <ContactLocationSection
            preselectedMembership={selectedMembership}
            preselectedGoal={selectedGoal}
          />
        </main>

        <Footer
          onOpenPrivacy={() => setPrivacyOpen(true)}
          onSelectMembership={(planName) => openEnquiryWith({ membership: planName })}
        />

        <MobileStickyBar onJoinClick={() => openEnquiryWith()} />

        <EnquiryModal
          open={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          preselectedMembership={selectedMembership}
          preselectedGoal={selectedGoal}
        />

        <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      </div>
    </MotionConfig>
  )
}

export default App
