// User Types
export type UserRole = 'user' | 'admin'
export type UserStatus = 'active' | 'inactive'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  avatar?: string
  createdAt: Date
}

// Expense Types
export type ExpenseStatus = 'pending' | 'approved' | 'rejected' | 'deleted'

export interface Expense {
  id: string
  description: string
  amount: number
  category: string
  merchant: string
  date: Date
  status: ExpenseStatus
  userId: string
  userName: string
  receiptUrl?: string
  comments?: string
  createdAt: Date
  updatedAt: Date
}

// Budget Types
export interface Budget {
  id: string
  name: string
  category: string
  totalAmount: number
  spentAmount: number
  startDate: Date
  endDate: Date
  userId?: string
}

// Category Types
export interface Category {
  id: string
  name: string
  description?: string
  color: string
  icon?: string
  createdAt: Date
}

// Log Types
export type LogAction = 'create' | 'update' | 'delete' | 'approve' | 'reject' | 'login' | 'logout'

export interface AuditLog {
  id: string
  action: LogAction
  userId: string
  userName: string
  resourceType: string
  resourceId: string
  description: string
  timestamp: Date
}

// Report Types
export interface ReportFilters {
  startDate?: Date
  endDate?: Date
  category?: string
  status?: ExpenseStatus
  userId?: string
}

// Notification Types
export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: Date
}
