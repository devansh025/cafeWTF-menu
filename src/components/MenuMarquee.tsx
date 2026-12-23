const TICKER_ITEMS = [
  'ALL PRICES IN INR',
  'INCLUSIVE OF APPLICABLE TAXES',
  'FRESHLY BREWED ESPRESSO',
  '@LAZY_GAYAK SPECIAL',
  'PENNE PASTA (TUBE SHAPED)',
  'SMALL (SERVES 1) & MEDIUM (SERVES 2–3) PIZZAS',
  'ADD-ON COOKIE & WHIPPED CREAM @ ₹20',
]

export function MenuMarquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden bg-[#1A1815] text-[#E3D6C3] py-2.5 border-y border-[#6B724E]/30 select-none"
    >
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((text, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-8 font-mono text-xs tracking-[0.2em] uppercase"
          >
            <span>{text}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B724E]" />
          </span>
        ))}
      </div>
    </div>
  )
}
