import React, { useState } from 'react'
import { RotateCcw, Info, Calculator } from 'lucide-react'
import { studioConfig } from '../config/studioConfig'

interface BmiResult {
  numeric: number
  score: string
  category: string
  note: string
  markerPercent: number
}

function classifyAdultBmi(bmi: number): { category: string; note: string } {
  if (bmi < 18.5) {
    return {
      category: 'Underweight Range',
      note: 'Below the general adult reference range (under 18.5). Consider discussing balanced nutrition and strength training with a qualified professional.',
    }
  }
  if (bmi < 25) {
    return {
      category: 'Standard Reference Range',
      note: 'Within the general adult BMI range (18.5 – 24.9). Combine progressive resistance training with consistent conditioning.',
    }
  }
  if (bmi < 30) {
    return {
      category: 'Overweight Range',
      note: 'Above the general adult reference range (25.0 – 29.9). Note that strength athletes with higher muscle mass often record higher BMI scores.',
    }
  }
  return {
    category: 'Elevated Range (30.0+)',
    note: 'At or above 30.0 on the general BMI scale. Consult a healthcare professional for a full body-composition and health evaluation.',
  }
}

export const BmiCalculatorSection: React.FC = () => {
  const [heightCm, setHeightCm] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<BmiResult | null>(null)

  if (!studioConfig.visibility.showBmiCalculator) return null

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const h = parseFloat(heightCm)
    const w = parseFloat(weightKg)

    if (Number.isNaN(h) || h < 90 || h > 250) {
      setError('Please enter a valid height between 90 cm and 250 cm.')
      setResult(null)
      return
    }

    if (Number.isNaN(w) || w < 25 || w > 300) {
      setError('Please enter a valid weight between 25 kg and 300 kg.')
      setResult(null)
      return
    }

    const heightMeters = h / 100
    const bmi = w / (heightMeters * heightMeters)
    const { category, note } = classifyAdultBmi(bmi)
    const markerPercent = Math.min(98, Math.max(2, ((bmi - 14) / (38 - 14)) * 100))

    setResult({
      numeric: bmi,
      score: bmi.toFixed(1),
      category,
      note,
      markerPercent,
    })
  }

  const handleReset = () => {
    setHeightCm('')
    setWeightKg('')
    setError('')
    setResult(null)
  }

  return (
    <section
      id="calculator"
      className="py-16 sm:py-28 lg:py-32 bg-[#080808] border-b border-[#272727] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <p className="font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#D4FF00]">
              05 // Fitness Screening
            </p>
            <h2
              className="font-display uppercase tracking-[0.015em] leading-[0.9] text-[#F5F5F0]"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.75rem)' }}
            >
              ADULT <span className="text-[#D4FF00]">BMI</span> CALCULATOR.
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
              Estimate your general adult Body Mass Index locally in your browser. Zero measurements are transmitted or stored.
            </p>

            <div className="p-4 bg-[#101010] border border-[#272727] flex items-start gap-3 text-xs text-[#A3A3A3] leading-relaxed">
              <Info className="w-4 h-4 text-[#D4FF00] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="text-[#F5F5F0]">Important context:</strong> BMI is a general screening ratio only. It does not distinguish muscle mass from body fat and does not diagnose health conditions.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#101010] border border-[#272727] p-5 sm:p-8 lg:p-10">
            <form onSubmit={handleCalculate} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="bmi-height"
                    className="block text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F0] mb-2"
                  >
                    Height (cm)
                  </label>
                  <input
                    id="bmi-height"
                    type="number"
                    inputMode="decimal"
                    min={90}
                    max={250}
                    step="0.5"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    placeholder="e.g. 175"
                    className="w-full h-14 px-4 bg-[#181818] border border-[#272727] focus:border-[#D4FF00] text-[#F5F5F0] text-base placeholder:text-[#A3A3A3]/50 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bmi-weight"
                    className="block text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F0] mb-2"
                  >
                    Weight (kg)
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    inputMode="decimal"
                    min={25}
                    max={300}
                    step="0.5"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    placeholder="e.g. 72"
                    className="w-full h-14 px-4 bg-[#181818] border border-[#272727] focus:border-[#D4FF00] text-[#F5F5F0] text-base placeholder:text-[#A3A3A3]/50 outline-none transition-colors"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-400 font-medium">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 bg-[#D4FF00] hover:bg-[#E2FF4D] text-[#080808] font-bold text-xs uppercase tracking-[0.16em] min-h-[54px] transition-colors cursor-pointer"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>CALCULATE BMI</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 py-4 px-6 border border-[#272727] hover:border-[#F5F5F0]/50 bg-[#181818] text-[#F5F5F0] font-semibold text-xs uppercase tracking-[0.16em] min-h-[54px] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>RESET</span>
                </button>
              </div>
            </form>

            {result && (
              <div role="status" aria-live="polite" className="mt-8 pt-6 border-t border-[#272727] space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-4 border-l-2 border-[#D4FF00] pl-4">
                    <p className="font-condensed text-xs uppercase tracking-[0.22em] text-[#A3A3A3]">
                      Computed Score
                    </p>
                    <p className="font-display text-6xl text-[#D4FF00] leading-none mt-1">
                      {result.score}
                    </p>
                  </div>

                  <div className="sm:col-span-8 space-y-1.5">
                    <p className="font-condensed text-xl font-bold uppercase tracking-[0.1em] text-[#F5F5F0]">
                      {result.category}
                    </p>
                    <p className="text-sm text-[#A3A3A3] leading-relaxed">{result.note}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="relative h-2.5 bg-[#181818] border border-[#272727] grid grid-cols-4">
                    <div className="border-r border-[#272727] bg-[#272727]/50" />
                    <div className="border-r border-[#272727] bg-[#D4FF00]/25" />
                    <div className="border-r border-[#272727] bg-[#A3A3A3]/25" />
                    <div className="bg-[#A3A3A3]/15" />

                    <span
                      style={{ left: `${result.markerPercent}%` }}
                      className="absolute -top-1.5 w-1.5 h-5 bg-[#D4FF00] -translate-x-1/2 shadow-[0_0_12px_#D4FF00]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-condensed uppercase tracking-wider text-[#A3A3A3]">
                    <span>&lt;18.5</span>
                    <span className="text-[#D4FF00]">18.5 – 24.9</span>
                    <span>25.0 – 29.9</span>
                    <span>30.0+</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
