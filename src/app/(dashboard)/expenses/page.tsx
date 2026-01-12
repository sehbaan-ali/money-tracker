import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Plus, Eye } from 'lucide-react'
import { getExpenses } from '@/lib/actions/expense-actions'
import { getCurrentUserProfile } from '@/lib/supabase/server'
import { format } from 'date-fns'

export default async function ExpensesPage() {
  const [expenses, profile] = await Promise.all([
    getExpenses(),
    getCurrentUserProfile(),
  ])

  const isSuperuser = profile?.role === 'superuser'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Expenses</h1>
          <p className="text-muted-foreground">
            View and manage all renovation expenses
          </p>
        </div>
        {isSuperuser && (
          <Button asChild>
            <Link href="/expenses/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Expense
            </Link>
          </Button>
        )}
      </div>

      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Plus className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">No expenses yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Get started by adding your first renovation expense.
          </p>
          {isSuperuser && (
            <Button asChild className="mt-4">
              <Link href="/expenses/new">Add Expense</Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense: any) => (
                <TableRow key={expense.id}>
                  <TableCell className="font-medium">
                    {format(new Date(expense.date), 'MMM dd, yyyy')}
                  </TableCell>
                  <TableCell>{expense.description}</TableCell>
                  <TableCell>
                    {expense.category && (
                      <Badge variant="outline" style={{ borderColor: expense.category.color }}>
                        {expense.category.icon} {expense.category.name}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {expense.room?.name || '-'}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {expense.vendor?.name || '-'}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    ${Number(expense.amount).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/expenses/${expense.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {expenses.length > 0 && (
        <div className="text-sm text-muted-foreground">
          Showing {expenses.length} expense{expenses.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}
