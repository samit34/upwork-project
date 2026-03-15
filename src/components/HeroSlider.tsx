'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Link from 'next/link'

const HERO_SLIDES = [
  {
    title: 'Reliable Healthcare & Transportation Services Across Europe',
    description:
      'We provide professional healthcare support and transportation services across Europe with a highly trained and dedicated team. Our mission is to deliver safe, reliable, and affordable services to individuals and organizations. With over 400 experienced employees and 24/7 availability, we ensure that our clients receive trusted support whenever they need it.',
    cta: ['Contact Us', 'Our Services'],
    gradient: 'from-slate-800 via-slate-700 to-slate-800',
  },
  {
    title: '24/7 Support When You Need It',
    description:
      'Our team works around the clock across Europe to deliver healthcare assistance and safe transportation. Whether you need patient care, elderly support, or reliable travel—we are here for you.',
    cta: ['Contact Us', 'Our Services'],
    gradient: 'from-primary-800 via-primary-700 to-primary-900',
  },
  {
    title: 'Government Certified & Trusted',
    description:
      'Based in Milan, Italy, we are a certified service provider committed to safety, transparency, and long-term relationships with our clients. Dependable services at minimal and transparent charges.',
    cta: ['Contact Us', 'Our Services'],
    gradient: 'from-teal-800 via-teal-700 to-slate-800',
  },
]

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 25 })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  )

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
  }, [emblaApi, onSelect])

  useEffect(() => {
    const interval = setInterval(() => {
      scrollNext()
    }, 5000)
    return () => clearInterval(interval)
  }, [scrollNext])

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {HERO_SLIDES.map((slide, i) => (
            <div
              key={i}
              className={`embla__slide min-w-0 flex-shrink-0 grow-0 basis-full bg-gradient-to-br ${slide.gradient} px-6 py-20 md:py-28 lg:py-36`}
            >
              <div className="mx-auto max-w-4xl text-center">
                <h1 className="mb-6 text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl">
                  {slide.title}
                </h1>
                <p className="mb-10 max-w-2xl mx-auto text-lg text-slate-200 md:text-xl">
                  {slide.description}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link
                    href="#contact"
                    className="rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100"
                  >
                    {slide.cta[0]}
                  </Link>
                  <Link
                    href="#services"
                    className="rounded-lg border-2 border-white px-6 py-3 font-semibold transition hover:bg-white/10"
                  >
                    {slide.cta[1]}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`h-2 w-2 rounded-full transition md:h-2.5 md:w-2.5 ${
              i === selectedIndex ? 'bg-white scale-125' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      <button
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
        aria-label="Previous slide"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition hover:bg-white/30"
        aria-label="Next slide"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  )
}
