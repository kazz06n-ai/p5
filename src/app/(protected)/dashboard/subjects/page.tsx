'use client'

import { useState, useEffect } from 'react'
import { FloatingCard } from '@/components/ui/FloatingCard'
import { BookOpen, Calendar, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/lib/auth-provider'

type Subject = {
  id: string;
  code: string;
  name: string;
  credits: number;
}

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const { user } = useAuth()

  useEffect(() => {
    async function load() {
      if (!user) return
      const { data } = await supabase.from('subjects').select('*').eq('user_id', user.id)
      if (data) setSubjects(data)
      setLoading(false)
    }
    load()
  }, [user, supabase])

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold text-glow-cyan mb-2 flex items-center gap-3">
          <BookOpen className="text-cyan-400" /> Subjects & Telemetry
        </h1>
        <p className="text-slate-400">Manage your active coursework and attendance logs.</p>
      </header>

      {loading ? (
        <div className="text-center text-slate-500 py-12 animate-pulse">Scanning database...</div>
      ) : subjects.length === 0 ? (
        <FloatingCard className="text-center py-12 border-dashed border-white/20">
          <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-medium text-slate-300 mb-2">No Active Subjects</h3>
          <p className="text-slate-500">Your orbital schedule is currently clear.</p>
        </FloatingCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {subjects.map(s => (
            <FloatingCard key={s.id} className="group cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-cyan-500/20 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full border border-cyan-500/30 shadow-glow-cyan">
                  {s.code}
                </div>
                <div className="text-slate-500 text-sm font-semibold">{s.credits} Credits</div>
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-2 group-hover:text-cyan-400 transition-colors">
                {s.name}
              </h3>
              <div className="flex items-center justify-between mt-6 text-sm text-slate-400">
                <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                  <Calendar className="w-4 h-4 text-cyan-400" /> 100% Attendance
                </div>
                <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-cyan-400 transition-colors group-hover:translate-x-1" />
              </div>
            </FloatingCard>
          ))}
        </div>
      )}
    </div>
  )
}
