'use client'

import { useState, useEffect } from 'react'
import { FloatingCard } from '@/components/ui/FloatingCard'
import { Sparkles, FileText, Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/lib/auth-provider'
import { GlowButton } from '@/components/ui/GlowButton'

type Note = {
  id: string;
  title: string;
  content: string;
  summary: string | null;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const { user } = useAuth()

  useEffect(() => {
    async function load() {
      if (!user) return
      const { data } = await supabase.from('notes').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      if (data) setNotes(data)
      setLoading(false)
    }
    load()
  }, [user, supabase])

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-glow-violet mb-2 flex items-center gap-3">
            <Sparkles className="text-violet-400" /> AI-Powered Notes
          </h1>
          <p className="text-slate-400">Capture thoughts and let Gemini crystallize the knowledge.</p>
        </div>
        <GlowButton variant="violet" className="py-2.5 px-4 text-sm whitespace-nowrap">
          <Plus className="w-4 h-4" /> New Log
        </GlowButton>
      </header>

      {loading ? (
        <div className="text-center text-slate-500 py-12 animate-pulse">Accessing neural archives...</div>
      ) : notes.length === 0 ? (
        <FloatingCard className="text-center py-12 border-dashed border-white/20">
          <FileText className="w-12 h-12 text-slate-500 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-medium text-slate-300 mb-2">Empty Archives</h3>
          <p className="text-slate-500">Start logging your studies to generate AI summaries.</p>
        </FloatingCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notes.map(n => (
            <FloatingCard key={n.id} glowColor="violet" className="flex flex-col h-full hover:border-violet-500/50 transition-colors cursor-pointer group">
              <h3 className="text-lg font-bold text-slate-200 mb-2 group-hover:text-violet-400 transition-colors">{n.title}</h3>
              <p className="text-slate-400 text-sm line-clamp-3 mb-4 flex-1">{n.content}</p>
              {n.summary && (
                <div className="bg-violet-500/10 border border-violet-500/20 p-4 rounded-xl mt-auto relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-violet-500/20 rounded-full blur-xl -mr-8 -mt-8 pointer-events-none" />
                  <div className="flex items-center gap-2 text-violet-400 text-xs font-bold uppercase tracking-wider mb-2 relative z-10">
                    <Sparkles className="w-3 h-3" /> AI Summary
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed relative z-10">{n.summary}</p>
                </div>
              )}
            </FloatingCard>
          ))}
        </div>
      )}
    </div>
  )
}
