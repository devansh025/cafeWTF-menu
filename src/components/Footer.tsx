import { BrandMark } from './BrandMark'

export function Footer({ onJumpToChapter }: { onJumpToChapter: (ch: 'drinks' | 'snacks') => void }) {
  return (
    <footer className="bg-[#1A1815] text-[#E3D6C3] py-12 border-t border-[#6B724E]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2.5">
          <BrandMark variant="on-olive" size="sm" />
          <p className="text-xs text-[#E3D6C3]/70 max-w-sm">
            All prices are in INR. All prices are inclusive of applicable taxes.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono uppercase tracking-wider">
          <button
            type="button"
            onClick={() => onJumpToChapter('drinks')}
            className="hover:text-[#6B724E] transition-colors cursor-pointer"
          >
            Drinks Menu
          </button>
          <button
            type="button"
            onClick={() => onJumpToChapter('snacks')}
            className="hover:text-[#6B724E] transition-colors cursor-pointer"
          >
            Snacks Menu
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="hover:text-[#6B724E] transition-colors"
          >
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  )
}
