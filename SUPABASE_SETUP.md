# Supabase Setup Guide

This guide will help you set up persistent data storage for your CRM using Supabase.

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization and enter project details:
   - Name: `brainlab-crm` (or your preferred name)
   - Database Password: Choose a strong password
   - Region: Choose the closest region to your users
4. Click "Create new project"

## 2. Get Your Project Credentials

1. In your Supabase dashboard, go to Settings → API
2. Copy the following values:
   - Project URL
   - Anon (public) key

## 3. Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and replace the placeholder values:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

## 4. Run Database Migrations

The database schema is already defined in `supabase/migrations/20251001160815_winter_manor.sql`. You need to apply this to your Supabase project:

### Option A: Using Supabase CLI (Recommended)

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Login to Supabase:
   ```bash
   supabase login
   ```

3. Link your project:
   ```bash
   supabase link --project-ref your-project-id
   ```

4. Apply migrations:
   ```bash
   supabase db push
   ```

### Option B: Using Supabase Dashboard

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy the contents of `supabase/migrations/20251001160815_winter_manor.sql`
4. Paste and run the SQL

## 5. Test the Setup

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to your application
3. Try creating, editing, and deleting announcements, team members, and projects
4. Refresh the page - your data should persist!

## 6. Security Configuration

The database is configured with Row Level Security (RLS) policies:

- **Public Read Access**: Anyone can view all data
- **Authenticated Write Access**: Only authenticated users can create, update, and delete data

For production, you may want to:
1. Set up proper authentication
2. Implement more granular RLS policies
3. Add user roles and permissions

## Troubleshooting

### Common Issues:

1. **"Missing Supabase environment variables"**
   - Make sure `.env.local` exists and has the correct values
   - Restart your development server after adding environment variables

2. **Database connection errors**
   - Verify your Supabase URL and anon key are correct
   - Check that your Supabase project is active

3. **Permission denied errors**
   - Ensure RLS policies are properly set up
   - Check that you're using the correct anon key

### Getting Help:

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com)
- Check the browser console for detailed error messages

## Next Steps

Once you have Supabase set up:

1. **Authentication**: Consider implementing proper user authentication
2. **File Storage**: Use Supabase Storage for profile images and documents
3. **Real-time**: Enable real-time subscriptions for live updates
4. **Backup**: Set up automated database backups
5. **Monitoring**: Monitor your database usage and performance
