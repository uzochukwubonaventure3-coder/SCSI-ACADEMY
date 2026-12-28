'use client'
import HeroSection from '@/components/sections/HeroSection'
import PhilosophySection from '@/components/sections/PhilosophySection'
import ServicesPreview from '@/components/sections/ServicesPreview'
import GalleryPreview from '@/components/sections/GalleryPreview'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import PartnershipSection from '@/components/sections/PartnershipSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <ServicesPreview />
      <GalleryPreview />
      <TestimonialsSection />
      <PartnershipSection />
    </>
  )
}
