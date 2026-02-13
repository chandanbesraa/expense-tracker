"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { toast } from 'sonner'
import { useExpenses } from '@/context/expense-context'
import { exportExpensesToCSV, getExportFilename } from '@/utils/export'
import { startOfMonth, endOfMonth, parseISO, isWithinInterval } from 'date-fns'

interface ExportMenuProps {
  customDateRange?: {
    from: Date | undefined
    to: Date | undefined
  }
}

export default function ExportMenu({ customDateRange }: ExportMenuProps) {
  const { expenses } = useExpenses()
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = (type: 'all' | 'month' | 'custom') => {
    try {
      setIsExporting(true)

      let filteredExpenses = expenses
      let filename = 'expenses_all.csv'

      if (type === 'month') {
        // Filter to current month
        const now = new Date()
        const firstDayOfMonth = startOfMonth(now)
        const lastDayOfMonth = endOfMonth(now)

        filteredExpenses = expenses.filter((expense) => {
          const expenseDate = parseISO(expense.date)
          return isWithinInterval(expenseDate, {
            start: firstDayOfMonth,
            end: lastDayOfMonth,
          })
        })

        filename = getExportFilename('expenses_current_month')
      } else if (type === 'custom' && customDateRange?.from && customDateRange?.to) {
        // Filter to custom date range
        filteredExpenses = expenses.filter((expense) => {
          const expenseDate = parseISO(expense.date)
          return isWithinInterval(expenseDate, {
            start: customDateRange.from as Date,
            end: customDateRange.to as Date,
          })
        })

        filename = getExportFilename('expenses', {
          from: customDateRange.from,
          to: customDateRange.to,
        })
      } else {
        // All expenses
        filename = getExportFilename('expenses_all')
      }

      if (filteredExpenses.length === 0) {
        toast.error('No expenses to export')
        return
      }

      exportExpensesToCSV(filteredExpenses, filename)
      toast.success('Expenses exported successfully!')
    } catch (error) {
      console.error('Export error:', error)
      toast.error('Failed to export expenses')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={isExporting}>
          {isExporting ? 'Exporting...' : 'Export'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Export Options</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleExport('all')}>
          All Expenses
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleExport('month')}>
          Current Month
        </DropdownMenuItem>
        {customDateRange?.from && customDateRange?.to && (
          <DropdownMenuItem onClick={() => handleExport('custom')}>
            Custom Date Range
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
