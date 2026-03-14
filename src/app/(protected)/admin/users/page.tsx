'use client'

import { useState, useEffect } from 'react'
import { FloatingCard } from '@/components/ui/FloatingCard'
import { GlowButton } from '@/components/ui/GlowButton'
import { UserCircle, Edit, Trash2, Search, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

type Profile = {
  id: string;
  email: string;
  role: string;
  full_name: string;
  department: string;
  created_at: string;
}

export default function UserDirectoryPage() {
  const [users, setUsers] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editingUser, setEditingUser] = useState<Profile | null>(null)
  const supabase = createClient()

  const loadUsers = async () => {
    setLoading(true)
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
    if (data) setUsers(data)
    setLoading(false)
  }

  useEffect(() => {
    loadUsers()
  }, []) // eslint-disable-next-line react-hooks/exhaustive-deps

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingUser) return
    await supabase.from('profiles').update({
      full_name: editingUser.full_name,
      department: editingUser.department,
      role: editingUser.role
    }).eq('id', editingUser.id)
    setEditingUser(null)
    loadUsers()
  }

  const filteredUsers = users.filter(u => 
    u.full_name?.toLowerCase().includes(search.toLowerCase()) || 
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.department?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-glow-violet mb-2 flex items-center gap-3">
            <UserCircle className="text-violet-400" /> User Directory
          </h1>
          <p className="text-slate-400">Manage all student and admin profiles across the system.</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search directory..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-64 bg-surface/50 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50"
          />
        </div>
      </header>

      <FloatingCard className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-slate-400 text-sm border-b border-white/10">
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500 animate-pulse">Scanning records...</td></tr>
              ) : filteredUsers.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500">No records found.</td></tr>
              ) : (
                filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 font-medium text-slate-200">{u.full_name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{u.email}</td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{u.department || 'N/A'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-bold rounded-full ${u.role === 'admin' ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30 shadow-glow-violet' : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-glow-cyan'}`}>
                        {u.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => setEditingUser(u)} className="p-2 text-slate-500 hover:text-cyan-400 transition-colors rounded-lg hover:bg-cyan-400/10">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-400/10 ml-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </FloatingCard>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <FloatingCard glowColor="violet" className="w-full max-w-md bg-surface relative shadow-[0_0_50px_rgba(129,140,248,0.2)]">
            <button 
              onClick={() => setEditingUser(null)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-white mb-6">Edit Profile</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={editingUser.full_name || ''}
                  onChange={e => setEditingUser({...editingUser, full_name: e.target.value})}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Department</label>
                <input
                  type="text"
                  value={editingUser.department || ''}
                  onChange={e => setEditingUser({...editingUser, department: e.target.value})}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Role</label>
                <select
                  value={editingUser.role || 'student'}
                  onChange={e => setEditingUser({...editingUser, role: e.target.value})}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 appearance-none"
                >
                  <option className="bg-slate-800" value="student">Student</option>
                  <option className="bg-slate-800" value="admin">Admin</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6 pt-4 border-t border-white/5">
                <GlowButton type="button" variant="cyan" onClick={() => setEditingUser(null)} className="flex-1 !bg-transparent !border !border-white/10 hover:!bg-white/5 shadow-none text-slate-300 py-2">
                  Cancel
                </GlowButton>
                <GlowButton type="submit" variant="violet" className="flex-1 py-2">
                  Save Changes
                </GlowButton>
              </div>
            </form>
          </FloatingCard>
        </div>
      )}
    </div>
  )
}
