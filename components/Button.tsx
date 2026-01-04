import React, { forwardRef } from 'react'
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    // Define any props if needed


}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, children, disabled, type= "button", ...props}, ref) => {
  return (
    <button type={type} className={twMerge(`w-full rounded-full bg-green-600 border border-transparent px-3 py-3 text-black font-bold disabled:cursor-not-allowed disabled:opacity-50 hover:opacity-75 transition`, className)} ref={ref} disabled={disabled} {...props}>
      {children}
    </button>
  )

})

Button.displayName = 'Button';

export default Button
