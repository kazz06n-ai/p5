'use client'

import { useState } from 'react'
import { MessageSquare, X, Send, Loader2 } from 'lucide-react'
import { FloatingCard } from './FloatingCard'

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, { role: 'user', content: userMessage }] })
      })
      const data = await res.json()
      if (data.reply) {
        setMessages(prev => [...prev, { role: 'ai', content: data.reply }])
      } else {
        setMessages(prev => [...prev, { role: 'ai', content: 'Connection lost. Please try again.' }])
      }
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: 'Error communicating with mainframes.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-8 w-96 z-50 animate-in slide-in-from-bottom-5">
          <FloatingCard glowColor="cyan" className="p-0 flex flex-col h-[500px] bg-void/95 border-cyan-500/30">
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-cyan-500/10">
              <h3 className="font-bold text-cyan-400 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> BatchMind Assistant
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.length === 0 && (
                <div className="text-center text-slate-500 text-sm mt-10">
                  How can I assist your orbital studies today, cadet?
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-cyan-500/20 text-cyan-50 rounded-br-none border border-cyan-500/20' : 'bg-white/5 text-slate-300 rounded-bl-none border border-white/10'}`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                   <div className="bg-white/5 p-3 rounded-2xl rounded-bl-none text-slate-400 text-sm flex items-center gap-2">
                     <Loader2 className="w-4 h-4 animate-spin" /> Processing queries...
                   </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-black/20">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Query AI..."
                  className="w-full bg-surface border border-white/10 rounded-full py-2.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500"
                />
                <button type="submit" disabled={!input.trim() || loading} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </FloatingCard>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-cyan-500 text-slate-900 flex items-center justify-center shadow-glow-cyan hover:shadow-glow-cyan-lg hover:scale-110 transition-all z-50 group border border-white/20"
      >
        <MessageSquare className="w-6 h-6 transform group-hover:-rotate-12 transition-transform" />
      </button>
    </>
  )
}
