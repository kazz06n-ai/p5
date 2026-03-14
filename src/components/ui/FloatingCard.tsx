import clsx from 'clsx'
import React from 'react'

interface FloatingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: 'cyan' | 'violet';
}

export function FloatingCard({ children, className, glowColor, ...props }: FloatingCardProps) {
  return (
    <div
      className={clsx(
        "bg-surface/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2",
        glowColor === 'cyan' && "hover:shadow-glow-cyan",
        glowColor === 'violet' && "hover:shadow-glow-violet",
        !glowColor && "hover:shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
