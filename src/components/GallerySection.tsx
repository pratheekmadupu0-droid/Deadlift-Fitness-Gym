import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const items = studioConfig.gallery.items
  const availableCategories = [
    'ALL',
    ...Array.from(new Set(items.map((item) => item.category.toUpperCase()))),
  ]

  const filteredItems =
    activeCategory === 'ALL'
      ? items
      : items.filter((item) => item.category.toUpperCase() === activeCategory)

  const currentPhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null

  useEffect(() => {
    if (lightboxIndex === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null)
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        )
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        )
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [lightboxIndex, filteredItems.length])

  if (!studioConfig.visibility.showGallery) return null

  const goPrev = () => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length,
    )
  }

  const goNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    )
  }

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative bg-[#080808] py-20 sm:py-24 lg:py-32 border-t border-[#272727] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <span className="font-subheading text-xs uppercase tracking-[0.26em] text-[#D4FF00] block mb-4">
              06 // Visual Study
            </span>
            <h2
              id="gallery-heading"
              className="font-display text-[clamp(2.8rem,7vw,5.75rem)] leading-[0.88] text-[#F5F5F0]"
            >
              STUDIO
              <span className="text-[#D4FF00]"> GALLERY.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              {studioConfig.gallery.conceptNotice}
            </p>
          </div>
        </div>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by studio area"
          className="mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 border-b border-[#272727]"
        >
          {availableCategories.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat)
                  setLightboxIndex(null)
                }}
                className={`shrink-0 px-4 py-2.5 text-xs font-subheading uppercase tracking-[0.2em] border transition-colors ${
                  active
                    ? 'bg-[#D4FF00] text-[#080808] border-[#D4FF00] font-semibold'
                    : 'bg-[#101010] text-[#A3A3A3] border-[#272727] hover:border-[#F5F5F0]/50 hover:text-[#F5F5F0]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Editorial Bento Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 auto-rows-[240px] sm:auto-rows-[250px] lg:auto-rows-[270px] gap-4">
          {filteredItems.map((photo, index) => {
            const spanClass =
              activeCategory === 'ALL'
                ? photo.spanClass
                : 'md:col-span-4 md:row-span-1'

            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24) }}
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open ${photo.title} in lightbox`}
                className={`group relative overflow-hidden bg-[#101010] border border-[#272727] hover:border-[#D4FF00]/70 transition-colors text-left focus:outline-none ${spanClass}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1000}
                  height={800}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 filter contrast-[1.06] brightness-[0.88]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent opacity-90" />

                <span className="absolute top-3.5 right-3.5 w-9 h-9 bg-[#080808]/80 border border-[#272727] group-hover:border-[#D4FF00] flex items-center justify-center text-[#F5F5F0] group-hover:text-[#D4FF00] transition-colors">
                  <Expand className="w-4 h-4" />
                </span>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-subheading text-[10px] uppercase tracking-[0.22em] text-[#D4FF00]">
                      {photo.category}
                    </span>
                    <p className="font-display text-xl sm:text-2xl text-[#F5F5F0] leading-none mt-1 truncate">
                      {photo.title}
                    </p>
                  </div>
                  <span className="font-subheading text-xs tracking-[0.2em] text-[#A3A3A3] shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      {currentPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Studio gallery viewer"
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
            const delta = endX - touchStartX.current
            if (delta > 50) goPrev()
            else if (delta < -50) goNext()
            touchStartX.current = null
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#272727] pb-4">
            <div className="min-w-0">
              <span className="font-subheading text-xs uppercase tracking-[0.22em] text-[#D4FF00] block">
                {currentPhoto.category} // {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredItems.length).padStart(2, '0')}
              </span>
              <h3
                id="lightbox-title"
                className="font-display text-2xl sm:text-3xl text-[#F5F5F0] leading-none mt-1 truncate"
              >
                {currentPhoto.title}
              </h3>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery viewer"
              className="w-11 h-11 border border-[#272727] hover:border-[#D4FF00] bg-[#101010] text-[#F5F5F0] hover:text-[#D4FF00] flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center py-4 sm:py-6">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="max-h-full max-w-full object-contain border border-[#272727]"
            />

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous gallery image"
                  className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#080808]/90 border border-[#272727] hover:border-[#D4FF00] text-[#F5F5F0] hover:text-[#D4FF00] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next gallery image"
                  className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#080808]/90 border border-[#272727] hover:border-[#D4FF00] text-[#F5F5F0] hover:text-[#D4FF00] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="border-t border-[#272727] pt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A3A3A3]">
            <span>{currentPhoto.alt}</span>
            <span className="font-subheading uppercase tracking-[0.18em]">
              Use arrow keys or swipe to browse
            </span>
          </div>
        </div>
      )}
    </section>
  )
}
