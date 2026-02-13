'use client';

import Link from 'next/link';
import { useExpenses } from '@/context/expense-context';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
  TimeScale,
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import { subMonths, eachDayOfInterval } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  TimeScale,
  Title,
  Tooltip,
  Legend
);

export default function StatisticsPage() {
  const { expenses } = useExpenses();

  const totalAmount = expenses.reduce((acc, e) => acc + e.amount, 0);

  const groupedByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const expense of expenses) {
      map[expense.category] = (map[expense.category] || 0) + expense.amount;
    }
    return map;
  }, [expenses]);

  const categoryLabels = Object.keys(groupedByCategory);
  const categoryData = Object.values(groupedByCategory);

  const barChartData = {
    labels: categoryLabels,
    datasets: [
      {
        label: 'Total Spent',
        data: categoryData,
        backgroundColor: 'rgba(59,130,246,0.7)',
        borderRadius: 8,
      },
    ],
  };

  const doughnutChartData = {
    labels: categoryLabels,
    datasets: [
      {
        data: categoryData,
        backgroundColor: [
          '#60a5fa',
          '#34d399',
          '#fbbf24',
          '#f87171',
          '#a78bfa',
          '#f472b6',
          '#fb923c',
          '#4ade80',
          '#22d3ee',
          '#818cf8',
        ],
        borderWidth: 1,
      },
    ],
  };

  const dailySpendingMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of expenses) {
      const date = new Date(e.date).toISOString().split('T')[0];
      map[date] = (map[date] || 0) + e.amount;
    }
    return map;
  }, [expenses]);

  const startDate = subMonths(new Date(), 1);
  const endDate = new Date();
  const dateLabels = eachDayOfInterval({ start: startDate, end: endDate });

  const cumulativeData = dateLabels.reduce(
    (acc, date, i) => {
      const key = date.toISOString().split('T')[0];
      const prev = acc.data[i - 1] || 0;
      acc.labels.push(key);
      acc.data.push(prev + (dailySpendingMap[key] || 0));
      return acc;
    },
    { labels: [], data: [] } as { labels: string[]; data: number[] }
  );

  const kpi = {
    total: totalAmount,
    avgDaily:
      expenses.length > 0
        ? totalAmount / new Set(expenses.map((e) => e.date.split('T')[0])).size
        : 0,
    highestDay: Object.entries(dailySpendingMap).sort((a, b) => b[1] - a[1])[0],
    topCategory: Object.entries(groupedByCategory).sort(
      (a, b) => b[1] - a[1]
    )[0],
  };

  return (
    <div className="p-6 space-y-6">
      {/* Top bar with Back Button */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Statistics</h1>
        <Link
          href="/"
          className="px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all shadow"
        >
          ← Back to Home
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Total Expenses</CardTitle>
            <CardDescription>{formatCurrency(kpi.total)}</CardDescription>
          </CardHeader>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Avg Daily Expense</CardTitle>
            <CardDescription>{formatCurrency(kpi.avgDaily)}</CardDescription>
          </CardHeader>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Top Spending Day</CardTitle>
            <CardDescription>
              {kpi.highestDay
                ? `${kpi.highestDay[0]} - ${formatCurrency(kpi.highestDay[1])}`
                : 'N/A'}
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Top Category</CardTitle>
            <CardDescription>
              {kpi.topCategory
                ? `${kpi.topCategory[0]} - ${formatCurrency(kpi.topCategory[1])}`
                : 'N/A'}
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Category Wise Bar Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <Bar data={barChartData} />
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Category Wise Pie Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <Doughnut data={doughnutChartData} />
          </CardContent>
        </Card>

        <Card className="col-span-full">
          <CardHeader>
            <CardTitle>Cumulative Spending Line Chart</CardTitle>
          </CardHeader>
          <CardContent>
            <Bar
              data={{
                labels: cumulativeData.labels,
                datasets: [
                  {
                    label: 'Cumulative Spending',
                    data: cumulativeData.data,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59,130,246,0.2)',
                  },
                ],
              }}
              options={{
                scales: {
                  x: {
                    type: 'time',
                    time: { unit: 'day' },
                  },
                },
              }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
