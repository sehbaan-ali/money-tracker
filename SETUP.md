# Setup Instructions for Home Renovation Tracker

## Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works fine)

## Step 1: Supabase Setup

1. **Create a new Supabase project**
   - Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
   - Click "New Project"
   - Choose a name (e.g., "renovation-tracker")
   - Set a strong database password (save this!)
   - Choose a region close to you
   - Wait for the project to be created (~2 minutes)

2. **Run the database migration**
   - In your Supabase project, go to the SQL Editor
   - Copy the entire contents of `supabase/migrations/001_initial_schema.sql`
   - Paste into the SQL Editor and click "Run"
   - This will create all tables, RLS policies, and seed data

3. **Create the Storage Bucket**
   - Go to Storage in the Supabase dashboard
   - Click "New Bucket"
   - Name: `renovation-photos`
   - Make it **Public** (so authenticated users can view photos)
   - Click "Create Bucket"

4. **Set up Storage RLS Policies**
   - Click on the `renovation-photos` bucket
   - Go to "Policies" tab
   - Add policies using the SQL Editor:

   ```sql
   -- Allow authenticated users to read all photos
   CREATE POLICY "Authenticated users can view photos"
   ON storage.objects FOR SELECT
   TO authenticated
   USING (bucket_id = 'renovation-photos');

   -- Allow superusers to upload photos
   CREATE POLICY "Superusers can upload photos"
   ON storage.objects FOR INSERT
   TO authenticated
   WITH CHECK (
     bucket_id = 'renovation-photos' AND
     EXISTS (
       SELECT 1 FROM profiles
       WHERE id = auth.uid() AND role = 'superuser'
     )
   );

   -- Allow superusers to delete photos
   CREATE POLICY "Superusers can delete photos"
   ON storage.objects FOR DELETE
   TO authenticated
   USING (
     bucket_id = 'renovation-photos' AND
     EXISTS (
       SELECT 1 FROM profiles
       WHERE id = auth.uid() AND role = 'superuser'
     )
   );
   ```

5. **Get your Supabase credentials**
   - Go to Project Settings > API
   - Copy the "Project URL" (starts with https://xxx.supabase.co)
   - Copy the "anon public" key (long string)

## Step 2: Configure Environment Variables

1. Open `.env.local` in the project root
2. Replace the placeholders with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

## Step 3: Create Your First User (Superuser)

1. **Sign up through the app**
   - Run the dev server: `npm run dev`
   - Go to http://localhost:3000/signup
   - Sign up with your email and password
   - This creates a user with 'viewer' role by default

2. **Upgrade to superuser in Supabase**
   - Go to Supabase Dashboard > Table Editor > profiles
   - Find your user (by email)
   - Change the `role` from 'viewer' to 'superuser'
   - Save
   - **Important**: Refresh your browser or log out and back in

## Step 4: Start Using the App

You're all set! Now you can:
- ✅ Add expenses with vendor, category, room, and warranty info
- ✅ Upload photos (receipts, before/after, progress)
- ✅ View analytics and spending trends
- ✅ Track expenses by room and vendor
- ✅ Invite family members (they'll have viewer access)

## Adding More Users

To add family members or contractors as viewers:
1. Send them the app URL
2. They sign up normally
3. They'll automatically get 'viewer' role (read-only access)
4. You remain the superuser with full edit access

## Troubleshooting

### "Invalid credentials" error
- Check that your `.env.local` has the correct Supabase URL and anon key
- Restart the dev server after changing environment variables

### "Permission denied" errors
- Make sure you upgraded your user to 'superuser' in the Supabase dashboard
- Try logging out and back in

### Photos not uploading
- Verify the `renovation-photos` bucket exists in Supabase Storage
- Check that the storage RLS policies were created
- Make sure your user is a superuser

### Database errors
- Ensure the migration SQL ran successfully
- Check the Supabase logs for any error messages

## Next Steps

- Customize categories and rooms in the app
- Start adding your renovation expenses
- Upload before photos of rooms
- Track your renovation progress!
