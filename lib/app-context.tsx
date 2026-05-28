'use client'

import * as React from 'react'
import type { User, Expense, Budget, Category, Notification } from './types'
import { mockUsers, mockExpenses, mockBudgets, mockCategories, mockNotifications } from './mock-data'

interface AppContextType {
  // Auth
  currentUser: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  
  // Theme
  theme: 'light' | 'dark'
  toggleTheme: () => void
  
  // Expenses
  expenses: Expense[]
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateExpense: (id: string, expense: Partial<Expense>) => void
  deleteExpense: (id: string) => void
  approveExpense: (id: string) => void
  rejectExpense: (id: string, comment?: string) => void
  
  // Budgets
  budgets: Budget[]
  updateBudget: (id: string, budget: Partial<Budget>) => void
  
  // Categories
  categories: Category[]
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => void
  updateCategory: (id: string, category: Partial<Category>) => void
  deleteCategory: (id: string) => void
  
  // Users (admin)
  users: User[]
  updateUser: (id: string, user: Partial<User>) => void
  
  // Notifications
  notifications: Notification[]
  markNotificationRead: (id: string) => void
  
  // Sidebar
  sidebarCollapsed: boolean
  toggleSidebar: () => void
}

const AppContext = React.createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = React.useState<User | null>(mockUsers[0])
  const [theme, setTheme] = React.useState<'light' | 'dark'>('dark')
  const [expenses, setExpenses] = React.useState<Expense[]>(mockExpenses)
  const [budgets, setBudgets] = React.useState<Budget[]>(mockBudgets)
  const [categories, setCategories] = React.useState<Category[]>(mockCategories)
  const [users, setUsers] = React.useState<User[]>(mockUsers)
  const [notifications, setNotifications] = React.useState<Notification[]>(mockNotifications)
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)

  // Apply theme to document
  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const login = async (email: string, _password: string): Promise<boolean> => {
    const user = mockUsers.find(u => u.email === email)
    if (user) {
      setCurrentUser(user)
      return true
    }
    return false
  }

  const logout = () => {
    setCurrentUser(null)
  }

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const addExpense = (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setExpenses(prev => [newExpense, ...prev])
  }

  const updateExpense = (id: string, expense: Partial<Expense>) => {
    setExpenses(prev => prev.map(e => 
      e.id === id ? { ...e, ...expense, updatedAt: new Date() } : e
    ))
  }

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.map(e => 
      e.id === id ? { ...e, status: 'deleted', updatedAt: new Date() } : e
    ))
  }

  const approveExpense = (id: string) => {
    updateExpense(id, { status: 'approved' })
  }

  const rejectExpense = (id: string, comment?: string) => {
    updateExpense(id, { status: 'rejected', comments: comment })
  }

  const updateBudget = (id: string, budget: Partial<Budget>) => {
    setBudgets(prev => prev.map(b => 
      b.id === id ? { ...b, ...budget } : b
    ))
  }

  const addCategory = (category: Omit<Category, 'id' | 'createdAt'>) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setCategories(prev => [...prev, newCategory])
  }

  const updateCategory = (id: string, category: Partial<Category>) => {
    setCategories(prev => prev.map(c => 
      c.id === id ? { ...c, ...category } : c
    ))
  }

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id))
  }

  const updateUser = (id: string, user: Partial<User>) => {
    setUsers(prev => prev.map(u => 
      u.id === id ? { ...u, ...user } : u
    ))
  }

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const toggleSidebar = () => {
    setSidebarCollapsed(prev => !prev)
  }

  return (
    <AppContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      login,
      logout,
      theme,
      toggleTheme,
      expenses,
      addExpense,
      updateExpense,
      deleteExpense,
      approveExpense,
      rejectExpense,
      budgets,
      updateBudget,
      categories,
      addCategory,
      updateCategory,
      deleteCategory,
      users,
      updateUser,
      notifications,
      markNotificationRead,
      sidebarCollapsed,
      toggleSidebar,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = React.useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
