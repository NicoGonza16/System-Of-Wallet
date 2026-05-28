'use client'

import * as React from 'react'
import { mockLogs } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { EmptyState } from '@/components/shared/empty-state'
import { Search, Filter, ScrollText, Download } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import type { LogAction } from '@/lib/types'

const actionConfig: Record<LogAction, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  create: { label: 'Crear', variant: 'default' },
  update: { label: 'Actualizar', variant: 'secondary' },
  delete: { label: 'Eliminar', variant: 'destructive' },
  approve: { label: 'Aprobar', variant: 'default' },
  reject: { label: 'Rechazar', variant: 'destructive' },
  login: { label: 'Inicio Sesión', variant: 'outline' },
  logout: { label: 'Cerrar Sesión', variant: 'outline' },
}

export function LogsContent() {
  const [search, setSearch] = React.useState('')
  const [actionFilter, setActionFilter] = React.useState<string>('all')

  const filteredLogs = mockLogs.filter(log => {
    const matchesSearch = log.description.toLowerCase().includes(search.toLowerCase()) ||
      log.userName.toLowerCase().includes(search.toLowerCase())
    const matchesAction = actionFilter === 'all' || log.action === actionFilter
    return matchesSearch && matchesAction
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Logs del Sistema</h1>
          <p className="text-muted-foreground">
            Historial de acciones y eventos
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Exportar
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar en logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-[160px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Acción" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="create">Crear</SelectItem>
            <SelectItem value="update">Actualizar</SelectItem>
            <SelectItem value="delete">Eliminar</SelectItem>
            <SelectItem value="approve">Aprobar</SelectItem>
            <SelectItem value="reject">Rechazar</SelectItem>
            <SelectItem value="login">Inicio Sesión</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      {filteredLogs.length === 0 ? (
        <EmptyState
          icon={<ScrollText className="h-8 w-8 text-muted-foreground" />}
          title="No hay logs"
          description="No se encontraron registros con los filtros seleccionados."
        />
      ) : (
        <div className="rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha y Hora</TableHead>
                <TableHead>Acción</TableHead>
                <TableHead>Usuario</TableHead>
                <TableHead>Recurso</TableHead>
                <TableHead>Descripción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => {
                const { label, variant } = actionConfig[log.action]
                return (
                  <TableRow key={log.id}>
                    <TableCell className="whitespace-nowrap">
                      <div>
                        <p className="font-medium">
                          {format(new Date(log.timestamp), 'dd MMM yyyy', { locale: es })}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(log.timestamp), 'HH:mm:ss')}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={variant}>{label}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{log.userName}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 rounded bg-secondary text-xs">
                        {log.resourceType}
                      </span>
                    </TableCell>
                    <TableCell className="max-w-xs truncate text-muted-foreground">
                      {log.description}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
