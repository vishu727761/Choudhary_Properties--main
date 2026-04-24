import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover-glow",
  {
    variants: {
      variant: {
        default: "bg-gold-primary text-obsidian hover:bg-gold-soft hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-gold-primary text-gold-primary bg-transparent hover:bg-gold-primary hover:text-obsidian hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]",
        secondary:
          "bg-surface-2 text-text-primary hover:bg-surface-2/80",
        ghost: "hover:bg-surface-glass hover:text-text-primary text-text-secondary transition-colors",
        link: "text-primary underline-offset-4 hover:underline",
        glass: "glass-panel text-text-primary hover:border-gold-primary border border-border-glass",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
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
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
