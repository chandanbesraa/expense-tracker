import type { Expense, Category } from '@/types'
import { v4 as uuidv4 } from 'uuid'
import { subDays, subMonths, subYears, format } from 'date-fns'

/**
 * Generate a random number between min and max (inclusive)
 */
function randomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Pick a random item from an array
 */
function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

/**
 * Generate a random date between start and now
 */
function randomDate(start: Date, end: Date = new Date()): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
}

/**
 * Get a random description for a category
 */
function getDescriptionForCategory(category: Category): string {
  const descriptions: Record<Category, string[]> = {
    Food: [
      'Grocery shopping',
      'Restaurant dinner',
      'Chai and snacks',
      'Lunch at office canteen',
      'Food delivery',
      'Street food',
      'Sweets and desserts',
      'Family dinner',
    ],
    Transportation: [
      'Petrol/Diesel',
      'Auto ride',
      'Cab booking',
      'Metro card recharge',
      'Bus pass',
      'Bike service',
      'Parking fee',
      'Toll payment',
    ],
    Housing: [
      'Monthly rent',
      'Home loan EMI',
      'Property maintenance',
      'Electricity bill',
      'Home repairs',
      'New furniture',
      'Maid service',
      'Home decor',
    ],
    Entertainment: [
      'Movie tickets',
      'OTT subscription',
      'Music streaming',
      'Gaming',
      'Mall visit',
      'Amusement park',
      'Concert tickets',
      'Books purchase',
    ],
    Shopping: [
      'Clothing purchase',
      'Electronics',
      'Online shopping',
      'Mobile accessories',
      'Footwear',
      'Gifts',
      'Festival shopping',
      'Household items',
    ],
    Utilities: [
      'Electricity bill',
      'Water bill',
      'Broadband',
      'Mobile recharge',
      'Gas cylinder',
      'DTH recharge',
      'Society charges',
      'Security services',
    ],
    Health: [
      'Doctor consultation',
      'Medicines',
      'Dental checkup',
      'Eye checkup',
      'Gym membership',
      'Health insurance',
      'Therapy session',
      'Vitamins and supplements',
    ],
    Education: [
      'Tuition fees',
      'School books',
      'Online course',
      'Coaching classes',
      'Study materials',
      'Exam fees',
      'Workshop fee',
      'Education loan EMI',
    ],
    Travel: [
      'Hotel booking',
      'Flight tickets',
      'Train tickets',
      'Travel insurance',
      'Vacation package',
      'Tour booking',
      'Souvenirs',
      'Baggage fee',
    ],
    Other: [
      'Charity donation',
      'Pet care',
      'Bank charges',
      'Tax payment',
      'Legal service',
      'Subscription service',
      'Festival expenses',
      'Miscellaneous',
    ],
  }

  return randomItem(descriptions[category])
}

/**
 * Generate a realistic amount for a category in Indian Rupees
 */
function getAmountForCategory(category: Category): number {
  const ranges: Record<Category, [number, number]> = {
    Food: [200, 2000],
    Transportation: [100, 1500],
    Housing: [5000, 30000],
    Entertainment: [300, 3000],
    Shopping: [500, 7000],
    Utilities: [800, 5000],
    Health: [500, 10000],
    Education: [1000, 20000],
    Travel: [2000, 30000],
    Other: [200, 5000],
  }

  const [min, max] = ranges[category]
  // Generate a random amount with 2 decimal places
  return Number.parseFloat((Math.random() * (max - min) + min).toFixed(2))
}

/**
 * Generate sample expense data
 */
export function generateSampleExpenses(count = 50): Expense[] {
  const now = new Date()
  const startDate = subYears(now, 1) // Generate data for the past year
  const categories: Category[] = [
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

  // Make dates somewhat realistic by creating recurring monthly expenses
  const expenses: Expense[] = []

  // Add some recurring monthly expenses (rent, utilities, etc)
  for (let i = 0; i < 12; i++) {
    const monthDate = subMonths(now, i)

    // Rent/Mortgage
    expenses.push({
      id: uuidv4(),
      amount: randomNumber(15000, 35000),
      description: 'Monthly rent',
      category: 'Housing',
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).toISOString(),
      createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).toISOString(),
    })

    // Utilities (electricity, water, internet)
    expenses.push({
      id: uuidv4(),
      amount: randomNumber(1500, 4000),
      description: 'Electricity bill',
      category: 'Utilities',
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 5).toISOString(),
      createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 5).toISOString(),
    })

    // Mobile recharge
    expenses.push({
      id: uuidv4(),
      amount: randomNumber(300, 999),
      description: 'Mobile recharge',
      category: 'Utilities',
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 10).toISOString(),
      createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 10).toISOString(),
    })

    // OTT subscription
    expenses.push({
      id: uuidv4(),
      amount: randomNumber(199, 999),
      description: 'OTT subscription',
      category: 'Entertainment',
      date: new Date(monthDate.getFullYear(), monthDate.getMonth(), 15).toISOString(),
      createdAt: new Date(monthDate.getFullYear(), monthDate.getMonth(), 15).toISOString(),
    })
  }

  // Add random expenses to reach the count
  const remainingCount = Math.max(0, count - expenses.length)

  for (let i = 0; i < remainingCount; i++) {
    const category = randomItem(categories)
    const date = randomDate(startDate)

    expenses.push({
      id: uuidv4(),
      amount: getAmountForCategory(category),
      description: getDescriptionForCategory(category),
      category,
      date: date.toISOString(),
      createdAt: date.toISOString(),
    })
  }

  // Sort by date (most recent first)
  return expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
