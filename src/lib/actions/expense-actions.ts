'use server'

import { createClient, isSuperuser } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// Types
export type ExpenseFormData = {
  amount: number
  date: string
  description: string
  category_id: string
  room_id?: string
  vendor_id?: string
  payment_method_id?: string
  warranty_end_date?: string
  warranty_notes?: string
  notes?: string
}

/**
 * Create a new expense
 */
export async function createExpense(data: ExpenseFormData) {
  const supabase = await createClient()

  // Check if user is superuser
  if (!(await isSuperuser())) {
    throw new Error('Only superusers can create expenses')
  }

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const { data: expense, error } = await supabase
    .from('expenses')
    .insert({
      ...data,
      created_by: user.id,
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating expense:', error)
    throw new Error(error.message)
  }

  revalidatePath('/expenses')
  revalidatePath('/dashboard')

  return expense
}

/**
 * Update an existing expense
 */
export async function updateExpense(id: string, data: Partial<ExpenseFormData>) {
  const supabase = await createClient()

  // Check if user is superuser
  if (!(await isSuperuser())) {
    throw new Error('Only superusers can update expenses')
  }

  const { data: expense, error } = await supabase
    .from('expenses')
    .update({
      ...data,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating expense:', error)
    throw new Error(error.message)
  }

  revalidatePath('/expenses')
  revalidatePath(`/expenses/${id}`)
  revalidatePath('/dashboard')

  return expense
}

/**
 * Delete an expense
 */
export async function deleteExpense(id: string) {
  const supabase = await createClient()

  // Check if user is superuser
  if (!(await isSuperuser())) {
    throw new Error('Only superusers can delete expenses')
  }

  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting expense:', error)
    throw new Error(error.message)
  }

  revalidatePath('/expenses')
  revalidatePath('/dashboard')

  redirect('/expenses')
}

/**
 * Get all expenses with filters
 */
export async function getExpenses(filters?: {
  category_id?: string
  room_id?: string
  vendor_id?: string
  startDate?: string
  endDate?: string
  search?: string
}) {
  const supabase = await createClient()

  let query = supabase
    .from('expenses')
    .select(`
      *,
      category:categories(id, name, color, icon),
      room:rooms(id, name),
      vendor:vendors(id, name),
      payment_method:payment_methods(id, name)
    `)
    .order('date', { ascending: false })

  // Apply filters
  if (filters?.category_id) {
    query = query.eq('category_id', filters.category_id)
  }
  if (filters?.room_id) {
    query = query.eq('room_id', filters.room_id)
  }
  if (filters?.vendor_id) {
    query = query.eq('vendor_id', filters.vendor_id)
  }
  if (filters?.startDate) {
    query = query.gte('date', filters.startDate)
  }
  if (filters?.endDate) {
    query = query.lte('date', filters.endDate)
  }
  if (filters?.search) {
    query = query.ilike('description', `%${filters.search}%`)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching expenses:', error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Get a single expense by ID
 */
export async function getExpenseById(id: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('expenses')
    .select(`
      *,
      category:categories(id, name, color, icon),
      room:rooms(id, name),
      vendor:vendors(id, name),
      payment_method:payment_methods(id, name),
      photos(*)
    `)
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching expense:', error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Get all vendors (for autocomplete)
 */
export async function getVendors() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('vendors')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching vendors:', error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Create a new vendor
 */
export async function createVendor(name: string, contactInfo?: { email?: string; phone?: string; notes?: string }) {
  const supabase = await createClient()

  // Check if user is superuser
  if (!(await isSuperuser())) {
    throw new Error('Only superusers can create vendors')
  }

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Not authenticated')
  }

  const { data: vendor, error } = await supabase
    .from('vendors')
    .insert({
      name,
      email: contactInfo?.email,
      phone: contactInfo?.phone,
      notes: contactInfo?.notes,
      created_by: user.id,
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating vendor:', error)
    throw new Error(error.message)
  }

  revalidatePath('/vendors')

  return vendor
}

/**
 * Get all categories
 */
export async function getCategories() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching categories:', error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Get all rooms
 */
export async function getRooms() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching rooms:', error)
    throw new Error(error.message)
  }

  return data
}

/**
 * Get all payment methods
 */
export async function getPaymentMethods() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('payment_methods')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching payment methods:', error)
    throw new Error(error.message)
  }

  return data
}
