"use client"

import { useMemo } from 'react'
import { format, parseISO } from 'date-fns'
import { useExpenses } from '@/context/expense-context'
import type { Category } from '@/types'

interface ExpenseSummaryProps {
  periodType: 'all' | 'month' | 'custom'
  customDateRange: {
    from: Date | undefined
    to: Date | undefined
  }
}

export default function ExpenseSummary({ periodType, customDateRange }: ExpenseSummaryProps) {
  const { expenses, getExpenseSummary } = useExpenses()

  const summary = useMemo(() => {
    if (periodType === 'all') {
      if (expenses.length === 0) {
        return { totalAmount: 0, categoryBreakdown: {}, dateRange: { from: '', to: '' } }
      }

      const sorted = [...expenses].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      )
      const from = new Date(sorted[0].date)
      const to = new Date(sorted[sorted.length - 1].date)
      return getExpenseSummary(from, to)
    }

    if (periodType === 'custom' && customDateRange.from && customDateRange.to) {
      return getExpenseSummary(customDateRange.from, customDateRange.to)
    }

    // Default to current month
    return getExpenseSummary()
  }, [periodType, customDateRange, getExpenseSummary, expenses])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount)
  }

  const categories = Object.entries(summary.categoryBreakdown)
    .map(([category, amount]) => ({
      category: category as Category,
      amount,
      percentage: summary.totalAmount > 0 ? (amount / summary.totalAmount) * 100 : 0,
    }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)

  const getCategoryColor = (category: Category): string => {
    const colors: Record<Category, string> = {
      Food: 'bg-blue-400',
      Transportation: 'bg-green-400',
      Housing: 'bg-red-400',
      Entertainment: 'bg-purple-400',
      Shopping: 'bg-yellow-400',
      Utilities: 'bg-indigo-400',
      Health: 'bg-pink-400',
      Education: 'bg-cyan-400',
      Travel: 'bg-amber-400',
      Other: 'bg-gray-400',
    }
    return colors[category]
  }

  const getPeriodText = () => {
    if (periodType === 'all') {
      return 'All time'
    }

    if (periodType === 'custom' && customDateRange.from && customDateRange.to) {
      return `${format(customDateRange.from, 'MMM d, yyyy')} - ${format(
        customDateRange.to,
        'MMM d, yyyy'
      )}`
    }

    return `${format(parseISO(summary.dateRange.from), 'MMMM yyyy')}`
  }

  return (
    <div className="glass-card p-6 rounded-2xl shadow-lg animate-fadeInUp space-y-6">
      <div>
        <h3 className="text-xl font-semibold tracking-tight">Summary</h3>
        <p className="text-sm text-muted-foreground">Period: {getPeriodText()}</p>
      </div>

      <div>
        <h4 className="text-lg font-medium">Total Expenses</h4>
        <p className="text-4xl font-bold text-primary">{formatCurrency(summary.totalAmount)}</p>
      </div>

      {categories.length > 0 ? (
        <div className="space-y-4">
          <h4 className="text-lg font-medium">Category Breakdown</h4>

          <div className="space-y-3">
            {categories.map(({ category, amount, percentage }) => (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="capitalize">{category}</span>
                  <span className="font-medium">{formatCurrency(amount)}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted relative overflow-hidden">
                  <div
                    className={`h-full transition-all duration-700 ease-in-out ${getCategoryColor(category)}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-muted-foreground text-sm">No expenses in this period</p>
        </div>
      )}
    </div>
  )
}
