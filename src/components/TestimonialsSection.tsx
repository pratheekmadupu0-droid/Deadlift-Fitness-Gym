import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0)

  if (
    !studioConfig.visibility.showTestimonials ||
    !studioConfig.testimonials.isVerified ||
    studioConfig.testimonials.items.length === 0
  ) {
    return null
  }

  const items = studioConfig.testimonials.items
  const active = items[index] ?? items[0]

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative bg-[#101010] py-20 sm:py-24 lg:py-32 border-t border-[#272727]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-subheading text-xs uppercase tracking-[0.26em] text-[#D4FF00] block mb-4">
              Verified Feedback
            </span>
            <h2
              id="testimonials-heading"
              className="font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.88] text-[#F5F5F0]"
            >
              MEMBER <span className="text-[#D4FF00]">VOICES.</span>
            </h2>
          </div>

          {items.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + items.length) % items.length)
                }
                className="w-11 h-11 bg-[#080808] border border-[#272727] hover:border-[#D4FF00] text-[#F5F5F0] hover:text-[#D4FF00] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((prev) => (prev + 1) % items.length)}
                className="w-11 h-11 bg-[#080808] border border-[#272727] hover:border-[#D4FF00] text-[#F5F5F0] hover:text-[#D4FF00] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <blockquote className="bg-[#080808] border border-[#272727] p-8 sm:p-12">
          <Quote className="w-8 h-8 text-[#D4FF00] mb-6" />
          <p className="font-subheading text-2xl sm:text-3xl lg:text-4xl text-[#F5F5F0] leading-snug">
            &ldquo;{active.quote}&rdquo;
          </p>
          <footer className="mt-8 pt-6 border-t border-[#272727] flex flex-wrap items-center justify-between gap-4">
            <span className="font-display text-2xl text-[#D4FF00]">
              {active.name}
            </span>
            <span className="font-subheading text-xs uppercase tracking-[0.2em] text-[#A3A3A3]">
              {active.source}
            </span>
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
