"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Settings } from "lucide-react"
import { useExpenses } from "@/context/expense-context"
import BudgetModal from "@/components/budget-modal"

export default function SettingsMenu() {
  const { loadSampleData, clearAllData } = useExpenses()
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)
  const [showBudgetModal, setShowBudgetModal] = useState(false)

  const handleResetClick = () => {
    setConfirmResetOpen(true)
  }

  const handleConfirmReset = () => {
    clearAllData()
    setConfirmResetOpen(false)
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
            <span className="sr-only">Settings</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Settings</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={loadSampleData}>
            Load Sample Data
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={handleResetClick}
            className="text-destructive focus:text-destructive"
          >
            Reset All Data
          </DropdownMenuItem>
          {/* <DropdownMenuItem onClick={() => setShowBudgetModal(true)}>
            Add Budget
          </DropdownMenuItem> */}
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={confirmResetOpen} onOpenChange={setConfirmResetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action will permanently delete all your expense data and cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button variant="destructive" onClick={handleConfirmReset}>
              Yes, Reset All Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Budget Modal */}
      <BudgetModal open={showBudgetModal} onClose={() => setShowBudgetModal(false)} />
    </>
  )
}
