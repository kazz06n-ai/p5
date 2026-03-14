'use client'

import { useAuth } from '@/lib/auth-provider'
import { FloatingCard } from '@/components/ui/FloatingCard'
import { BookOpen, Calendar, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const { profile } = useAuth()

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-white">
          Welcome back, {profile?.full_name?.split(' ')[0] || 'Cadet'}
        </h1>
        <p className="text-slate-400 mt-2 text-lg">
          Your academic telemetry is looking solid. Keep up the orbital velocity.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FloatingCard glowColor="cyan" className="flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
          <div className="flex items-center justify-between z-10">
            <h3 className="text-slate-300 font-medium">Cumulative GPA</h3>
            <TrendingUp className="text-cyan-400 w-5 h-5" />
          </div>
          <div className="text-4xl font-bold text-white z-10">3.84</div>
          <p className="text-sm text-cyan-400/80 z-10">+0.12 from last semester</p>
        </FloatingCard>

        <FloatingCard glowColor="violet" className="flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
          <div className="flex items-center justify-between z-10">
            <h3 className="text-slate-300 font-medium">Attendance Rate</h3>
            <Calendar className="text-violet-400 w-5 h-5" />
          </div>
          <div className="text-4xl font-bold text-white z-10">92%</div>
          <p className="text-sm text-violet-400/80 z-10">Optimal range</p>
        </FloatingCard>

        <FloatingCard className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-300 font-medium">Active Subjects</h3>
            <BookOpen className="text-slate-400 w-5 h-5" />
          </div>
          <div className="text-4xl font-bold text-white">5</div>
          <p className="text-sm text-slate-400/80">15 Total Credits</p>
        </FloatingCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-glow-cyan animate-pulse" />
            Recent Activity
          </h2>
          <FloatingCard className="h-64 flex items-center justify-center text-slate-500 border border-white/5 bg-surface/40">
            Activity feed loaded via Subspace Network...
          </FloatingCard>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-400 shadow-glow-violet animate-pulse" />
            Upcoming Deadlines
          </h2>
          <FloatingCard className="h-64 flex items-center justify-center text-slate-500 border border-white/5 bg-surface/40">
            Scanning orbital calendar...
          </FloatingCard>
        </div>
      </div>
    </div>
  )
}
