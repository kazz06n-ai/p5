'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Mail, Lock, Loader2, ArrowRight, User, GraduationCap } from 'lucide-react'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          department: department,
        }
      }
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }
    
    // We already have a trigger on Supabase mapping auth.users to profiles.
    // However, the trigger will not capture user_metadata seamlessly from the DB by default
    // unless the function decodes auth.users metadata. 
    // Usually it just copies the email. We update it now:
    if (authData.user) {
       await supabase.from('profiles').update({
         full_name: name,
         department: department,
       }).eq('id', authData.user.id);
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="glass-card p-8 animate-float">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-violet-500/20 text-violet-400 mb-4 shadow-glow-violet">
          <User className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-bold text-glow-violet mb-2">New Cadet</h1>
        <p className="text-slate-400">Join the BatchMind collective.</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg mb-6 text-sm text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleRegister} className="space-y-4">
      
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
          <div className="relative hover-float">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all placeholder:text-slate-600"
              placeholder="John Doe"
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
            <div className="relative hover-float">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all placeholder:text-slate-600"
                placeholder="student@university.edu"
                required
              />
            </div>
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-slate-300 mb-2">Department</label>
           <div className="relative hover-float">
             <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
             <input
               type="text"
               value={department}
               onChange={(e) => setDepartment(e.target.value)}
               className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all placeholder:text-slate-600"
               placeholder="Computer Science"
               required
             />
           </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
           <div className="relative hover-float">
             <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
             <input
               type="password"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all placeholder:text-slate-600"
               placeholder="••••••••"
               required
               minLength={6}
             />
           </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-4 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 text-white font-bold py-3 rounded-xl transition-all shadow-glow-violet hover:shadow-glow-violet-lg flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
            <>
              Launch Sequence <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-400">
        Already registered?{' '}
        <Link href="/login" className="text-violet-400 hover:text-violet-300 hover:text-glow-violet transition-all">
          Main dashboard
        </Link>
      </div>
    </div>
  )
}
