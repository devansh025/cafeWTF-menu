import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { MenuChapterSection } from './components/MenuChapterSection'
import { MenuMarquee } from './components/MenuMarquee'
import { SignatureBento } from './components/SignatureBento'
import { StickyMenuNav } from './components/StickyMenuNav'
import { Button } from './components/ui/button'
import { MENU_CATEGORIES, type ChapterId, type DietaryType } from './data/menu'

export function App() {
  const [activeChapter, setActiveChapter] = useState<'all' | ChapterId>('all')
  const [dietaryFilter, setDietaryFilter] = useState<'all' | DietaryType>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategoryId, setActiveCategoryId] = useState<string>('hot-coffee')

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()

    return MENU_CATEGORIES.filter(
      (cat) => activeChapter === 'all' || cat.chapter === activeChapter
    )
      .map((cat) => {
        const matchingItems = cat.items.filter((item) => {
          const matchesDiet = dietaryFilter === 'all' || item.dietary === dietaryFilter
          const matchesQuery =
            !q ||
            item.name.toLowerCase().includes(q) ||
            (item.description?.toLowerCase().includes(q) ?? false) ||
            cat.title.toLowerCase().includes(q) ||
            (item.badge?.toLowerCase().includes(q) ?? false)
          return matchesDiet && matchesQuery
        })
        return { ...cat, items: matchingItems }
      })
      .filter((cat) => cat.items.length > 0)
  }, [activeChapter, dietaryFilter, searchQuery])

  const drinksCategories = filteredCategories.filter((c) => c.chapter === 'drinks')
  const snacksCategories = filteredCategories.filter((c) => c.chapter === 'snacks')

  const handleJumpToChapter = (chapter: ChapterId) => {
    setActiveChapter('all')
    setTimeout(() => {
      document.getElementById(`chapter-${chapter}`)?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const handleSelectCategory = (id: string) => {
    setActiveCategoryId(id)
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  const hasFiltersActive =
    activeChapter !== 'all' || dietaryFilter !== 'all' || searchQuery.trim() !== ''

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#E3D6C3] text-[#1A1815]">
      <HeroSection onJumpToChapter={handleJumpToChapter} />

      <StickyMenuNav
        activeChapter={activeChapter}
        onChapterChange={setActiveChapter}
        dietaryFilter={dietaryFilter}
        onDietaryChange={setDietaryFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      <main className="flex-1">
        {!hasFiltersActive && <SignatureBento />}

        <MenuMarquee />

        {filteredCategories.length === 0 ? (
          <div className="py-24 px-4 text-center bg-[#E3D6C3] paper-grain">
            <h2 className="font-display text-3xl font-bold uppercase text-[#6B724E]">
              No matching dishes found
            </h2>
            <p className="text-sm text-[#4D473D] mt-2 mb-6">
              Try clearing your search or switching the dietary filter.
            </p>
            <Button
              variant="default"
              onClick={() => {
                setActiveChapter('all')
                setDietaryFilter('all')
                setSearchQuery('')
              }}
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Filters
            </Button>
          </div>
        ) : (
          <>
            <MenuChapterSection chapter="drinks" categories={drinksCategories} />
            <MenuChapterSection chapter="snacks" categories={snacksCategories} />
          </>
        )}
      </main>

      <Footer onJumpToChapter={handleJumpToChapter} />
    </div>
  )
}

export default App
