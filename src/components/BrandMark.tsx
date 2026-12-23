import { cn } from '@/lib/utils'
import type { DietaryType } from '@/data/menu'

interface BrandMarkProps {
  variant?: 'on-olive' | 'on-parchment'
  size?: 'sm' | 'md' | 'lg'
  subtitle?: string
  className?: string
}

/**
 * Authentic CAFE WTF framed lockup matching the physical menu badge:
 * [ CAFE ] [ WTF ]
 */
export function BrandMark({
  variant = 'on-olive',
  size = 'md',
  subtitle,
  className,
}: BrandMarkProps) {
  const isOliveBg = variant === 'on-olive'
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-2xl',
    lg: 'text-3xl sm:text-4xl',
  }[size]

  return (
    <div className={cn('inline-flex flex-col items-center gap-1', className)}>
      <div
        className={cn(
          'inline-flex items-stretch border-2 font-display tracking-wider leading-none select-none',
          isOliveBg ? 'border-[#E3D6C3]' : 'border-[#6B724E]',
          sizeClasses
        )}
      >
        <span
          className={cn(
            'px-2.5 py-1 font-medium flex items-center',
            isOliveBg ? 'text-[#E3D6C3]' : 'text-[#6B724E]'
          )}
        >
          CAFE
        </span>
        <span
          className={cn(
            'px-2.5 py-1 font-extrabold flex items-center',
            isOliveBg
              ? 'bg-[#E3D6C3] text-[#6B724E]'
              : 'bg-[#6B724E] text-[#E3D6C3]'
          )}
        >
          WTF
        </span>
      </div>
      {subtitle && (
        <span
          className={cn(
            'font-display text-xs sm:text-sm font-bold tracking-[0.35em] uppercase',
            isOliveBg ? 'text-[#E3D6C3]' : 'text-[#6B724E]'
          )}
        >
          {subtitle}
        </span>
      )}
    </div>
  )
}

/**
 * Authentic Indian Veg / Non-Veg dietary symbol
 * Non-Veg matches the crimson triangle inside a square from the Cafe WTF menu
 */
export function DietaryMark({
  type,
  onDark = false,
  className,
}: {
  type: DietaryType
  onDark?: boolean
  className?: string
}) {
  if (type === 'veg') {
    return (
      <span
        title="Vegetarian"
        aria-label="Vegetarian"
        className={cn(
          'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px]',
          onDark
            ? 'border-[#8FC286] bg-[#1A1815]/25'
            : 'border-[#3F7A38] bg-[#ECE1D0]',
          className
        )}
      >
        <span
          className={cn(
            'h-2 w-2 rounded-full',
            onDark ? 'bg-[#8FC286]' : 'bg-[#3F7A38]'
          )}
        />
      </span>
    )
  }

  return (
    <span
      title="Non-Vegetarian"
      aria-label="Non-Vegetarian"
      className={cn(
        'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px]',
        onDark
          ? 'border-[#E66B62] bg-[#1A1815]/30'
          : 'border-[#B5332A] bg-[#ECE1D0]',
        className
      )}
    >
      <svg
        viewBox="0 0 10 10"
        className={cn('h-2.5 w-2.5', onDark ? 'fill-[#E66B62]' : 'fill-[#B5332A]')}
        aria-hidden="true"
      >
        <polygon points="5,1.5 9,8.5 1,8.5" />
      </svg>
    </span>
  )
}
