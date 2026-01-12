-- Home Renovation Expense Tracker - Initial Schema
-- This migration creates all tables and RLS policies for the renovation tracker

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- PROFILES TABLE
-- =====================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('superuser', 'viewer')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies for profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by authenticated users"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- =====================================================
-- CATEGORIES TABLE
-- =====================================================
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  icon TEXT,
  color TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id)
);

-- RLS Policies for categories
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Categories are viewable by authenticated users"
  ON categories FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

CREATE POLICY "Superusers can update categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

CREATE POLICY "Superusers can delete categories"
  ON categories FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- ROOMS TABLE
-- =====================================================
CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id)
);

-- RLS Policies for rooms
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Rooms are viewable by authenticated users"
  ON rooms FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can manage rooms"
  ON rooms FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- VENDORS TABLE
-- =====================================================
CREATE TABLE vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  contact_name TEXT,
  email TEXT,
  phone TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id)
);

-- RLS Policies for vendors
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vendors are viewable by authenticated users"
  ON vendors FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can manage vendors"
  ON vendors FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- PAYMENT METHODS TABLE
-- =====================================================
CREATE TABLE payment_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  type TEXT CHECK (type IN ('credit_card', 'debit_card', 'cash', 'check', 'bank_transfer', 'digital_wallet', 'other')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id)
);

-- RLS Policies for payment_methods
ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Payment methods are viewable by authenticated users"
  ON payment_methods FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can manage payment methods"
  ON payment_methods FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- EXPENSES TABLE
-- =====================================================
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount DECIMAL(12, 2) NOT NULL,
  date DATE NOT NULL,
  description TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
  vendor_id UUID REFERENCES vendors(id) ON DELETE SET NULL,
  payment_method_id UUID REFERENCES payment_methods(id) ON DELETE SET NULL,
  warranty_end_date DATE,
  warranty_notes TEXT,
  notes TEXT,
  created_by UUID REFERENCES profiles(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX idx_expenses_date ON expenses(date DESC);
CREATE INDEX idx_expenses_category ON expenses(category_id);
CREATE INDEX idx_expenses_room ON expenses(room_id);
CREATE INDEX idx_expenses_vendor ON expenses(vendor_id);
CREATE INDEX idx_expenses_created_by ON expenses(created_by);

-- RLS Policies for expenses
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Expenses are viewable by authenticated users"
  ON expenses FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can insert expenses"
  ON expenses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

CREATE POLICY "Superusers can update expenses"
  ON expenses FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

CREATE POLICY "Superusers can delete expenses"
  ON expenses FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- PHOTOS TABLE
-- =====================================================
CREATE TABLE photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  expense_id UUID REFERENCES expenses(id) ON DELETE CASCADE,
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  mime_type TEXT,
  photo_type TEXT CHECK (photo_type IN ('receipt', 'before', 'after', 'progress')) DEFAULT 'receipt',
  caption TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES profiles(id)
);

-- Index for photos
CREATE INDEX idx_photos_expense ON photos(expense_id);
CREATE INDEX idx_photos_room ON photos(room_id);

-- RLS Policies for photos
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Photos are viewable by authenticated users"
  ON photos FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can manage photos"
  ON photos FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- TAGS TABLE (Optional for future use)
-- =====================================================
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies for tags
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tags are viewable by authenticated users"
  ON tags FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can manage tags"
  ON tags FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- EXPENSE_TAGS Junction Table
-- =====================================================
CREATE TABLE expense_tags (
  expense_id UUID REFERENCES expenses(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (expense_id, tag_id)
);

-- RLS Policies for expense_tags
ALTER TABLE expense_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Expense tags are viewable by authenticated users"
  ON expense_tags FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Superusers can manage expense tags"
  ON expense_tags FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'superuser'
    )
  );

-- =====================================================
-- FUNCTION: Auto-create profile on user signup
-- =====================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile automatically
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- SEED DATA: Default Categories
-- =====================================================
INSERT INTO categories (name, color, icon) VALUES
  ('Materials', '#3b82f6', '🔨'),
  ('Labor', '#10b981', '👷'),
  ('Tools', '#f59e0b', '🔧'),
  ('Permits & Fees', '#ef4444', '📋'),
  ('Fixtures', '#8b5cf6', '💡'),
  ('Appliances', '#ec4899', '🏠'),
  ('Professional Services', '#06b6d4', '👔'),
  ('Utilities', '#84cc16', '⚡'),
  ('Miscellaneous', '#6b7280', '📦');

-- =====================================================
-- SEED DATA: Default Rooms
-- =====================================================
INSERT INTO rooms (name, description) VALUES
  ('Whole House', 'Expenses that affect the entire house'),
  ('Kitchen', 'Kitchen renovation and upgrades'),
  ('Master Bathroom', 'Master bathroom renovation'),
  ('Guest Bathroom', 'Guest bathroom renovation'),
  ('Living Room', 'Living room updates'),
  ('Master Bedroom', 'Master bedroom renovation'),
  ('Guest Bedroom', 'Guest bedroom updates'),
  ('Dining Room', 'Dining room updates'),
  ('Basement', 'Basement renovation'),
  ('Attic', 'Attic updates'),
  ('Garage', 'Garage improvements'),
  ('Exterior', 'Exterior work and landscaping'),
  ('Roof', 'Roofing work'),
  ('Foundation', 'Foundation repairs');

-- =====================================================
-- SEED DATA: Default Payment Methods
-- =====================================================
INSERT INTO payment_methods (name, type) VALUES
  ('Cash', 'cash'),
  ('Credit Card', 'credit_card'),
  ('Debit Card', 'debit_card'),
  ('Check', 'check'),
  ('Bank Transfer', 'bank_transfer');
