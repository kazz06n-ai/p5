import clsx from 'clsx'
import React from 'react'

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'cyan' | 'violet';
  isLoading?: boolean;
}

export function GlowButton({ children, className, variant = 'cyan', isLoading, ...props }: GlowButtonProps) {
  return (
    <button
      className={clsx(
        "font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed",
        variant === 'cyan' && "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white shadow-glow-cyan hover:shadow-glow-cyan-lg",
        variant === 'violet' && "bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 text-white shadow-glow-violet hover:shadow-glow-violet-lg",
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <span className="animate-pulse">Processing...</span> : children}
    </button>
  )
}
