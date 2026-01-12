import { redirect } from 'next/navigation'
import { createClient, getCurrentUserProfile } from '@/lib/supabase/server'
import { Navbar } from '@/components/layout/navbar'
import { Sidebar } from '@/components/layout/sidebar'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const profile = await getCurrentUserProfile()

  if (!profile) {
    // Profile should exist if user exists, but just in case
    redirect('/login')
  }

  return (
    <div className="min-h-screen">
      <Navbar
        user={{
          email: user.email!,
          full_name: profile.full_name || undefined,
        }}
        role={profile.role as 'superuser' | 'viewer'}
      />
      <Sidebar role={profile.role as 'superuser' | 'viewer'} />
      <main className="ml-64 mt-16 min-h-[calc(100vh-4rem)] bg-muted/40 p-8">
        {children}
      </main>
    </div>
  )
}
