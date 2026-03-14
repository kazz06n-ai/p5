import { AuthProvider } from '@/lib/auth-provider'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { ChatWidget } from '@/components/ui/ChatWidget'

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <div className="flex h-screen bg-void text-slate-50 overflow-hidden relative">
        <div className="absolute inset-0 star-particles pointer-events-none" />
        
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col relative z-10 w-full overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {children}
          </main>
        </div>

        <ChatWidget />
      </div>
    </AuthProvider>
  )
}
