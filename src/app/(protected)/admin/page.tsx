'use client'

import { FloatingCard } from '@/components/ui/FloatingCard'
import { Server, Users, Database, Activity } from 'lucide-react'

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-glow-violet mb-2 flex items-center gap-3">
          <Server className="text-violet-400" /> Admin Command Center
        </h1>
        <p className="text-slate-400">Global system overview and user telemetry.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FloatingCard glowColor="violet" className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-300 font-medium">Total Users</h3>
            <Users className="text-violet-400 w-5 h-5" />
          </div>
          <div className="text-4xl font-bold text-white">142</div>
          <p className="text-sm text-violet-400/80">+12% this month</p>
        </FloatingCard>

        <FloatingCard className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-300 font-medium">Database Load</h3>
            <Database className="text-cyan-400 w-5 h-5" />
          </div>
          <div className="text-4xl font-bold text-white">24%</div>
          <p className="text-sm text-cyan-400/80">Optimal capacity</p>
        </FloatingCard>
        
        <FloatingCard className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-300 font-medium">API Requests</h3>
            <Activity className="text-green-400 w-5 h-5" />
          </div>
          <div className="text-4xl font-bold text-white">8.4k</div>
          <p className="text-sm text-green-400/80">Last 24 hours</p>
        </FloatingCard>

        <FloatingCard className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-300 font-medium">System Status</h3>
            <Server className="text-blue-400 w-5 h-5" />
          </div>
          <div className="text-4xl font-bold text-white">Live</div>
          <p className="text-sm text-blue-400/80">All systems online</p>
        </FloatingCard>
      </div>
      
      <FloatingCard className="h-64 flex items-center justify-center text-slate-500 border border-white/5 bg-surface/40">
        System telemetry graphs plotting...
      </FloatingCard>
    </div>
  )
}
