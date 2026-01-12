# Home Renovation Expense Tracker

A comprehensive web application built with Next.js, Supabase, and shadcn/ui to track all your home renovation expenses, vendors, and progress.

## ✅ What's Been Built

**Authentication System**
- Login and signup pages with email/password
- Session management with middleware
- Role-based access control (Superuser vs Viewer)

**Core Dashboard Layout**
- Professional navbar with user menu
- Sidebar navigation with role-based menu items
- Dashboard home page with expense statistics
- Fully responsive design

**Expense Management**
- Create new expenses with comprehensive form
- View all expenses in a sortable table
- Track: amount, date, description, category, room, vendor, payment method
- Warranty information tracking
- Additional notes field

**Database Schema**
- Complete PostgreSQL schema with RLS policies
- Tables for expenses, categories, rooms, vendors, payment methods, photos
- Seed data with default renovation categories, rooms, and payment methods
- Row Level Security: superusers can edit, viewers can only read

**Modern UI**
- Clean, professional design with shadcn/ui components
- Dark mode support
- Toast notifications for user feedback
- Loading states and form validation

## 🚀 Quick Start

### 1. Set Up Supabase

**IMPORTANT:** Follow the detailed instructions in [SETUP.md](./SETUP.md):

1. Create a Supabase project at https://supabase.com
2. Run the database migration from `supabase/migrations/001_initial_schema.sql`
3. Create the `renovation-photos` storage bucket
4. Update your `.env.local` with Supabase credentials
5. Sign up in the app and upgrade your user to 'superuser' in Supabase

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 What's Next (To Be Built)

The foundation is complete! Here's what still needs to be implemented:

**High Priority:**
- [ ] Photo upload for receipts, before/after, progress photos
- [ ] Individual expense detail page
- [ ] Edit expense functionality
- [ ] Delete expense with confirmation dialog
- [ ] Vendor management pages (list, detail, create, edit)

**Analytics (Important for renovation tracking):**
- [ ] Analytics dashboard with charts:
  - Total renovation cost (big number at top)
  - Spending by category (pie chart: Materials vs Labor vs Tools)
  - Spending by room (bar chart)
  - Spending over time (line chart)
  - Top vendors by total spent
- [ ] Filters on expenses page (date range, category, room, vendor)
- [ ] Search expenses by description
- [ ] Export data to CSV

**Nice to Have:**
- [ ] Category management page (add, edit, delete categories)
- [ ] Room management (add custom rooms)
- [ ] Settings page (update profile, change password)
- [ ] Warranty expiration alerts
- [ ] Photo gallery view for before/after comparisons

## 🛠 Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts (ready to install)
- **Date**: date-fns

## 📂 Project Structure

```
src/
├── app/
│   ├── (auth)/              # Public auth pages
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/         # Protected dashboard pages
│   │   ├── dashboard/       # Home with stats
│   │   ├── expenses/        # Expense CRUD
│   │   ├── vendors/         # Vendor tracking (placeholder)
│   │   ├── analytics/       # Charts (placeholder)
│   │   └── categories/      # Category management (placeholder)
│   ├── auth/callback/       # OAuth callback handler
│   └── page.tsx             # Root redirect
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── auth/                # Login/signup forms
│   ├── layout/              # Navbar, sidebar
│   └── expenses/            # Expense form
├── lib/
│   ├── supabase/
│   │   ├── client.ts        # Client-side Supabase
│   │   └── server.ts        # Server-side Supabase
│   ├── actions/
│   │   └── expense-actions.ts  # CRUD server actions
│   └── utils/               # Utilities
├── middleware.ts            # Auth middleware
└── supabase/
    └── migrations/
        └── 001_initial_schema.sql  # Complete database schema
```

## 🔐 Environment Variables

Create `.env.local` in the root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

See `.env.example` for reference.

## 💾 Database Schema

Designed specifically for home renovation tracking:

- **profiles**: User accounts with role (superuser/viewer)
- **expenses**: Core expense records with all details
- **categories**: Pre-seeded (Materials, Labor, Tools, Permits, etc.)
- **rooms**: Pre-seeded (Kitchen, Bathroom, Whole House, etc.)
- **vendors**: Contractors and suppliers
- **payment_methods**: Cash, Credit Card, etc.
- **photos**: Receipts and progress photos (ready to use)
- **tags**: Optional flexible tagging

**Security:** All tables have Row Level Security (RLS) policies:
- ✅ Everyone authenticated can READ
- ✅ Only superusers can CREATE/UPDATE/DELETE

## 🎨 UI Components Available

From shadcn/ui (already installed):
- Button, Card, Input, Label, Form
- Select, Table, Dialog, Dropdown Menu
- Tabs, Badge, Avatar, Separator
- Sonner (toast notifications)
- Textarea

## 📝 How to Continue Building

### Adding Photo Upload

1. Add file upload component using `react-dropzone`
2. Upload to Supabase Storage bucket `renovation-photos`
3. Store file metadata in `photos` table
4. Link photos to expenses via `expense_id`

### Building Analytics

1. Install recharts: `npm install recharts`
2. Create server actions to aggregate data
3. Build chart components in `src/components/analytics/`
4. Display on analytics page

### Adding Filters

1. Create filter component with date pickers, dropdowns
2. Update getExpenses() server action with filter params
3. Use URL search params to maintain filter state

## 🚀 Deployment

**Recommended: Vercel**

1. Push code to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

**Database:** Already hosted on Supabase (no extra deployment needed)

## 📖 Documentation

- [SETUP.md](./SETUP.md) - Detailed Supabase setup instructions
- [Plan](./C:/Users/sehbaanali/.claude/plans/jolly-meandering-frog.md) - Original implementation plan

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your own renovation!

## 📄 License

MIT
