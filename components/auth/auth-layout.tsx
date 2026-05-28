'use client'

import * as React from 'react'
import { Wallet, TrendingUp, Shield, BarChart3 } from 'lucide-react'

interface AuthLayoutProps {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-12 flex-col justify-between overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full blur-3xl opacity-20" />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Wallet className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">System of Wallet</h1>
              <p className="text-sm text-white/70">Control de Gastos Empresarial</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white text-balance">
              Gestiona tus gastos empresariales de forma inteligente
            </h2>
            <p className="text-lg text-white/80">
              Plataforma completa para el control, aprobación y análisis de gastos corporativos.
            </p>
          </div>

          <div className="grid gap-4">
            <FeatureItem
              icon={TrendingUp}
              title="Control en Tiempo Real"
              description="Visualiza y gestiona todos los gastos de tu empresa al instante"
            />
            <FeatureItem
              icon={Shield}
              title="Flujos de Aprobación"
              description="Configura niveles de autorización según tus políticas"
            />
            <FeatureItem
              icon={BarChart3}
              title="Reportes Detallados"
              description="Analiza tendencias y optimiza tus presupuestos"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} System of Wallet. Todos los derechos reservados.
          </p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Wallet className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">System of Wallet</h1>
              <p className="text-xs text-muted-foreground">Control de Gastos</p>
            </div>
          </div>

          {children}
        </div>
      </div>
    </div>
  )
}

function FeatureItem({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string 
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white/10 backdrop-blur-sm">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div>
        <h3 className="font-semibold text-white">{title}</h3>
        <p className="text-sm text-white/70">{description}</p>
      </div>
    </div>
  )
}
