export type Category =
  | 'Food'
  | 'Transportation'
  | 'Housing'
  | 'Entertainment'
  | 'Shopping'
  | 'Utilities'
  | 'Health'
  | 'Education'
  | 'Travel'
  | 'Other';

export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: Category;
  date: string; // ISO string format
  createdAt: string; // ISO string format
}

export interface ExpenseSummary {
  totalAmount: number;
  categoryBreakdown: Record<Category, number>;
  dateRange: {
    from: string;
    to: string;
  };
}
