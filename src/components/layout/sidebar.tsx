'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  Users,
  Tag,
  Settings,
  Plus,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface SidebarProps {
  role: 'superuser' | 'viewer'
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()

  const navItems = [
    {
      title: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['superuser', 'viewer'],
    },
    {
      title: 'Expenses',
      href: '/expenses',
      icon: Receipt,
      roles: ['superuser', 'viewer'],
    },
    {
      title: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      roles: ['superuser', 'viewer'],
    },
    {
      title: 'Vendors',
      href: '/vendors',
      icon: Users,
      roles: ['superuser', 'viewer'],
    },
    {
      title: 'Categories',
      href: '/categories',
      icon: Tag,
      roles: ['superuser'],
    },
    {
      title: 'Settings',
      href: '/settings',
      icon: Settings,
      roles: ['superuser', 'viewer'],
    },
  ]

  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(role)
  )

  return (
    <aside className="fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r bg-background">
      <div className="flex h-full flex-col gap-4 py-6">
        {role === 'superuser' && (
          <div className="px-4">
            <Button asChild className="w-full">
              <Link href="/expenses/new">
                <Plus className="mr-2 h-4 w-4" />
                New Expense
              </Link>
            </Button>
          </div>
        )}

        <Separator />

        <nav className="flex-1 space-y-1 px-3">
          {filteredNavItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
            const Icon = item.icon

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.title}
              </Link>
            )
          })}
        </nav>

        <div className="px-4 text-xs text-muted-foreground">
          <p>Home Renovation Tracker</p>
          <p className="mt-1">v1.0.0</p>
        </div>
      </div>
    </aside>
  )
}
