import HeroSlider from '@/components/HeroSlider'
import ServicesSlider from '@/components/ServicesSlider'
import WhyChooseUs from '@/components/WhyChooseUs'
import AboutSection from '@/components/AboutSection'
import ServiceHighlightSlider from '@/components/ServiceHighlightSlider'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold text-slate-900">
            Healthcare & Transport
          </span>
          <nav className="flex gap-6 text-sm font-medium">
            <Link href="#services" className="text-slate-600 hover:text-slate-900">
              Services
            </Link>
            <Link href="#about" className="text-slate-600 hover:text-slate-900">
              About
            </Link>
            <Link href="#contact" className="rounded-lg bg-primary-600 px-4 py-2 text-white hover:bg-primary-700">
              Contact Us
            </Link>
          </nav>
        </div>
      </header>
      <HeroSlider />
      <ServicesSlider />
      <WhyChooseUs />
      <AboutSection />
      <ServiceHighlightSlider />
      <Footer />
    </main>
  )
}
