import { useEffect, useState } from 'react'
import { Check, Minus, Plus } from 'lucide-react'
import type { AddonOption, MenuItem } from '@/data/menu'
import { cn, formatINR } from '@/lib/utils'
import { DietaryMark } from './BrandMark'
import { Button } from './ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'

export interface CartEntry {
  cartId: string
  item: MenuItem
  categoryTitle: string
  size?: 'small' | 'medium'
  selectedAddons: { id: string; label: string; price: number }[]
  quantity: number
  unitPrice: number
}

interface ItemModalProps {
  item: MenuItem | null
  categoryTitle: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddToCart: (entry: Omit<CartEntry, 'cartId'>) => void
}

export function ItemModal({
  item,
  categoryTitle,
  open,
  onOpenChange,
  onAddToCart,
}: ItemModalProps) {
  const [size, setSize] = useState<'small' | 'medium'>('small')
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([])
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (open) {
      setSize('small')
      setSelectedAddonIds([])
      setQuantity(1)
    }
  }, [open, item?.id])

  if (!item) return null

  const hasSizes = Boolean(item.prices)
  const basePrice = hasSizes
    ? size === 'small'
      ? item.prices!.small
      : item.prices!.medium
    : (item.price ?? 0)

  const getAddonPrice = (addon: AddonOption) =>
    hasSizes && size === 'medium' && addon.mediumPrice !== undefined
      ? addon.mediumPrice
      : addon.price

  const resolvedAddons = (item.addons ?? [])
    .filter((a) => selectedAddonIds.includes(a.id))
    .map((a) => ({ id: a.id, label: a.label, price: getAddonPrice(a) }))

  const addonsTotal = resolvedAddons.reduce((sum, a) => sum + a.price, 0)
  const unitPrice = basePrice + addonsTotal
  const lineTotal = unitPrice * quantity

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const handleConfirm = () => {
    onAddToCart({
      item,
      categoryTitle,
      size: hasSizes ? size : undefined,
      selectedAddons: resolvedAddons,
      quantity,
      unitPrice,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <DietaryMark type={item.dietary} />
            <span className="font-mono text-xs uppercase tracking-wider text-[#6B724E]">
              {categoryTitle}
            </span>
          </div>
          <DialogTitle className="text-3xl text-[#1A1815]">{item.name}</DialogTitle>
          {item.description && (
            <DialogDescription className="text-sm text-[#4D473D]">
              {item.description}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="mt-5 space-y-5">
          {/* Size Picker for Pizzas */}
          {hasSizes && item.prices && (
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#4D473D]">
                Select Size
              </p>
              <div className="grid grid-cols-2 gap-3">
                {(['small', 'medium'] as const).map((s) => {
                  const active = size === s
                  const price = s === 'small' ? item.prices!.small : item.prices!.medium
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={cn(
                        'flex flex-col items-start rounded-xl p-3.5 border text-left transition-all cursor-pointer',
                        active
                          ? 'bg-[#6B724E] text-[#F3ECE1] border-[#6B724E]'
                          : 'bg-[#E3D6C3] text-[#1A1815] border-[#6B724E]/25 hover:border-[#6B724E]'
                      )}
                    >
                      <span className="font-semibold capitalize text-sm">{s}</span>
                      <span className="text-xs opacity-80">
                        {s === 'small' ? 'Serves 1' : 'Serves 2–3'}
                      </span>
                      <span className="font-mono text-sm font-bold mt-1.5">
                        {formatINR(price)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Add-ons */}
          {item.addons && item.addons.length > 0 && (
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#4D473D]">
                Optional Add-Ons
              </p>
              <div className="space-y-2">
                {item.addons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id)
                  const price = getAddonPrice(addon)
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={cn(
                        'w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 border text-left transition-all cursor-pointer',
                        checked
                          ? 'bg-[#6B724E]/15 border-[#6B724E] text-[#1A1815]'
                          : 'bg-[#E3D6C3]/60 border-[#6B724E]/20 text-[#1A1815] hover:border-[#6B724E]/45'
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                            checked
                              ? 'bg-[#6B724E] border-[#6B724E] text-[#F3ECE1]'
                              : 'border-[#6B724E]/50'
                          )}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span className="text-xs sm:text-sm font-medium leading-snug">
                          {addon.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs sm:text-sm font-semibold shrink-0">
                        +{formatINR(price)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Quantity & Confirm */}
          <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#6B724E]/20">
            <div className="inline-flex items-center rounded-xl border border-[#6B724E]/30 bg-[#E3D6C3]">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 text-[#1A1815] hover:bg-[#6B724E]/10 rounded-l-xl cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-mono text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2.5 text-[#1A1815] hover:bg-[#6B724E]/10 rounded-r-xl cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button size="lg" onClick={handleConfirm} className="flex-1">
              Add to Tray · {formatINR(lineTotal)}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
