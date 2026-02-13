"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  format,
  parseISO,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
} from "date-fns";
import { useExpenses } from "@/context/expense-context";
import type { Expense } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ExpenseForm from "./expense-form";
import { cn } from "@/lib/utils";
import { categoryColors } from "@/lib/categoryColors";

interface ExpenseListProps {
  periodType: "all" | "month" | "custom";
  customDateRange: {
    from: Date | undefined;
    to: Date | undefined;
  };
}

export default function ExpenseList({
  periodType,
  customDateRange,
}: ExpenseListProps) {
  const { expenses, deleteExpense } = useExpenses();
  const [editExpense, setEditExpense] = useState<Expense | null>(null);

  const filteredExpenses = expenses.filter((expense) => {
    const expenseDate = parseISO(expense.date);

    if (periodType === "month") {
      const now = new Date();
      return isWithinInterval(expenseDate, {
        start: startOfMonth(now),
        end: endOfMonth(now),
      });
    }

    if (periodType === "custom" && customDateRange.from && customDateRange.to) {
      return isWithinInterval(expenseDate, {
        start: customDateRange.from,
        end: customDateRange.to,
      });
    }

    return true;
  });

  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      deleteExpense(id);
      toast.success("Expense deleted");
    }
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);

  return (
    <div className="glass-card p-4 md:p-6 w-full animate-fadeInUp">
      <h2 className="text-xl font-bold mb-2 text-white">Expense List</h2>
      <p className="text-muted-foreground mb-4">Review your spending details</p>

      {sortedExpenses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            No expenses found for this period
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow className="text-white/90">
                <TableHead className="px-4 py-2">Date</TableHead>
                <TableHead className="px-4 py-2">Category</TableHead>
                <TableHead className="px-4 py-2">Description</TableHead>
                <TableHead className="px-4 py-2 text-right">Amount</TableHead>
                <TableHead className="px-4 py-2 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedExpenses.map((expense) => (
                <TableRow
                  key={expense.id}
                  className="hover:bg-white/5 transition-colors duration-150"
                >
                  <TableCell className="px-4 py-2 text-white/90">
                    {format(parseISO(expense.date), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell className="px-4 py-2">
                    <span
                      className={cn(
                        "px-3 py-1 text-sm rounded-full font-medium capitalize inline-block text-white shadow-sm ring-1 ring-white/10",
                        categoryColors[expense.category as keyof typeof categoryColors] ||
                          "bg-gray-500"
                      )}
                    >
                      {expense.category}
                    </span>
                  </TableCell>
                  <TableCell className="px-4 py-2 text-white/80">
                    {expense.description}
                  </TableCell>
                  <TableCell className="px-4 py-2 text-right text-white/90">
                    {formatCurrency(expense.amount)}
                  </TableCell>
                  <TableCell className="px-4 py-2">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-md border hover:bg-muted/20 text-white"
                        onClick={() => setEditExpense(expense)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="rounded-md bg-destructive hover:bg-destructive/90 text-white"
                        onClick={() => handleDelete(expense.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog
        open={!!editExpense}
        onOpenChange={(open) => !open && setEditExpense(null)}
      >
        <DialogContent className="animate-fadeInUp">
          <DialogHeader>
            <DialogTitle>Edit Expense</DialogTitle>
            <DialogDescription>
              Make changes to your expense here.
            </DialogDescription>
          </DialogHeader>
          {editExpense && (
            <ExpenseForm
              expenseToEdit={editExpense}
              onSuccess={() => setEditExpense(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
