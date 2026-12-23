import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        olive: 'bg-[#6B724E] text-[#F3ECE1]',
        parchment: 'bg-[#E3D6C3] text-[#1A1815]',
        espresso: 'bg-[#1A1815] text-[#F3ECE1]',
        spicy: 'bg-[#B5332A]/15 text-[#B5332A] border border-[#B5332A]/30',
        spicyLight: 'bg-[#F3ECE1]/15 text-[#F3ECE1] border border-[#F3ECE1]/30',
        outline: 'border border-current/25 text-current',
      },
    },
    defaultVariants: {
      variant: 'olive',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
