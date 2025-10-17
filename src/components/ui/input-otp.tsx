import * as React from "react"
import { Dot } from "lucide-react"

import { cn } from "@/lib/utils"

const OTPInputContext = React.createContext<{
  value: string
  setValue: (value: string) => void
  setValueAtIndex: (value: string, index: number) => void
  clear: () => void
} | null>(null)

const OTPInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    containerClassName?: string
  }
>(({ className, containerClassName, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
))
OTPInput.displayName = "OTPInput"

const OTPInputGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center", className)} {...props} />
))
OTPInputGroup.displayName = "OTPInputGroup"

const OTPInputSlot = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    index: number
  }
>(({ index, className, ...props }, ref) => {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { value, setValueAtIndex } = inputOTPContext!

  return (
    <input
      ref={ref}
      value={value[index]}
      onChange={(e) => {
        const newValue = e.target.value
        if (newValue.length <= 1) {
          setValueAtIndex(newValue, index)
        if (newValue.length === 1) {
          const nextElement = (e.target as HTMLInputElement).nextElementSibling as HTMLInputElement
          if (nextElement) {
            nextElement.focus()
          }
        }
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Backspace") {
          if (value[index] === "") {
            const prevElement = (e.target as HTMLInputElement).previousElementSibling as HTMLInputElement
            if (prevElement) {
              prevElement.focus()
            }
          } else {
            setValueAtIndex("", index)
          }
        }
      }}
      className={cn(
        "relative h-10 w-10 appearance-none rounded-md border border-input bg-background text-center text-base transition-all first:ml-0 last:mr-0 focus:z-10 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&:not(:focus-visible)]:focus:ring-0",
        className
      )}
      {...props}
    />
  )
})
OTPInputSlot.displayName = "OTPInputSlot"

const OTPInputSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ ...props }, ref) => (
  <div ref={ref} role="separator" {...props}>
    <Dot />
  </div>
))
OTPInputSeparator.displayName = "OTPInputSeparator"

const OTPInputField = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <OTPInput
    ref={ref}
    className={cn(
      "relative h-10 w-full appearance-none rounded-md border border-input bg-background px-3 py-2 text-center text-base transition-all first:ml-0 last:mr-0 focus:z-10 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&:not(:focus-visible)]:focus:ring-0",
      className
    )}
    {...props}
  />
))
OTPInputField.displayName = "OTPInputField"

export { OTPInput, OTPInputField, OTPInputGroup, OTPInputSlot, OTPInputSeparator }