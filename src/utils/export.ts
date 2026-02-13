import type { Expense } from '@/types'
import { format, parseISO } from 'date-fns'

/**
 * Converts an array of expenses to a CSV string
 */
export function expensesToCSV(expenses: Expense[]): string {
  // Define CSV headers
  const headers = ['Date', 'Category', 'Description', 'Amount']

  // Sort expenses by date (most recent first)
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  // Format data rows
  const rows = sortedExpenses.map((expense) => {
    const date = format(parseISO(expense.date), 'yyyy-MM-dd')
    const category = expense.category
    // Escape description if it contains commas
    const description = expense.description.includes(',')
      ? `"${expense.description}"`
      : expense.description
    const amount = expense.amount.toFixed(2)

    return [date, category, description, amount].join(',')
  })

  // Combine headers and rows
  return [headers.join(','), ...rows].join('\n')
}

/**
 * Downloads the given content as a file
 */
export function downloadFile(content: string, filename: string, contentType: string): void {
  const blob = new Blob([content], { type: contentType })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()

  // Clean up
  URL.revokeObjectURL(url)
}

/**
 * Exports expenses to a CSV file and triggers download
 */
export function exportExpensesToCSV(expenses: Expense[], filename = 'expenses.csv'): void {
  const csvContent = expensesToCSV(expenses)
  downloadFile(csvContent, filename, 'text/csv;charset=utf-8;')
}

/**
 * Generates a filename with the current date
 */
export function getExportFilename(prefix = 'expenses', dateRange?: { from?: Date, to?: Date }): string {
  const now = new Date()
  const dateStr = format(now, 'yyyy-MM-dd')

  if (dateRange?.from && dateRange?.to) {
    const fromStr = format(dateRange.from, 'yyyy-MM-dd')
    const toStr = format(dateRange.to, 'yyyy-MM-dd')
    return `${prefix}_${fromStr}_to_${toStr}.csv`
  }

  return `${prefix}_${dateStr}.csv`
}
