'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useExpenses } from '@/context/expense-context';
import { DatePicker } from '@/components/ui/date-picker';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ExpenseList from '@/components/expense-list';
import ExpenseForm from '@/components/expense-form';
import ExpenseSummary from '@/components/expense-summary';
import ExportMenu from '@/components/export-menu';
import SettingsMenu from '@/components/settings-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { startOfMonth, endOfMonth } from 'date-fns';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import BudgetModal from '@/components/budget-modal';
import Preloader from '@/components/Preloader'; // ✅ Custom animated intro

export default function Home() {
  const { expenses, monthlyBudget, yearlyBudget, getExpenseSummary } = useExpenses();

  const [showIntro, setShowIntro] = useState(true); // ✅ NEW: Intro state
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'all' | 'month' | 'custom'>('month');
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 3500); // ✅ Hide intro after 3.5s
    return () => clearTimeout(timer);
  }, []);

  const currentMonth = new Date();
  const monthSummary = getExpenseSummary(startOfMonth(currentMonth), endOfMonth(currentMonth));
  const yearlySummary = getExpenseSummary(
    new Date(currentMonth.getFullYear(), 0, 1),
    new Date(currentMonth.getFullYear(), 11, 31)
  );

  const overMonthly = monthlyBudget !== null && monthSummary.totalAmount > monthlyBudget;
  const overYearly = yearlyBudget !== null && yearlySummary.totalAmount > yearlyBudget;

  if (showIntro) return <Preloader />; // ✅ Only show intro initially

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white/10 dark:bg-black/30 backdrop-blur-md p-4 border-r border-border shadow-md hidden sm:flex flex-col justify-between">
        <div className="flex flex-col gap-4">
          <div className="text-2xl font-bold text-center text-primary">Expense Tracker</div>
          <div className="h-4"></div>
          <Button onClick={() => setShowExpenseModal(true)} className="w-full bg-purple-600 hover:bg-purple-700 text-white">
            + Add Expense
          </Button>
          <Button onClick={() => setShowBudgetModal(true)} className="w-full bg-purple-600 hover:bg-purple-700 text-white">
            + Add Budget
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/stats">📊 View Statistics</Link>
          </Button>
          <ExportMenu customDateRange={selectedPeriod === 'custom' ? dateRange : undefined} />
          <SettingsMenu />
        </div>

        <div className="mt-4 text-center">
          <DropdownMenu>
            <DropdownMenuTrigger className="mx-auto focus:outline-none">
              <Avatar>
                <AvatarFallback className="bg-purple-600 text-white">RK</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white/10 backdrop-blur-md border border-border mt-2 p-2 rounded-xl">
              <DropdownMenuItem>👤 Profile</DropdownMenuItem>
              <DropdownMenuItem><SettingsMenu /></DropdownMenuItem>
              <DropdownMenuItem className="text-red-500">🚪 Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto p-6">
        {(overMonthly || overYearly) && (
          <div className="mb-6 space-y-3">
            {overMonthly && (
              <div className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-md p-3 animate-fade-in">
                ⚠️ You've exceeded your <strong>monthly</strong> budget by ₹
                {(monthSummary.totalAmount - (monthlyBudget ?? 0)).toFixed(2)}
              </div>
            )}
            {overYearly && (
              <div className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-md p-3 animate-fade-in">
                ⚠️ You've exceeded your <strong>yearly</strong> budget by ₹
                {(yearlySummary.totalAmount - (yearlyBudget ?? 0)).toFixed(2)}
              </div>
            )}
          </div>
        )}

        {/* FILTERS */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h1 className="text-3xl font-bold">Your Expenses</h1>
            <div className="flex gap-2">
              {(['all', 'month', 'custom'] as Array<'all' | 'month' | 'custom'>).map((period) => (
                <Button
                  key={period}
                  className={`px-4 py-2 rounded-md ${
                    selectedPeriod === period
                      ? 'bg-purple-600 text-white'
                      : 'bg-zinc-800 text-white'
                  }`}
                  onClick={() => setSelectedPeriod(period)}
                >
                  {period === 'all' ? 'All' : period === 'month' ? 'This Month' : 'Custom'}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* CUSTOM DATES */}
        {selectedPeriod === 'custom' && (
          <div className="flex flex-wrap items-end gap-4 mb-6">
            <div>
              <p className="text-sm mb-1">From:</p>
              <DatePicker
                date={dateRange.from}
                setDate={(date) => setDateRange((prev) => ({ ...prev, from: date }))}
              />
            </div>
            <div>
              <p className="text-sm mb-1">To:</p>
              <DatePicker
                date={dateRange.to}
                setDate={(date) => setDateRange((prev) => ({ ...prev, to: date }))}
              />
            </div>
            <Button variant="ghost" onClick={() => setDateRange({ from: undefined, to: undefined })}>
              Reset
            </Button>
          </div>
        )}

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 backdrop-blur-md bg-white/5 border border-border shadow-xl">
            <CardContent className="mt-4">
              <ExpenseList periodType={selectedPeriod} customDateRange={dateRange} />
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/5 border border-border shadow-xl">
            <CardHeader>
              <CardTitle>Expense Summary</CardTitle>
              <CardDescription>Overview of spending</CardDescription>
            </CardHeader>
            <CardContent>
              <ExpenseSummary periodType={selectedPeriod} customDateRange={dateRange} />
            </CardContent>
          </Card>
        </div>
      </main>

      {/* MODALS */}
      <Dialog open={showExpenseModal} onOpenChange={setShowExpenseModal}>
        <DialogContent className="sm:max-w-lg rounded-2xl bg-white/10 backdrop-blur-md border border-border shadow-xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">Add New Expense</DialogTitle>
          </DialogHeader>
          <ExpenseForm onSuccess={() => setShowExpenseModal(false)} />
        </DialogContent>
      </Dialog>

      <BudgetModal open={showBudgetModal} onClose={() => setShowBudgetModal(false)} />
    </div>
  );
}
