'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

const SERVICES = [
  {
    title: 'Healthcare Services',
    description:
      'We provide professional healthcare assistance including home healthcare support, patient care services, elderly care, and medical transportation. Our trained healthcare professionals ensure the highest level of safety and comfort for our clients.',
    icon: '🏥',
  },
  {
    title: 'Transportation Services',
    description:
      'Our transportation services provide reliable and safe travel solutions across Europe. Whether it is medical transportation, personal transport, or scheduled travel, our experienced drivers ensure comfort and punctuality.',
    icon: '🚐',
  },
  {
    title: 'Support & Assistance Services',
    description:
      'We offer additional support services to help individuals and organizations manage daily needs efficiently. Our trained team works with professionalism and dedication to provide reliable assistance.',
    icon: '🤝',
  },
]

export default function ServicesSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    breakpoints: { 768: { slidesToScroll: 1 } },
  })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
  }, [emblaApi, onSelect])

  return (
    <section id="services" className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-4 text-center text-3xl font-bold text-slate-900 md:text-4xl">
          Our Services
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-slate-600">
          Professional healthcare, transportation, and support across Europe.
        </p>

        <div className="relative">
          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container -ml-4 flex">
              {SERVICES.map((service, i) => (
                <div
                  key={i}
                  className="embla__slide embla__slide--services min-w-0 flex-shrink-0 grow-0 pl-4 md:basis-1/3"
                >
                  <div className="h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                    <div className="mb-4 text-4xl">{service.icon}</div>
                    <h3 className="mb-3 text-xl font-semibold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="text-slate-600">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="absolute -left-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition disabled:opacity-40 md:-left-4"
            aria-label="Previous services"
          >
            <svg className="h-5 w-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="absolute -right-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-md transition disabled:opacity-40 md:-right-4"
            aria-label="Next services"
          >
            <svg className="h-5 w-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
