'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useApp } from '@/lib/app-context'
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  FileText,
  Users,
  FolderOpen,
  CheckSquare,
  ScrollText,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface NavItem {
  title: string
  href: string
  icon: React.ElementType
  adminOnly?: boolean
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Gastos',
    href: '/expenses',
    icon: Receipt,
  },
  {
    title: 'Presupuestos',
    href: '/budgets',
    icon: Wallet,
  },
  {
    title: 'Reportes',
    href: '/reports',
    icon: FileText,
  },
]

const adminNavItems: NavItem[] = [
  {
    title: 'Usuarios',
    href: '/admin/users',
    icon: Users,
    adminOnly: true,
  },
  {
    title: 'Categorías',
    href: '/admin/categories',
    icon: FolderOpen,
    adminOnly: true,
  },
  {
    title: 'Aprobaciones',
    href: '/admin/approvals',
    icon: CheckSquare,
    adminOnly: true,
  },
  {
    title: 'Logs',
    href: '/admin/logs',
    icon: ScrollText,
    adminOnly: true,
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const {
    currentUser,
    sidebarCollapsed,
    toggleSidebar,
    logout,
  } = useApp()

  const isAdmin = currentUser?.role === 'admin'

  // LOGOUT
  const handleLogout = () => {
    logout()

    localStorage.removeItem('user')

    router.push('/login')
  }

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 flex h-screen flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300',
          sidebarCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          {!sidebarCollapsed && (
            <Link
              href="/dashboard"
              className="flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
                <Wallet className="h-4 w-4 text-sidebar-primary-foreground" />
              </div>

              <span className="text-lg font-semibold">
                SOW
              </span>
            </Link>
          )}

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-2 py-4">

          {/* Main Navigation */}
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href

              const NavLink = (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />

                  {!sidebarCollapsed && (
                    <span>{item.title}</span>
                  )}
                </Link>
              )

              if (sidebarCollapsed) {
                return (
                  <Tooltip key={item.href}>
                    <TooltipTrigger asChild>
                      {NavLink}
                    </TooltipTrigger>

                    <TooltipContent side="right">
                      {item.title}
                    </TooltipContent>
                  </Tooltip>
                )
              }

              return NavLink
            })}
          </div>

          {/* Admin Navigation */}
          {isAdmin && (
            <div className="pt-4">

              {!sidebarCollapsed && (
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                  Administración
                </p>
              )}

              <div className="space-y-1">
                {adminNavItems.map((item) => {
                  const isActive = pathname === item.href

                  const NavLink = (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                      )}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />

                      {!sidebarCollapsed && (
                        <span>{item.title}</span>
                      )}
                    </Link>
                  )

                  if (sidebarCollapsed) {
                    return (
                      <Tooltip key={item.href}>
                        <TooltipTrigger asChild>
                          {NavLink}
                        </TooltipTrigger>

                        <TooltipContent side="right">
                          {item.title}
                        </TooltipContent>
                      </Tooltip>
                    )
                  }

                  return NavLink
                })}
              </div>
            </div>
          )}
        </nav>

        {/* User Section */}
        <div className="border-t border-sidebar-border p-2">

          {currentUser && (
            <div
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2',
                sidebarCollapsed && 'justify-center'
              )}
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs">
                  {currentUser.avatar ||
                    currentUser.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              {!sidebarCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">
                    {currentUser.name}
                  </p>

                  <p className="truncate text-xs text-sidebar-foreground/60">
                    {currentUser.role}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* LOGOUT BUTTON */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size={sidebarCollapsed ? 'icon' : 'default'}
                onClick={handleLogout}
                className={cn(
                  'w-full text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground mt-1',
                  sidebarCollapsed
                    ? 'h-10 w-10'
                    : 'justify-start'
                )}
              >
                <LogOut className="h-4 w-4" />

                {!sidebarCollapsed && (
                  <span className="ml-2">
                    Cerrar sesión
                  </span>
                )}
              </Button>
            </TooltipTrigger>

            {sidebarCollapsed && (
              <TooltipContent side="right">
                Cerrar sesión
              </TooltipContent>
            )}
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  )
}