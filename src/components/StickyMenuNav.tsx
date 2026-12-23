import { Search, X } from 'lucide-react'
import { MENU_CATEGORIES, type ChapterId, type DietaryType } from '@/data/menu'
import { cn } from '@/lib/utils'
import { DietaryMark } from './BrandMark'
import { Input } from './ui/input'

interface StickyMenuNavProps {
  activeChapter: 'all' | ChapterId
  onChapterChange: (chapter: 'all' | ChapterId) => void
  dietaryFilter: 'all' | DietaryType
  onDietaryChange: (diet: 'all' | DietaryType) => void
  searchQuery: string
  onSearchChange: (value: string) => void
  activeCategoryId: string
  onSelectCategory: (id: string) => void
}

export function StickyMenuNav({
  activeChapter,
  onChapterChange,
  dietaryFilter,
  onDietaryChange,
  searchQuery,
  onSearchChange,
  activeCategoryId,
  onSelectCategory,
}: StickyMenuNavProps) {
  const visibleCategories = MENU_CATEGORIES.filter(
    (c) => activeChapter === 'all' || c.chapter === activeChapter
  )

  return (
    <nav
      aria-label="Menu navigation and filters"
      className="sticky top-0 z-40 border-b border-[#6B724E]/25 bg-[#E3D6C3]/92 backdrop-blur-md shadow-xs"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 space-y-2.5">
        {/* Top Control Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Chapter Switcher + Dietary Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Chapter filter"
              className="inline-flex rounded-xl bg-[#D5C5AE] p-1 border border-[#6B724E]/20"
            >
              {(['all', 'drinks', 'snacks'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => onChapterChange(ch)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer',
                    activeChapter === ch
                      ? 'bg-[#6B724E] text-[#F3ECE1] shadow-xs'
                      : 'text-[#1A1815]/75 hover:text-[#1A1815]'
                  )}
                >
                  {ch === 'all' ? 'Full Menu' : ch}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Dietary filter"
              className="inline-flex rounded-xl bg-[#D5C5AE] p-1 border border-[#6B724E]/20"
            >
              <button
                type="button"
                onClick={() => onDietaryChange('all')}
                className={cn(
                  'px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer',
                  dietaryFilter === 'all'
                    ? 'bg-[#1A1815] text-[#F3ECE1]'
                    : 'text-[#1A1815]/75 hover:text-[#1A1815]'
                )}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => onDietaryChange('veg')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer',
                  dietaryFilter === 'veg'
                    ? 'bg-[#1A1815] text-[#F3ECE1]'
                    : 'text-[#1A1815]/75 hover:text-[#1A1815]'
                )}
              >
                <DietaryMark type="veg" className="h-3.5 w-3.5" />
                Veg
              </button>
              <button
                type="button"
                onClick={() => onDietaryChange('non-veg')}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer',
                  dietaryFilter === 'non-veg'
                    ? 'bg-[#1A1815] text-[#F3ECE1]'
                    : 'text-[#1A1815]/75 hover:text-[#1A1815]'
                )}
              >
                <DietaryMark type="non-veg" className="h-3.5 w-3.5" />
                Non-Veg
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64 md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4D473D]" />
            <Input
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search coffee, pizza, pasta..."
              aria-label="Search menu items"
              className="pl-9 pr-8 h-9 bg-[#ECE1D0] border-[#6B724E]/30 text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D473D] hover:text-[#1A1815] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Quick-Jump Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={cn(
                'shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all border cursor-pointer',
                activeCategoryId === cat.id
                  ? 'bg-[#6B724E] text-[#F3ECE1] border-[#6B724E]'
                  : 'bg-[#ECE1D0]/70 text-[#1A1815]/80 border-[#6B724E]/20 hover:border-[#6B724E]/50 hover:text-[#1A1815]'
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
