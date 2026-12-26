import { cn } from '@/lib/utils'

export function Chip({ children, className }: { children: string; className?: string }) {
  return (
    <li
      className={cn(
        'rounded-[3px] border border-line-hi px-2.5 py-1 text-[0.75rem] font-medium uppercase tracking-[0.06em] text-muted transition-colors duration-200 hover:border-accent hover:text-fg',
        className,
      )}
    >
      {children}
    </li>
  )
}
