'use client'

import * as React from 'react'
import { useApp } from '@/lib/app-context'
import { BudgetCard } from '@/components/shared/budget-card'
import { ChartCard } from '@/components/shared/chart-card'
import { StatCard } from '@/components/shared/stat-card'
import { Button } from '@/components/ui/button'
import { Wallet, TrendingUp, AlertTriangle } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

export function BudgetsContent() {
  const { budgets } = useApp()
  
  const totalBudget = budgets.reduce((acc, b) => acc + b.totalAmount, 0)
  const totalSpent = budgets.reduce((acc, b) => acc + b.spentAmount, 0)
  const totalAvailable = totalBudget - totalSpent
  const overBudgetCount = budgets.filter(b => (b.spentAmount / b.totalAmount) >= 0.9).length

  const chartData = budgets.map(b => ({
    name: b.name.length > 15 ? b.name.substring(0, 15) + '...' : b.name,
    presupuesto: b.totalAmount,
    gastado: b.spentAmount,
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Presupuestos</h1>
          <p className="text-muted-foreground">
            Gestiona y monitorea tus presupuestos
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Presupuesto Total"
          value={`$${totalBudget.toLocaleString('es-MX')}`}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Disponible"
          value={`$${totalAvailable.toLocaleString('es-MX')}`}
          icon={<TrendingUp className="h-5 w-5" />}
          description={`${Math.round((totalAvailable / totalBudget) * 100)}% restante`}
        />
        <StatCard
          title="Alertas"
          value={overBudgetCount}
          icon={<AlertTriangle className="h-5 w-5" />}
          description="presupuestos en riesgo"
        />
      </div>

      {/* Chart */}
      <ChartCard
        title="Resumen de Presupuestos"
        description="Comparativa de presupuesto asignado vs gastado"
      >
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="name" 
              tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
              axisLine={{ stroke: 'var(--border)' }}
            />
            <YAxis 
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              axisLine={{ stroke: 'var(--border)' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'var(--card)', 
                border: '1px solid var(--border)',
                borderRadius: '8px',
              }}
              formatter={(value: number) => `$${value.toLocaleString()}`}
            />
            <Legend />
            <Bar dataKey="presupuesto" name="Presupuesto" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="gastado" name="Gastado" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Budget Cards Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Detalle de Presupuestos</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {budgets.map((budget) => (
            <BudgetCard key={budget.id} {...budget} />
          ))}
        </div>
      </div>
    </div>
  )
}
