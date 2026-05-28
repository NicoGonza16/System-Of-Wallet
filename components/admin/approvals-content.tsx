'use client'

import * as React from 'react'
import { useApp } from '@/lib/app-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { EmptyState } from '@/components/shared/empty-state'
import { Check, X, MessageSquare, Receipt, CheckSquare, Search } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import type { Expense } from '@/lib/types'

export function ApprovalsContent() {
  const { expenses, approveExpense, rejectExpense } = useApp()
  const [search, setSearch] = React.useState('')
  const [rejectModal, setRejectModal] = React.useState<Expense | null>(null)
  const [rejectComment, setRejectComment] = React.useState('')

  const pendingExpenses = expenses.filter(e => 
    e.status === 'pending' &&
    (e.description.toLowerCase().includes(search.toLowerCase()) ||
     e.userName.toLowerCase().includes(search.toLowerCase()))
  )

  const handleReject = () => {
    if (rejectModal) {
      rejectExpense(rejectModal.id, rejectComment)
      setRejectModal(null)
      setRejectComment('')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Aprobaciones</h1>
          <p className="text-muted-foreground">
            Revisa y aprueba gastos pendientes
          </p>
        </div>
        <Badge variant="secondary" className="text-base px-4 py-2">
          {pendingExpenses.length} pendientes
        </Badge>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar gastos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Pending List */}
      {pendingExpenses.length === 0 ? (
        <EmptyState
          icon={<CheckSquare className="h-8 w-8 text-muted-foreground" />}
          title="No hay gastos pendientes"
          description="Todos los gastos han sido revisados."
        />
      ) : (
        <div className="grid gap-4">
          {pendingExpenses.map((expense) => (
            <Card key={expense.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row">
                  {/* Main Info */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {expense.userName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{expense.userName}</p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(expense.createdAt), "dd MMM yyyy 'a las' HH:mm", { locale: es })}
                          </p>
                        </div>
                      </div>
                      <p className="text-2xl font-bold">
                        ${expense.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
                      </p>
                    </div>

                    <h3 className="font-medium mb-2">{expense.description}</h3>
                    
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="px-2 py-1 rounded-full bg-secondary">{expense.category}</span>
                      <span>{expense.merchant}</span>
                      <span>•</span>
                      <span>{format(new Date(expense.date), 'dd MMM yyyy', { locale: es })}</span>
                    </div>

                    {/* Receipt Preview */}
                    {expense.receiptUrl && (
                      <div className="mt-4">
                        <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                          <Receipt className="h-4 w-4" />
                          Comprobante adjunto
                        </p>
                        <img 
                          src={expense.receiptUrl} 
                          alt="Recibo" 
                          className="max-h-32 rounded-lg border border-border"
                        />
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col items-center justify-end gap-2 p-4 bg-secondary/30 lg:w-40">
                    <Button
                      className="flex-1 lg:w-full"
                      onClick={() => approveExpense(expense.id)}
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Aprobar
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 lg:w-full"
                      onClick={() => setRejectModal(expense)}
                    >
                      <X className="mr-2 h-4 w-4" />
                      Rechazar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Reject Modal */}
      <Dialog open={!!rejectModal} onOpenChange={(open) => !open && setRejectModal(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rechazar Gasto</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 rounded-lg bg-secondary/50">
              <p className="font-medium">{rejectModal?.description}</p>
              <p className="text-sm text-muted-foreground mt-1">
                ${rejectModal?.amount.toLocaleString('es-MX', { minimumFractionDigits: 2 })} - {rejectModal?.userName}
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Motivo del rechazo
              </label>
              <Textarea
                placeholder="Escribe el motivo del rechazo..."
                value={rejectComment}
                onChange={(e) => setRejectComment(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectModal(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleReject}>
              Rechazar Gasto
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
