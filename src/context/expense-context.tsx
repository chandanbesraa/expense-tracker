"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { v4 as uuidv4 } from "uuid"
import type { Expense, Category, ExpenseSummary } from "@/types"
import {
  startOfMonth,
  endOfMonth,
  parseISO,
  isWithinInterval,
  startOfYear,
  endOfYear,
} from "date-fns"
import { generateSampleExpenses } from "@/utils/sample-data"
import { toast } from "sonner"

interface ExpenseContextType {
  expenses: Expense[]
  addExpense: (expense: Omit<Expense, "id" | "createdAt">) => void
  deleteExpense: (id: string) => void
  updateExpense: (expense: Expense) => void
  getExpenseSummary: (from?: Date, to?: Date) => ExpenseSummary
  loadSampleData: () => void
  clearAllData: () => void
  monthlyBudget: number
  yearlyBudget: number
  setBudgets: (monthly: number, yearly: number) => void
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined)

export const ExpenseProvider = ({ children }: { children: React.ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  const [monthlyBudget, setMonthlyBudget] = useState(0)
  const [yearlyBudget, setYearlyBudget] = useState(0)

  useEffect(() => {
    const storedExpenses = localStorage.getItem("expenses")
    const storedMonthlyBudget = localStorage.getItem("monthlyBudget")
    const storedYearlyBudget = localStorage.getItem("yearlyBudget")

    if (storedExpenses) {
      setExpenses(JSON.parse(storedExpenses))
    } else {
      const sampleData = generateSampleExpenses(50)
      setExpenses(sampleData)
      toast("Welcome to Expense Tracker!", {
        description: "Sample data has been loaded to help you get started.",
        duration: 5000,
      })
    }

    if (storedMonthlyBudget) setMonthlyBudget(parseFloat(storedMonthlyBudget))
    if (storedYearlyBudget) setYearlyBudget(parseFloat(storedYearlyBudget))

    setIsInitialized(true)
  }, [])

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("expenses", JSON.stringify(expenses))
    }
  }, [expenses, isInitialized])

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("monthlyBudget", monthlyBudget.toString())
      localStorage.setItem("yearlyBudget", yearlyBudget.toString())
    }
  }, [monthlyBudget, yearlyBudget, isInitialized])

  const setBudgets = (monthly: number, yearly: number) => {
    setMonthlyBudget(monthly)
    setYearlyBudget(yearly)
    toast.success("Budgets saved successfully.")
  }

  const addExpense = (expense: Omit<Expense, "id" | "createdAt">) => {
    const newExpense: Expense = {
      ...expense,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    }
    setExpenses((prev) => [...prev, newExpense])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const updateExpense = (updatedExpense: Expense) => {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === updatedExpense.id ? updatedExpense : expense
      )
    )
  }

  const getExpenseSummary = (from?: Date, to?: Date): ExpenseSummary => {
    const currentDate = new Date()
    const startDate = from || startOfMonth(currentDate)
    const endDate = to || endOfMonth(currentDate)

    const filteredExpenses = expenses.filter((expense) => {
      const expenseDate = parseISO(expense.date)
      return isWithinInterval(expenseDate, { start: startDate, end: endDate })
    })

    const totalAmount = filteredExpenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    )

    const categoryBreakdown = filteredExpenses.reduce(
      (acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount
        return acc
      },
      {} as Record<Category, number>
    )

    const allCategories: Category[] = [
      "Food",
      "Transportation",
      "Housing",
      "Entertainment",
      "Shopping",
      "Utilities",
      "Health",
      "Education",
      "Travel",
      "Other",
    ]

    for (const category of allCategories) {
      if (!(category in categoryBreakdown)) {
        categoryBreakdown[category] = 0
      }
    }

    return {
      totalAmount,
      categoryBreakdown,
      dateRange: {
        from: startDate.toISOString(),
        to: endDate.toISOString(),
      },
    }
  }

  const loadSampleData = () => {
    const sampleData = generateSampleExpenses(50)
    setExpenses(sampleData)
    toast.success("Sample data loaded successfully!")
  }

  const clearAllData = () => {
    if (window.confirm("Are you sure you want to clear all expense data?")) {
      setExpenses([])
      toast.success("All expense data has been cleared")
    }
  }

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        deleteExpense,
        updateExpense,
        getExpenseSummary,
        loadSampleData,
        clearAllData,
        monthlyBudget,
        yearlyBudget,
        setBudgets,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  )
}

export const useExpenses = () => {
  const context = useContext(ExpenseContext)
  if (context === undefined) {
    throw new Error("useExpenses must be used within an ExpenseProvider")
  }
  return context
}
