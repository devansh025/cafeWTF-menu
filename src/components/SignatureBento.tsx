import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flame, Sparkles } from 'lucide-react'
import { SIGNATURE_ITEMS } from '@/data/menu'
import { cn, formatINR } from '@/lib/utils'
import { DietaryMark } from './BrandMark'
import { Badge } from './ui/badge'

gsap.registerPlugin(ScrollTrigger)

export function SignatureBento() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bento-card',
        { y: 20, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="signatures-heading"
      className="bg-[#E3D6C3] paper-grain py-10 sm:py-14 border-b border-[#6B724E]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#6B724E] mb-1">
              <Sparkles className="h-3.5 w-3.5" />
              House Signatures
            </div>
            <h2
              id="signatures-heading"
              className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-[#1A1815]"
            >
              Must-Try Picks at Cafe WTF
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4D473D] max-w-sm">
            From our signature @lazy_gayak Special mocktail to extra-indulgent brews and loaded
            stone-baked classics.
          </p>
        </div>

        {/* Balanced 6-item Bento Grid cycling Cafe WTF's core surfaces */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {SIGNATURE_ITEMS.map((item, idx) => {
            // Row 1: 3 + 3 | Row 2: 2 + 2 + 2 (or 4 + 2, 2 + 4, 3 + 3)
            const colSpan =
              idx === 0 || idx === 5
                ? 'md:col-span-3'
                : idx === 1 || idx === 4
                  ? 'md:col-span-3'
                  : 'md:col-span-3'

            // Alternate between Olive Sage, Espresso Dark, and Elevated Parchment
            const surface =
              idx % 3 === 0 ? 'olive' : idx % 3 === 1 ? 'parchment' : 'espresso'

            const isDark = surface === 'olive' || surface === 'espresso'

            return (
              <article
                key={item.id}
                className={cn(
                  'bento-card group relative rounded-2xl p-5 sm:p-6 transition-all duration-200 border flex flex-col justify-between gap-4 shadow-xs hover:-translate-y-0.5',
                  colSpan,
                  surface === 'olive' &&
                    'bg-[#6B724E] text-[#F3ECE1] border-[#565D3E] hover:bg-[#616846]',
                  surface === 'espresso' &&
                    'bg-[#1A1815] text-[#E3D6C3] border-[#332E28] hover:bg-[#24211D]',
                  surface === 'parchment' &&
                    'bg-[#ECE1D0] text-[#1A1815] border-[#6B724E]/35 hover:border-[#6B724E]/70'
                )}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <DietaryMark type={item.dietary} onDark={isDark} />
                      <span
                        className={cn(
                          'font-mono text-[11px] uppercase tracking-wider',
                          surface === 'olive' && 'text-[#E3D6C3]/90',
                          surface === 'espresso' && 'text-[#E3D6C3]/75',
                          surface === 'parchment' && 'text-[#6B724E]'
                        )}
                      >
                        {item.categoryTitle}
                      </span>
                    </div>

                    {item.badge && (
                      <Badge variant={isDark ? 'parchment' : 'olive'}>
                        {item.isSpicy && <Flame className="h-3 w-3" />}
                        {item.badge}
                      </Badge>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-wide leading-tight">
                    {item.name}
                  </h3>

                  {item.description && (
                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        surface === 'olive' && 'text-[#F3ECE1]/90',
                        surface === 'espresso' && 'text-[#E3D6C3]/80',
                        surface === 'parchment' && 'text-[#4D473D]'
                      )}
                    >
                      {item.description}
                    </p>
                  )}
                </div>

                <div
                  className={cn(
                    'flex items-center justify-between pt-3 border-t',
                    isDark ? 'border-[#E3D6C3]/20' : 'border-[#6B724E]/20'
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[11px] uppercase tracking-wider',
                      isDark ? 'text-[#E3D6C3]/70' : 'text-[#4D473D]'
                    )}
                  >
                    {item.prices ? 'Small / Medium' : 'Single Serve'}
                  </span>
                  <div className="font-mono text-sm sm:text-base font-semibold tabular-nums">
                    {item.prices
                      ? `${formatINR(item.prices.small)} / ${formatINR(item.prices.medium)}`
                      : formatINR(item.price ?? 0)}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
