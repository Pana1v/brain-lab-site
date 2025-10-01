/*
  # BRAIn Lab Database Schema

  1. New Tables
    - `research_papers` - Store research publications with metadata
    - `team_members` - Store team member information and roles
    - `projects` - Store research project details and status
    - `gallery_photos` - Store photo gallery with categorization
    - `announcements` - Store lab announcements and openings
    - `achievements` - Store awards, recognitions, and milestones

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for authenticated users to manage content

  3. Features
    - Full CRUD operations for all lab content
    - Proper indexing for performance
    - Timestamp tracking for all records
*/

-- Research Papers Table
CREATE TABLE IF NOT EXISTS research_papers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  journal text NOT NULL,
  year text NOT NULL,
  authors text NOT NULL,
  doi text NOT NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Team Members Table
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  category text NOT NULL CHECK (category IN ('faculty', 'phd', 'masters', 'bachelors', 'interns', 'staff')),
  email text NOT NULL,
  phone text,
  specialization text NOT NULL,
  join_date date NOT NULL,
  graduation_date date,
  image_url text,
  bio text,
  is_alumni boolean DEFAULT false,
  current_position text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  status text NOT NULL CHECK (status IN ('ongoing', 'completed')),
  lead text NOT NULL,
  start_date date NOT NULL,
  end_date date,
  category text NOT NULL,
  tags text[] DEFAULT '{}',
  funding text,
  collaborators text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Gallery Photos Table
CREATE TABLE IF NOT EXISTS gallery_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  upload_date date DEFAULT CURRENT_DATE,
  tags text[] DEFAULT '{}',
  caption text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Announcements Table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  type text NOT NULL CHECK (type IN ('opening', 'news', 'event', 'deadline')),
  priority text NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
  publish_date date NOT NULL,
  expiry_date date,
  is_active boolean DEFAULT true,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Achievements Table
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('award', 'publication', 'grant', 'recognition', 'milestone')),
  date date NOT NULL,
  organization text,
  amount text,
  recipient text NOT NULL,
  image_url text,
  link text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE research_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Anyone can read research papers"
  ON research_papers FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read team members"
  ON team_members FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read gallery photos"
  ON gallery_photos FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read announcements"
  ON announcements FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read achievements"
  ON achievements FOR SELECT
  TO anon, authenticated
  USING (true);

-- Create policies for authenticated users to manage content
CREATE POLICY "Authenticated users can manage research papers"
  ON research_papers FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage team members"
  ON team_members FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage projects"
  ON projects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage gallery photos"
  ON gallery_photos FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage announcements"
  ON announcements FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage achievements"
  ON achievements FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_research_papers_featured ON research_papers(featured);
CREATE INDEX IF NOT EXISTS idx_research_papers_year ON research_papers(year);
CREATE INDEX IF NOT EXISTS idx_team_members_category ON team_members(category);
CREATE INDEX IF NOT EXISTS idx_team_members_alumni ON team_members(is_alumni);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_gallery_photos_category ON gallery_photos(category);
CREATE INDEX IF NOT EXISTS idx_announcements_active ON announcements(is_active);
CREATE INDEX IF NOT EXISTS idx_announcements_type ON announcements(type);
CREATE INDEX IF NOT EXISTS idx_achievements_category ON achievements(category);
CREATE INDEX IF NOT EXISTS idx_achievements_date ON achievements(date);