'use client'

import * as React from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useApp } from '@/lib/app-context'
import { Loader2 } from 'lucide-react'

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: ('user' | 'admin')[]
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, isLoading, currentUser } = useApp()

  React.useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`)
      } else if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) {
        router.replace('/dashboard')
      }
    }
  }, [isAuthenticated, isLoading, router, pathname, allowedRoles, currentUser])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  if (allowedRoles && currentUser && !allowedRoles.includes(currentUser.role)) {
    return null
  }

  return <>{children}</>
}
