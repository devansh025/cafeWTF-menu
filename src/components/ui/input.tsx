import * as React from 'react'
import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-lg border border-[#6B724E]/30 bg-[#ECE1D0]/80 px-3 py-2 text-sm text-[#1A1815] placeholder:text-[#4D473D]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B724E] disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
