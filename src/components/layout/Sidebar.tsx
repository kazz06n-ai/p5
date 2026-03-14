'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth-provider'
import { LayoutDashboard, BookOpen, UserCircle, LogOut, Code, Sparkles, NotebookPen } from 'lucide-react'
import clsx from 'clsx'

export function Sidebar() {
  const pathname = usePathname()
  const { profile, signOut } = useAuth()
  const isAdmin = profile?.role === 'admin'

  const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/subjects', label: 'Subjects', icon: BookOpen },
    { href: '/dashboard/notes', label: 'AI Notes', icon: NotebookPen },
  ]

  const adminLinks = [
    { href: '/admin', label: 'System Overview', icon: Code },
    { href: '/admin/users', label: 'Directory', icon: UserCircle },
  ]

  return (
    <aside className="w-64 border-r border-white/10 bg-surface/50 backdrop-blur-md flex flex-col h-full relative z-20">
      <div className="p-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-cyan-400 group-hover:animate-pulse" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-400">BatchMind</span>
        </h2>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {links.map((link) => {
          const active = pathname === link.href || (pathname.startsWith(link.href + '/') && link.href !== '/dashboard')
          return (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                active 
                  ? "bg-cyan-500/10 text-cyan-400 shadow-[inset_4px_0_0_0_rgba(56,189,248,1)]" 
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              )}
            >
              <link.icon className="w-5 h-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          )
        })}

        {isAdmin && (
          <>
            <div className="pt-6 pb-2 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Admin Gateway
            </div>
            {adminLinks.map((link) => {
              const active = pathname === link.href || (pathname.startsWith(link.href + '/') && link.href !== '/admin')
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                    active 
                      ? "bg-violet-500/10 text-violet-400 shadow-[inset_4px_0_0_0_rgba(129,140,248,1)]" 
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  )}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="font-medium">{link.label}</span>
                </Link>
              )
            })}
          </>
        )}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={signOut}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Disconnect</span>
        </button>
      </div>
    </aside>
  )
}
