import { useMemo } from 'react'
import { createAvatar } from '@dicebear/core'
import { avataaars, bottts } from '@dicebear/collection'
import { cn } from '@/lib/utils'

// ─── DiceBear avatar ──────────────────────────────────────────────────────────
interface AvatarProps {
  seed: string
  variant?: 'person' | 'bot'
  size?: number
}

export function Avatar({ seed, variant = 'person', size = 32 }: AvatarProps) {
  const src = useMemo(() => {
    const style = (variant === 'bot' ? bottts : avataaars) as any
    return createAvatar(style, { seed }).toDataUri()
  }, [seed, variant])

  return (
    <img
      src={src}
      width={size}
      height={size}
      style={{ borderRadius: '50%' }}
      alt={seed}
    />
  )
}

// ─── CurrencyAvatar ───────────────────────────────────────────────────────────
// A circular container that scales with the surrounding text (em-relative).
// Carries a subtle neutral fill + feTurbulence dither grain texture.
// Drop crypto token icons or flag emojis inside as children.

const DOT_BG = 'radial-gradient(circle, rgba(255,255,255,0.95) 0.6px, transparent 0.6px)'

interface CurrencyAvatarProps {
  children: React.ReactNode
  className?: string
}

export function CurrencyAvatar({ children, className }: CurrencyAvatarProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-[rgba(0,0,0,0.04)] shrink-0',
        'w-[1.75em] h-[1.75em]',
        className,
      )}
      style={{
        backgroundImage: DOT_BG,
        backgroundSize: '3px 3px',
      }}
    >
      {children}
    </div>
  )
}
