import type { ReactNode } from 'react'

const variants: Record<string, string> = {
  default: 'bg-stone-100 text-stone-700 ring-stone-200',
  accent: 'bg-teal-50 text-teal-800 ring-teal-200',
  warn: 'bg-orange-50 text-orange-800 ring-orange-200',
  danger: 'bg-red-50 text-red-800 ring-red-200',
  muted: 'bg-stone-50 text-stone-500 ring-stone-200',
}

export function Badge({
  children,
  variant = 'default',
  className = '',
}: {
  children: ReactNode
  variant?: keyof typeof variants
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
