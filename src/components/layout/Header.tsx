'use client'

import { useAuth } from '@/lib/auth-provider'
import { UserCircle, TerminalSquare } from 'lucide-react'

export function Header() {
  const { profile } = useAuth()

  return (
    <header className="h-16 border-b border-white/10 bg-surface/30 backdrop-blur-sm flex items-center justify-between px-8 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <TerminalSquare className="w-5 h-5 text-slate-500" />
        <span className="text-slate-300 font-medium">Orbiting Sector: <span className="text-cyan-400">{profile?.department || 'Unknown'}</span></span>
      </div>

      <div className="flex items-center gap-4 text-slate-300">
        <div className="text-right hidden sm:block">
          <div className="text-sm font-semibold text-slate-200">{profile?.full_name || 'Cadet'}</div>
          <div className="text-xs text-cyan-400/80">{profile?.role?.toUpperCase()}</div>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-slate-400 shadow-glow-cyan transition-all hover:scale-110 cursor-pointer">
          <UserCircle className="w-6 h-6" />
        </div>
      </div>
    </header>
  )
}
