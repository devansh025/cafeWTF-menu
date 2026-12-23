import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Coffee,
  CupSoda,
  Flame,
  IceCream,
  Pizza,
  Sandwich,
  Soup,
  Utensils,
  Wine,
} from 'lucide-react'
import type { ChapterId, MenuCategory } from '@/data/menu'
import { cn, formatINR } from '@/lib/utils'
import { BrandMark, DietaryMark } from './BrandMark'
import { Badge } from './ui/badge'

gsap.registerPlugin(ScrollTrigger)

interface MenuChapterSectionProps {
  chapter: ChapterId
  categories: MenuCategory[]
}

function getCategoryIcon(id: string) {
  switch (id) {
    case 'hot-coffee':
    case 'not-a-coffee':
      return Coffee
    case 'cold-coffee':
    case 'iced-teas':
      return CupSoda
    case 'mojitos':
      return Wine
    case 'milk-shakes':
      return IceCream
    case 'veg-pizzas':
    case 'non-veg-pizzas':
      return Pizza
    case 'veg-sandwiches':
    case 'non-veg-sandwiches':
      return Sandwich
    case 'pastas':
      return Soup
    default:
      return Utensils
  }
}

export function MenuChapterSection({ chapter, categories }: MenuChapterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const isOliveSurface = chapter === 'snacks'

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current || categories.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.menu-cat-block',
        { y: 18, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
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
  }, [categories.length])

  if (categories.length === 0) return null

  return (
    <section
      id={`chapter-${chapter}`}
      ref={sectionRef}
      aria-labelledby={`chapter-heading-${chapter}`}
      className={cn(
        'py-12 sm:py-16 paper-grain transition-colors',
        isOliveSurface
          ? 'bg-[#6B724E] text-[#F3ECE1]'
          : 'bg-[#E3D6C3] text-[#1A1815]'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Chapter Header */}
        <div
          className={cn(
            'flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b',
            isOliveSurface ? 'border-[#E3D6C3]/25' : 'border-[#6B724E]/25'
          )}
        >
          <div>
            <span
              className={cn(
                'font-mono text-xs uppercase tracking-[0.25em] block mb-1',
                isOliveSurface ? 'text-[#E3D6C3]/85' : 'text-[#6B724E]'
              )}
            >
              {chapter === 'drinks' ? 'Chapter I · Espresso & Bar' : 'Chapter II · Kitchen & Oven'}
            </span>
            <h2
              id={`chapter-heading-${chapter}`}
              className={cn(
                'font-display text-5xl sm:text-6xl font-bold uppercase tracking-wide leading-none',
                isOliveSurface ? 'text-[#E3D6C3]' : 'text-[#6B724E]'
              )}
            >
              {chapter === 'drinks' ? 'DRINKS' : 'SNACKS'}
            </h2>
          </div>

          <BrandMark
            variant={isOliveSurface ? 'on-olive' : 'on-parchment'}
            size="sm"
            className="self-start sm:self-end"
          />
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.id)

            return (
              <div
                key={category.id}
                id={`cat-${category.id}`}
                className="menu-cat-block scroll-mt-36 space-y-5"
              >
                {/* Category Header Bar */}
                <div
                  className={cn(
                    'flex flex-wrap items-end justify-between gap-3 pb-2.5 border-b-2',
                    isOliveSurface ? 'border-[#E3D6C3]/35' : 'border-[#6B724E]/45'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-lg border',
                        isOliveSurface
                          ? 'bg-[#565D3E] border-[#E3D6C3]/25 text-[#E3D6C3]'
                          : 'bg-[#ECE1D0] border-[#6B724E]/30 text-[#6B724E]'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3
                          className={cn(
                            'font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide leading-none',
                            isOliveSurface ? 'text-[#F3ECE1]' : 'text-[#6B724E]'
                          )}
                        >
                          {category.title}
                        </h3>
                        {category.dietary && (
                          <DietaryMark type={category.dietary} onDark={isOliveSurface} />
                        )}
                      </div>
                      {category.subtitle && (
                        <p
                          className={cn(
                            'text-xs mt-1',
                            isOliveSurface ? 'text-[#E3D6C3]/80' : 'text-[#4D473D]'
                          )}
                        >
                          {category.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {category.dualColumnSizes && (
                    <div className="flex items-center gap-5 sm:gap-7 pr-3.5 font-mono text-xs uppercase tracking-wider">
                      <div className="text-right w-10">
                        <span className="font-bold block">Small</span>
                        <span className="text-[10px] opacity-75 whitespace-nowrap">Serves 1</span>
                      </div>
                      <div className="text-right w-12">
                        <span className="font-bold block">Medium</span>
                        <span className="text-[10px] opacity-75 whitespace-nowrap">
                          Serves 2–3
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Optional Note (e.g. Penne Pasta note) */}
                {category.note && (
                  <div
                    className={cn(
                      'inline-flex items-center rounded-lg px-3.5 py-2 text-xs font-medium border',
                      isOliveSurface
                        ? 'bg-[#E3D6C3] text-[#1A1815] border-[#D5C5AE]'
                        : 'bg-[#6B724E]/12 text-[#1A1815] border-[#6B724E]/25'
                    )}
                  >
                    {category.note}
                  </div>
                )}

                {/* Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {category.items.map((item) => (
                    <article
                      key={item.id}
                      className={cn(
                        'group relative flex items-start justify-between gap-4 rounded-xl p-3.5 transition-all duration-150 border',
                        isOliveSurface
                          ? 'bg-[#5E6544]/55 border-[#E3D6C3]/15 hover:bg-[#565D3E] hover:border-[#E3D6C3]/40'
                          : 'bg-[#ECE1D0]/70 border-[#6B724E]/18 hover:bg-[#ECE1D0] hover:border-[#6B724E]/45'
                      )}
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <DietaryMark type={item.dietary} onDark={isOliveSurface} />
                          <h4 className="font-semibold text-base sm:text-[1.05rem] leading-snug">
                            <span
                              className={cn(
                                isOliveSurface ? 'text-[#F3ECE1]' : 'text-[#1A1815]'
                              )}
                            >
                              {item.name}
                            </span>
                          </h4>

                          {item.isSpicy && (
                            <Badge variant={isOliveSurface ? 'spicyLight' : 'spicy'}>
                              <Flame className="h-3 w-3" />
                              Spicy
                            </Badge>
                          )}

                          {item.badge && item.badge !== 'Spicy' && (
                            <Badge variant={isOliveSurface ? 'parchment' : 'olive'}>
                              {item.badge}
                            </Badge>
                          )}
                        </div>

                        {item.description && (
                          <p
                            className={cn(
                              'text-xs sm:text-sm leading-relaxed',
                              isOliveSurface ? 'text-[#E3D6C3]/85' : 'text-[#4D473D]'
                            )}
                          >
                            {item.description}
                          </p>
                        )}
                      </div>

                      {/* Price */}
                      <div className="flex items-center shrink-0 pt-0.5">
                        {item.prices ? (
                          <div className="flex items-center gap-5 sm:gap-7 font-mono text-sm sm:text-base font-semibold tabular-nums">
                            <span className="w-10 text-right">{formatINR(item.prices.small)}</span>
                            <span className="w-12 text-right">
                              {formatINR(item.prices.medium)}
                            </span>
                          </div>
                        ) : (
                          <span className="font-mono text-sm sm:text-base font-semibold tabular-nums">
                            {formatINR(item.price ?? 0)}
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                {/* Add-on Pill Banner (mirrors physical menu pill callouts) */}
                {category.addonBanner && (
                  <div className="pt-1">
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide',
                        isOliveSurface
                          ? 'bg-[#E3D6C3] text-[#1A1815]'
                          : 'bg-[#6B724E] text-[#F3ECE1]'
                      )}
                    >
                      {category.addonBanner}
                    </span>
                  </div>
                )}

                {/* Extra Add-Ons Card (Pizzas & Pastas) */}
                {category.extraAddonsCard && (
                  <div
                    className={cn(
                      'rounded-2xl p-5 border max-w-3xl',
                      isOliveSurface
                        ? 'bg-[#E3D6C3] text-[#1A1815] border-[#D5C5AE]'
                        : 'bg-[#ECE1D0] text-[#1A1815] border-[#6B724E]/25'
                    )}
                  >
                    <div className="flex items-center justify-between border-b border-[#6B724E]/25 pb-2 mb-3">
                      <span className="font-display text-lg font-bold uppercase tracking-wider text-[#6B724E]">
                        {category.extraAddonsCard.title}
                      </span>
                      {category.extraAddonsCard.columns && (
                        <div className="flex items-center gap-6 font-mono text-xs uppercase text-[#4D473D]">
                          <span className="w-10 text-right">
                            {category.extraAddonsCard.columns.small}
                          </span>
                          <span className="w-12 text-right">
                            {category.extraAddonsCard.columns.medium}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {category.extraAddonsCard.rows.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-start justify-between gap-4 text-sm"
                        >
                          <div>
                            <span className="font-semibold text-[#1A1815]">{row.label}</span>
                            {row.detail && (
                              <p className="text-xs text-[#4D473D] mt-0.5">{row.detail}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-6 font-mono font-semibold tabular-nums shrink-0">
                            <span className="w-10 text-right">{formatINR(row.smallPrice)}</span>
                            {row.mediumPrice !== undefined && (
                              <span className="w-12 text-right">{formatINR(row.mediumPrice)}</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
