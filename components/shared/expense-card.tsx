'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import type { ExpenseStatus } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Check, X, MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface ExpenseCardProps {
  id: string
  description: string
  amount: number
  category: string
  merchant: string
  date: Date
  status: ExpenseStatus
  userName?: string
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  showActions?: boolean
  isAdmin?: boolean
  className?: string
}

const statusConfig: Record<ExpenseStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  pending: { label: 'Pendiente', variant: 'secondary' },
  approved: { label: 'Aprobado', variant: 'default' },
  rejected: { label: 'Rechazado', variant: 'destructive' },
  deleted: { label: 'Eliminado', variant: 'outline' },
}

export function ExpenseCard({
  id,
  description,
  amount,
  category,
  merchant,
  date,
  status,
  userName,
  onApprove,
  onReject,
  onEdit,
  onDelete,
  showActions = true,
  isAdmin = false,
  className,
}: ExpenseCardProps) {
  const { label, variant } = statusConfig[status]

  return (
    <Card className={cn('overflow-hidden transition-all hover:shadow-md', className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-sm truncate">{description}</h3>
              <Badge variant={variant} className="shrink-0 text-xs">
                {label}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mb-2">{merchant}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="px-2 py-0.5 rounded-full bg-secondary">{category}</span>
              <span>{format(new Date(date), 'dd MMM yyyy', { locale: es })}</span>
              {userName && <span>• {userName}</span>}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold whitespace-nowrap">
              ${amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
            </span>
            
            {showActions && (
              <>
                {isAdmin && status === 'pending' ? (
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-success hover:text-success hover:bg-success/10"
                      onClick={() => onApprove?.(id)}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => onReject?.(id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : status === 'pending' && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit?.(id)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => onDelete?.(id)}
                        className="text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
