import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, Receipt, TrendingUp, Users } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Fetch some basic stats
  const { data: expenses, count: expenseCount } = await supabase
    .from('expenses')
    .select('amount', { count: 'exact' })

  const { count: vendorCount } = await supabase
    .from('vendors')
    .select('*', { count: 'exact', head: true })

  const totalSpent = expenses?.reduce((sum, expense) => sum + Number(expense.amount), 0) || 0
  const avgExpense = expenseCount ? totalSpent / expenseCount : 0

  const stats = [
    {
      title: 'Total Renovation Cost',
      value: `$${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      description: 'Total spent on all expenses',
      icon: DollarSign,
      iconColor: 'text-green-600',
    },
    {
      title: 'Total Expenses',
      value: expenseCount?.toString() || '0',
      description: 'Number of recorded expenses',
      icon: Receipt,
      iconColor: 'text-blue-600',
    },
    {
      title: 'Average Expense',
      value: `$${avgExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      description: 'Average amount per expense',
      icon: TrendingUp,
      iconColor: 'text-purple-600',
    },
    {
      title: 'Vendors',
      value: vendorCount?.toString() || '0',
      description: 'Total number of vendors',
      icon: Users,
      iconColor: 'text-orange-600',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your home renovation expenses
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.iconColor}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Welcome to Your Renovation Tracker</CardTitle>
          <CardDescription>
            Track all your home renovation expenses in one place
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Quick Start Guide:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>Click "New Expense" in the sidebar to add your first renovation expense</li>
              <li>Add vendors, categories, and room information to organize your expenses</li>
              <li>Upload photos of receipts and track before/after progress</li>
              <li>View detailed analytics to see where your money is going</li>
              <li>Track warranty information so you never miss an expiration date</li>
            </ul>
          </div>
          {expenseCount === 0 && (
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm">
                <strong>Get started:</strong> You haven't added any expenses yet. Click the "New Expense" button above to track your first renovation cost!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
