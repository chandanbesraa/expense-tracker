'use client'

import { useState, useEffect } from 'react'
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
import { useForm } from 'react-hook-form'

interface BudgetFormProps {
  initialMonthly?: number
  initialYearly?: number
  onSave: (monthly: number, yearly: number) => void
}

type FormValues = {
  monthly: string
  yearly: string
}

export default function BudgetForm({ onSave, initialMonthly = 0, initialYearly = 0 }: BudgetFormProps) {
  const form = useForm<FormValues>({
    defaultValues: {
      monthly: initialMonthly.toString(),
      yearly: initialYearly.toString(),
    },
  })

  const onSubmit = (data: FormValues) => {
    const monthly = Number(data.monthly)
    const yearly = Number(data.yearly)

    if (isNaN(monthly) || isNaN(yearly)) return

    onSave(monthly, yearly)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="monthly"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Monthly Budget (₹)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter monthly budget"
                  {...field}
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="yearly"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Yearly Budget (₹)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter yearly budget"
                  {...field}
                  inputMode="decimal"
                  step="0.01"
                  min="0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit">Save Budget</Button>
        </div>
      </form>
    </Form>
  )
}
