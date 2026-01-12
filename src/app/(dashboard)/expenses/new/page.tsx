import { redirect } from 'next/navigation'
import { isSuperuser } from '@/lib/supabase/server'
import { getCategories, getRooms, getVendors, getPaymentMethods } from '@/lib/actions/expense-actions'
import { ExpenseForm } from '@/components/expenses/expense-form'

export default async function NewExpensePage() {
  // Check if user is superuser
  const isSuper = await isSuperuser()

  if (!isSuper) {
    redirect('/expenses')
  }

  // Fetch all dropdown options in parallel
  const [categories, rooms, vendors, paymentMethods] = await Promise.all([
    getCategories(),
    getRooms(),
    getVendors(),
    getPaymentMethods(),
  ])

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Add New Expense</h1>
        <p className="text-muted-foreground">
          Record a new renovation expense
        </p>
      </div>

      <ExpenseForm
        categories={categories}
        rooms={rooms}
        vendors={vendors}
        paymentMethods={paymentMethods}
      />
    </div>
  )
}
