'use client'

import { useApp } from '@/lib/app-context'
import { cn } from '@/lib/utils'
import { Sidebar } from '@/components/layout/sidebar'
import { Navbar } from '@/components/layout/navbar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { sidebarCollapsed } = useApp()
  
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />
      <main className={cn(
        'pt-16 min-h-screen transition-all duration-300 p-6',
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      )}>
        {children}
      </main>
    </div>
  )
}
