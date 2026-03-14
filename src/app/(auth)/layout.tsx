import React from 'react'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-void flex items-center justify-center relative overflow-hidden text-slate-50">
      <div className="absolute inset-0 star-particles pointer-events-none" />
      <div className="relative z-10 w-full max-w-md p-6">
        {children}
      </div>
    </div>
  )
}
