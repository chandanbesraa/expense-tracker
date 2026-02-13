"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useExpenses } from "@/context/expense-context"
import { Input } from "@/components/ui/input"

interface BudgetModalProps {
  open: boolean
  onClose: () => void
}

export default function BudgetModal({ open, onClose }: BudgetModalProps) {
  const { monthlyBudget, yearlyBudget, setBudgets } = useExpenses()

  const [monthly, setMonthly] = useState<number | null>(monthlyBudget || null)
  const [yearly, setYearly] = useState<number | null>(yearlyBudget || null)

  // ✅ Only update state if budget values change — avoid updating on open
  useEffect(() => {
    if (monthlyBudget !== null) setMonthly(monthlyBudget)
    if (yearlyBudget !== null) setYearly(yearlyBudget)
  }, [monthlyBudget, yearlyBudget])

  // ✅ Optionally reset when dialog closes
  const handleClose = () => {
    onClose()
    setMonthly(monthlyBudget || null)
    setYearly(yearlyBudget || null)
  }

  const handleSave = () => {
    setBudgets(monthly || 0, yearly || 0)
    handleClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Set Budget</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Monthly Budget (₹)
            </label>
            <Input
              type="number"
              placeholder="Monthly Budget"
              value={monthly ?? ""}
              onChange={(e) =>
                setMonthly(
                  e.target.value === "" ? null : parseFloat(e.target.value)
                )
              }
              className="mt-1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Yearly Budget (₹)
            </label>
            <Input
              type="number"
              placeholder="Yearly Budget"
              value={yearly ?? ""}
              onChange={(e) =>
                setYearly(
                  e.target.value === "" ? null : parseFloat(e.target.value)
                )
              }
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
