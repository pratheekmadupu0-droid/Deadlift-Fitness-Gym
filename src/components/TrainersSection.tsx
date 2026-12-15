import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

interface TrainersSectionProps {
  onEnquireTrainer: (trainerName: string) => void
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({
  onEnquireTrainer,
}) => {
  if (
    !studioConfig.visibility.showTrainers ||
    !studioConfig.trainers.isVerified ||
    studioConfig.trainers.items.length === 0
  ) {
    return null
  }

  return (
    <section
      id="trainers"
      aria-labelledby="trainers-heading"
      className="relative bg-[#080808] py-20 sm:py-24 lg:py-32 border-t border-[#272727]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <span className="font-subheading text-xs uppercase tracking-[0.26em] text-[#D4FF00] block mb-4">
          Coaching Team
        </span>
        <h2
          id="trainers-heading"
          className="font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.88] text-[#F5F5F0]"
        >
          VERIFIED <span className="text-[#D4FF00]">COACHES.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studioConfig.trainers.items.map((trainer) => (
            <article
              key={trainer.id}
              className="bg-[#101010] border border-[#272727] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#181818]">
                  <img
                    src={trainer.image}
                    alt={`${trainer.name} - ${trainer.specialization}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="font-subheading text-[11px] uppercase tracking-[0.2em] text-[#D4FF00]">
                    {trainer.specialization}
                  </span>
                  <h3 className="font-display text-3xl text-[#F5F5F0] mt-1">
                    {trainer.name}
                  </h3>
                  <p className="text-xs text-[#A3A3A3] mt-1">
                    {trainer.qualifications}
                  </p>
                  <p className="text-sm text-[#A3A3A3] leading-relaxed mt-4">
                    {trainer.bio}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => onEnquireTrainer(`Training with ${trainer.name}`)}
                  className="w-full inline-flex items-center justify-between bg-[#181818] hover:bg-[#D4FF00] text-[#F5F5F0] hover:text-[#080808] border border-[#272727] hover:border-[#D4FF00] px-4 py-3 text-xs font-subheading font-bold uppercase tracking-[0.18em] transition-colors"
                >
                  <span>CONSULT WITH COACH</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
