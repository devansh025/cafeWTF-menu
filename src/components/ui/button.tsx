import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B724E] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        default: 'bg-[#6B724E] text-[#F3ECE1] hover:bg-[#565D3E] shadow-sm',
        espresso: 'bg-[#1A1815] text-[#F3ECE1] hover:bg-[#2E2A25] shadow-sm',
        parchment: 'bg-[#E3D6C3] text-[#1A1815] hover:bg-[#ECE1D0] shadow-sm',
        outline:
          'border border-[#6B724E]/35 bg-transparent text-[#1A1815] hover:bg-[#6B724E]/10',
        outlineLight:
          'border border-[#F3ECE1]/35 bg-transparent text-[#F3ECE1] hover:bg-[#F3ECE1]/12',
        ghost: 'hover:bg-[#1A1815]/8 text-current',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-xl px-6 text-base',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
