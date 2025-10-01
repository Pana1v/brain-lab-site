-- Update RLS policies to allow anonymous write access
-- Run this in your Supabase SQL Editor

-- Drop existing policies that require authentication
DROP POLICY IF EXISTS "Authenticated users can manage research papers" ON research_papers;
DROP POLICY IF EXISTS "Authenticated users can manage team members" ON team_members;
DROP POLICY IF EXISTS "Authenticated users can manage projects" ON projects;
DROP POLICY IF EXISTS "Authenticated users can manage gallery photos" ON gallery_photos;
DROP POLICY IF EXISTS "Authenticated users can manage announcements" ON announcements;
DROP POLICY IF EXISTS "Authenticated users can manage achievements" ON achievements;

-- Create new policies that allow anonymous write access
CREATE POLICY "Anyone can manage research papers"
  ON research_papers FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can manage team members"
  ON team_members FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can manage projects"
  ON projects FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can manage gallery photos"
  ON gallery_photos FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can manage announcements"
  ON announcements FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can manage achievements"
  ON achievements FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);
