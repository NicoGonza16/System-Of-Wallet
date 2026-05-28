'use client'

import * as React from 'react'
import { useApp } from '@/lib/app-context'
import { dashboardMetrics, expensesByCategory, expensesByMonth, budgetVsSpent } from '@/lib/mock-data'
import { StatCard } from '@/components/shared/stat-card'
import { ChartCard } from '@/components/shared/chart-card'
import { BudgetCard } from '@/components/shared/budget-card'
import { ExpenseCard } from '@/components/shared/expense-card'
import { Button } from '@/components/ui/button'
import {
  DollarSign,
  Wallet,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts'

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4']

export function DashboardContent() {
  const { expenses, budgets, currentUser, approveExpense, rejectExpense } = useApp()
  const isAdmin = currentUser?.role === 'admin'
  
  const recentExpenses = expenses
    .filter(e => e.status !== 'deleted')
    .slice(0, 4)

  const pendingExpenses = expenses.filter(e => e.status === 'pending')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Bienvenido de vuelta, {currentUser?.name}
          </p>
        </div>
        <Button asChild>
          <Link href="/expenses/new">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Gasto
          </Link>
        </Button>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Total Gastado"
          value={`$${dashboardMetrics.totalSpent.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`}
          icon={<DollarSign className="h-5 w-5" />}
          trend={{ value: 12, isPositive: false }}
        />
        <StatCard
          title="Presupuesto Disponible"
          value={`$${dashboardMetrics.budgetAvailable.toLocaleString('es-MX')}`}
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Pendientes"
          value={dashboardMetrics.pendingExpenses}
          description="gastos por aprobar"
          icon={<Clock className="h-5 w-5" />}
        />
        <StatCard
          title="Aprobados"
          value={dashboardMetrics.approvedExpenses}
          description="este mes"
          icon={<CheckCircle className="h-5 w-5" />}
        />
        <StatCard
          title="Rechazados"
          value={dashboardMetrics.rejectedExpenses}
          description="este mes"
          icon={<XCircle className="h-5 w-5" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Expenses by Month */}
        <ChartCard
          title="Gastos por Mes"
          description="Evolución de gastos en los últimos 6 meses"
        >
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={expensesByMonth}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis 
                dataKey="month" 
                tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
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
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Gasto']}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="var(--chart-1)"
                fillOpacity={1}
                fill="url(#colorAmount)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Expenses by Category */}
        <ChartCard
          title="Gastos por Categoría"
          description="Distribución de gastos por categoría"
        >
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={expensesByCategory}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                labelLine={{ stroke: 'var(--muted-foreground)' }}
              >
                {expensesByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--card)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Monto']}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Budget vs Spent */}
      <ChartCard
        title="Presupuesto vs Gastado"
        description="Comparativa de presupuesto asignado versus gasto real"
      >
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={budgetVsSpent} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
            <XAxis 
              type="number"
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              axisLine={{ stroke: 'var(--border)' }}
              tickFormatter={(value) => `$${value}`}
            />
            <YAxis 
              type="category"
              dataKey="name"
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              axisLine={{ stroke: 'var(--border)' }}
              width={100}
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
            <Bar dataKey="budget" name="Presupuesto" fill="var(--chart-2)" radius={[0, 4, 4, 0]} />
            <Bar dataKey="spent" name="Gastado" fill="var(--chart-1)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Bottom Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Expenses */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Gastos Recientes</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/expenses">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {recentExpenses.map((expense) => (
              <ExpenseCard
                key={expense.id}
                {...expense}
                showActions={false}
              />
            ))}
          </div>
        </div>

        {/* Budgets Overview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Presupuestos</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/budgets">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {budgets.slice(0, 4).map((budget) => (
              <BudgetCard key={budget.id} {...budget} />
            ))}
          </div>
        </div>
      </div>

      {/* Admin: Pending Approvals */}
      {isAdmin && pendingExpenses.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Pendientes de Aprobación</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/approvals">
                Ver todos
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="space-y-3">
            {pendingExpenses.slice(0, 3).map((expense) => (
              <ExpenseCard
                key={expense.id}
                {...expense}
                isAdmin
                onApprove={approveExpense}
                onReject={rejectExpense}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
