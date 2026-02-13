"use client"

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { useExpenses } from '@/context/expense-context'
import type { Expense, Category } from '@/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DatePicker } from '@/components/ui/date-picker'

interface ExpenseFormProps {
  expenseToEdit?: Expense
  onSuccess: () => void
}

type FormValues = {
  amount: string
  description: string
  category: Category
  date: Date | undefined
}

const CATEGORIES: Category[] = [
  'Food',
  'Transportation',
  'Housing',
  'Entertainment',
  'Shopping',
  'Utilities',
  'Health',
  'Education',
  'Travel',
  'Other',
]

export default function ExpenseForm({ expenseToEdit, onSuccess }: ExpenseFormProps) {
  const { addExpense, updateExpense } = useExpenses()
  const [date, setDate] = useState<Date | undefined>(
    expenseToEdit ? new Date(expenseToEdit.date) : new Date()
  )

  const form = useForm<FormValues>({
    defaultValues: {
      amount: expenseToEdit ? String(expenseToEdit.amount) : '',
      description: expenseToEdit?.description || '',
      category: expenseToEdit?.category || 'Other',
      date: expenseToEdit ? new Date(expenseToEdit.date) : new Date(),
    },
  })

  const onSubmit = (data: FormValues) => {
    if (!date) {
      toast.error('Please select a date')
      return
    }

    try {
      const amount = Number.parseFloat(data.amount)

      if (Number.isNaN(amount) || amount <= 0) {
        toast.error('Please enter a valid amount')
        return
      }

      if (expenseToEdit) {
        updateExpense({
          ...expenseToEdit,
          amount,
          description: data.description,
          category: data.category,
          date: date.toISOString(),
        })
        toast.success('Expense updated')
      } else {
        addExpense({
          amount,
          description: data.description,
          category: data.category,
          date: date.toISOString(),
        })
        toast.success('Expense added')
      }

      form.reset({
        amount: '',
        description: '',
        category: 'Other',
        date: new Date(),
      })
      setDate(new Date())
      onSuccess()
    } catch (error) {
      toast.error('Something went wrong')
      console.error(error)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Amount</FormLabel>
                <FormControl>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2">₹</span>
                    <Input
                      placeholder="0.00"
                      {...field}
                      type="number"
                      step="0.01"
                      min="0"
                      className="pl-8"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {CATEGORIES.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input placeholder="What did you spend on?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="date"
          render={() => (
            <FormItem className="flex flex-col">
              <FormLabel>Date</FormLabel>
              <DatePicker date={date} setDate={setDate} />
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit">
            {expenseToEdit ? 'Update Expense' : 'Add Expense'}
          </Button>
        </div>
      </form>
    </Form>
  )
}
