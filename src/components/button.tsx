import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

const radius = {
  fullyRounded: 'rounded-full',
  rounded: 'rounded-2xl',
  normal: 'rounded-lg',
}

type ButtonProps = ComponentProps<'button'> & {
  variant?: keyof typeof radius
}

export default function Button({
  variant = 'normal',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={twMerge(
        'flex h-15 w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap',
        'px-8 py-6 text-sm font-medium text-olive transition-colors duration-150',
        'ring-olive border-olive border-2 disabled:pointer-events-none disabled:opacity-50',
        '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
        radius[variant],
        className,
      )}
      {...props}
    />
  )
}
