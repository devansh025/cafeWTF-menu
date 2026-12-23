import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDownRight, Coffee, UtensilsCrossed } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { Button } from './ui/button'

interface HeroSectionProps {
  onJumpToChapter: (chapter: 'drinks' | 'snacks') => void
}

export function HeroSection({ onJumpToChapter }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      })
      gsap.from('.hero-card', {
        x: 32,
        opacity: 0,
        duration: 0.85,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <header
      ref={containerRef}
      className="relative overflow-hidden bg-[#E3D6C3] paper-grain border-b border-[#6B724E]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-10 sm:pb-16">
        {/* Top editorial utility bar */}
        <div className="hero-stagger flex items-center justify-between border-b border-[#6B724E]/25 pb-4 mb-8 sm:mb-12">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#6B724E]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4D473D]">
              Cafe WTF · Est. House Kitchen &amp; Espresso Bar
            </span>
          </div>
          <span className="hidden sm:inline-block font-mono text-xs uppercase tracking-[0.18em] text-[#6B724E]">
            All prices in INR · Inclusive of taxes
          </span>
        </div>

        {/* Main Split Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Typography & Intent */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#6B724E] mb-1">
                Curated Brews &amp; Warm Plates
              </p>
              <h1 className="font-display text-[4.5rem] sm:text-[6.25rem] lg:text-[7.5rem] font-bold leading-[0.88] tracking-tight text-[#6B724E] uppercase select-none">
                MENU
              </h1>
            </div>

            <p className="hero-stagger max-w-xl text-base sm:text-lg text-[#1A1815]/85 leading-relaxed">
              From velvety{' '}
              <span className="font-semibold text-[#1A1815]">espresso pours</span> and{' '}
              <span className="font-semibold text-[#1A1815]">@lazy_gayak Special</span> mocktails
              to stone-baked pizzas, toasted wraps, and penne pastas — crafted fresh to order.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                variant="default"
                onClick={() => onJumpToChapter('drinks')}
                className="gap-2.5"
              >
                <Coffee className="h-4 w-4" />
                Explore Drinks
                <ArrowDownRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onJumpToChapter('snacks')}
                className="gap-2.5 border-[#1A1815]/30 hover:bg-[#1A1815] hover:text-[#F3ECE1]"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Explore Snacks
              </Button>
            </div>

            <div className="hero-stagger pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#6B724E]/20 text-xs font-mono uppercase tracking-wider text-[#4D473D]">
              <span>06 Drink Chapters</span>
              <span className="text-[#6B724E]">•</span>
              <span>08 Snack Chapters</span>
              <span className="text-[#6B724E]">•</span>
              <span>Veg &amp; Non-Veg Kitchen</span>
            </div>
          </div>

          {/* Right Column: Iconic Olive Curved Emblem Card */}
          <div className="lg:col-span-5">
            <div className="hero-card relative rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl bg-[#6B724E] text-[#F3ECE1] p-7 sm:p-9 shadow-xl border border-[#565D3E]">
              <div className="flex flex-col items-start gap-6">
                <BrandMark variant="on-olive" size="lg" subtitle="DRINKS & SNACKS" />

                <div className="w-full h-px bg-[#F3ECE1]/20" />

                <div className="grid grid-cols-2 gap-4 w-full">
                  <button
                    type="button"
                    onClick={() => onJumpToChapter('drinks')}
                    className="group text-left rounded-xl bg-[#565D3E]/70 hover:bg-[#F3ECE1] hover:text-[#1A1815] p-4 transition-colors duration-200 border border-[#F3ECE1]/15 cursor-pointer"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-80 block mb-1">
                      Chapter I
                    </span>
                    <span className="font-display text-2xl font-bold tracking-wide uppercase block">
                      Drinks
                    </span>
                    <span className="text-xs opacity-80 mt-1 block">
                      Coffee · Mojitos · Shakes
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onJumpToChapter('snacks')}
                    className="group text-left rounded-xl bg-[#565D3E]/70 hover:bg-[#F3ECE1] hover:text-[#1A1815] p-4 transition-colors duration-200 border border-[#F3ECE1]/15 cursor-pointer"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-widest opacity-80 block mb-1">
                      Chapter II
                    </span>
                    <span className="font-display text-2xl font-bold tracking-wide uppercase block">
                      Snacks
                    </span>
                    <span className="text-xs opacity-80 mt-1 block">
                      Pizzas · Wraps · Pastas
                    </span>
                  </button>
                </div>

                <p className="font-mono text-[11px] tracking-wider uppercase text-[#E3D6C3]/85">
                  All prices in INR · Inclusive of applicable taxes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
