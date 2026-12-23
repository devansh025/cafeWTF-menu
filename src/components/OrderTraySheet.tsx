import { useState } from 'react'
import { Check, Copy, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { DietaryMark } from './BrandMark'
import type { CartEntry } from './ItemModal'
import { Button } from './ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'

interface OrderTraySheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  entries: CartEntry[]
  onUpdateQty: (cartId: string, delta: number) => void
  onRemove: (cartId: string) => void
  onClear: () => void
}

export function OrderTraySheet({
  open,
  onOpenChange,
  entries,
  onUpdateQty,
  onRemove,
  onClear,
}: OrderTraySheetProps) {
  const [copied, setCopied] = useState(false)

  const totalAmount = entries.reduce((sum, e) => sum + e.unitPrice * e.quantity, 0)
  const totalCount = entries.reduce((sum, e) => sum + e.quantity, 0)

  const handleCopySummary = async () => {
    if (entries.length === 0) return
    const lines = [
      'CAFE WTF — Table Order',
      '-----------------------',
      ...entries.map((e) => {
        const sizeStr = e.size ? ` (${e.size.toUpperCase()})` : ''
        const addonsStr =
          e.selectedAddons.length > 0
            ? ` + ${e.selectedAddons.map((a) => a.label).join(', ')}`
            : ''
        return `${e.quantity}x ${e.item.name}${sizeStr}${addonsStr} — ${formatINR(
          e.unitPrice * e.quantity
        )}`
      }),
      '-----------------------',
      `Total (Incl. Taxes): ${formatINR(totalAmount)}`,
    ]
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent position="right">
        <DialogHeader className="pb-4 border-b border-[#6B724E]/20">
          <DialogTitle className="flex items-center gap-2.5 text-2xl text-[#1A1815]">
            <ShoppingBag className="h-5 w-5 text-[#6B724E]" />
            Table Tray ({totalCount})
          </DialogTitle>
          <DialogDescription>
            Build your Cafe WTF order to share at the counter.
          </DialogDescription>
        </DialogHeader>

        {/* Entries List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {entries.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="h-12 w-12 rounded-2xl bg-[#6B724E]/15 text-[#6B724E] flex items-center justify-center mb-3">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="font-semibold text-[#1A1815]">Your tray is empty</p>
              <p className="text-xs text-[#4D473D] mt-1 max-w-xs">
                Tap the + button on any coffee, mocktail, pizza, or snack to add it to your table
                order.
              </p>
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.cartId}
                className="rounded-xl bg-[#E3D6C3] border border-[#6B724E]/20 p-3.5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <DietaryMark type={entry.item.dietary} />
                      <span className="font-semibold text-sm text-[#1A1815]">
                        {entry.item.name}
                      </span>
                    </div>
                    {entry.size && (
                      <p className="font-mono text-[11px] uppercase text-[#6B724E]">
                        Size: {entry.size}
                      </p>
                    )}
                    {entry.selectedAddons.length > 0 && (
                      <p className="text-xs text-[#4D473D]">
                        + {entry.selectedAddons.map((a) => a.label).join(', ')}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${entry.item.name}`}
                    onClick={() => onRemove(entry.cartId)}
                    className="text-[#4D473D] hover:text-[#B5332A] p-1 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="inline-flex items-center rounded-lg border border-[#6B724E]/30 bg-[#ECE1D0]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => onUpdateQty(entry.cartId, -1)}
                      className="p-1.5 hover:bg-[#6B724E]/10 rounded-l-lg cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center font-mono text-xs font-semibold">
                      {entry.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => onUpdateQty(entry.cartId, 1)}
                      className="p-1.5 hover:bg-[#6B724E]/10 rounded-r-lg cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {formatINR(entry.unitPrice * entry.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {entries.length > 0 && (
          <div className="pt-4 border-t border-[#6B724E]/20 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-semibold text-[#1A1815] block">
                  Estimated Total
                </span>
                <span className="text-[11px] text-[#4D473D]">
                  All prices in INR · Inclusive of taxes
                </span>
              </div>
              <span className="font-mono text-2xl font-bold text-[#1A1815]">
                {formatINR(totalAmount)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button onClick={handleCopySummary} className="flex-1 gap-2">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Order Copied!' : 'Copy Order Summary'}
              </Button>
              <Button variant="outline" onClick={onClear}>
                Clear
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
