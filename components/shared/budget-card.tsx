'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent } from '@/components/ui/card'
import { AlertTriangle } from 'lucide-react'

interface BudgetCardProps {
  name: string
  category: string
  totalAmount: number
  spentAmount: number
  className?: string
}

export function BudgetCard({ name, category, totalAmount, spentAmount, className }: BudgetCardProps) {
  const percentage = Math.round((spentAmount / totalAmount) * 100)
  const remaining = totalAmount - spentAmount
  const isOverBudget = percentage >= 90

  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-medium text-sm">{name}</h3>
            <p className="text-xs text-muted-foreground">{category}</p>
          </div>
          {isOverBudget && (
            <div className="flex items-center gap-1 text-warning">
              <AlertTriangle className="h-4 w-4" />
            </div>
          )}
        </div>
        
        <Progress 
          value={Math.min(percentage, 100)} 
          className={cn('h-2 mb-3', isOverBudget && '[&>div]:bg-warning')}
        />
        
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            ${spentAmount.toLocaleString()} gastado
          </span>
          <span className={cn(
            'font-medium',
            isOverBudget ? 'text-warning' : 'text-success'
          )}>
            ${remaining.toLocaleString()} disponible
          </span>
        </div>
        
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">
            {percentage}% usado
          </span>
          <span className="text-xs text-muted-foreground">
            Total: ${totalAmount.toLocaleString()}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
