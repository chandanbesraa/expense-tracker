import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ExpenseProvider } from "@/context/expense-context";
import { Toaster } from "@/components/ui/sonner";
import Footer from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Expense Tracker | Manage Your Finances",
  description: "Track your expenses, view financial insights, and manage your spending efficiently with our easy-to-use expense tracker application.",
  keywords: "expense tracker, finance, budget, spending, money management, financial tracking",
  authors: [{ name: "Expense Tracker Team" }],
  creator: "Expense Tracker",
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <ExpenseProvider>
          {children}
          <Toaster />
          {/* <Footer /> */}
        </ExpenseProvider>
      </body>
    </html>
  );
}
