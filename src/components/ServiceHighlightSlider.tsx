'use client'

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

const HIGHLIGHTS = [
  {
    title: 'Professional Healthcare Support',
    description:
      'Providing trained healthcare professionals to assist patients and elderly individuals.',
    icon: '🩺',
  },
  {
    title: 'Reliable Transportation Services',
    description:
      'Safe and comfortable transportation services available across Europe.',
    icon: '🚗',
  },
  {
    title: '24/7 Dedicated Support',
    description:
      'Our team works day and night to ensure our clients always receive reliable assistance.',
    icon: '⏰',
  },
]

export default function ServiceHighlightSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    breakpoints: { 768: { slidesToScroll: 1 } },
  })
  const [selectedIndex, setSelectedIndex] = useState(0)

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
      emblaApi?.scrollNext()
    }, 4000)
    return () => clearInterval(interval)
  }, [emblaApi])

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 md:text-4xl">
          Service Highlights
        </h2>
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container -ml-4 flex">
            {HIGHLIGHTS.map((item, i) => (
              <div
                key={i}
                className="embla__slide embla__slide--highlights min-w-0 flex-shrink-0 grow-0 pl-4 md:basis-1/3"
              >
                <div
                  className={`rounded-xl border-2 p-8 text-center transition ${
                    selectedIndex === i
                      ? 'border-primary-500 bg-primary-50 shadow-lg'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="mb-4 text-5xl">{item.icon}</div>
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {HIGHLIGHTS.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === selectedIndex ? 'bg-primary-600 scale-125' : 'bg-slate-300'
              }`}
              aria-label={`Go to highlight ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
