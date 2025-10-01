import { supabase, Database } from './supabase'

// Type aliases for all tables
type Announcement = Database['public']['Tables']['announcements']['Row']
type AnnouncementInsert = Database['public']['Tables']['announcements']['Insert']
type AnnouncementUpdate = Database['public']['Tables']['announcements']['Update']

type TeamMember = Database['public']['Tables']['team_members']['Row']
type TeamMemberInsert = Database['public']['Tables']['team_members']['Insert']
type TeamMemberUpdate = Database['public']['Tables']['team_members']['Update']

type Project = Database['public']['Tables']['projects']['Row']
type ProjectInsert = Database['public']['Tables']['projects']['Insert']
type ProjectUpdate = Database['public']['Tables']['projects']['Update']

type ResearchPaper = Database['public']['Tables']['research_papers']['Row']
type ResearchPaperInsert = Database['public']['Tables']['research_papers']['Insert']
type ResearchPaperUpdate = Database['public']['Tables']['research_papers']['Update']

type GalleryPhoto = Database['public']['Tables']['gallery_photos']['Row']
type GalleryPhotoInsert = Database['public']['Tables']['gallery_photos']['Insert']
type GalleryPhotoUpdate = Database['public']['Tables']['gallery_photos']['Update']

type Achievement = Database['public']['Tables']['achievements']['Row']
type AchievementInsert = Database['public']['Tables']['achievements']['Insert']
type AchievementUpdate = Database['public']['Tables']['achievements']['Update']

// Generic error handler
const handleError = (error: unknown, operation: string) => {
  console.error(`Error ${operation}:`, error)
  throw error
}

// Announcements API
export const announcementsApi = {
  async getAll(): Promise<Announcement[]> {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) handleError(error, 'fetching announcements')
    return data || []
  },

  async getById(id: string): Promise<Announcement | null> {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) handleError(error, 'fetching announcement')
    return data
  },

  async create(announcement: AnnouncementInsert): Promise<Announcement> {
    const { data, error } = await supabase
      .from('announcements')
      .insert(announcement)
      .select()
      .single()
    
    if (error) handleError(error, 'creating announcement')
    return data
  },

  async update(id: string, updates: AnnouncementUpdate): Promise<Announcement> {
    const { data, error } = await supabase
      .from('announcements')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleError(error, 'updating announcement')
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('announcements')
      .delete()
      .eq('id', id)
    
    if (error) handleError(error, 'deleting announcement')
  }
}

// Team Members API
export const teamMembersApi = {
  async getAll(): Promise<TeamMember[]> {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) handleError(error, 'fetching team members')
    return data || []
  },

  async getById(id: string): Promise<TeamMember | null> {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) handleError(error, 'fetching team member')
    return data
  },

  async create(member: TeamMemberInsert): Promise<TeamMember> {
    const { data, error } = await supabase
      .from('team_members')
      .insert(member)
      .select()
      .single()
    
    if (error) handleError(error, 'creating team member')
    return data
  },

  async update(id: string, updates: TeamMemberUpdate): Promise<TeamMember> {
    const { data, error } = await supabase
      .from('team_members')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleError(error, 'updating team member')
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('id', id)
    
    if (error) handleError(error, 'deleting team member')
  }
}

// Projects API
export const projectsApi = {
  async getAll(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) handleError(error, 'fetching projects')
    return data || []
  },

  async getById(id: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) handleError(error, 'fetching project')
    return data
  },

  async create(project: ProjectInsert): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .insert(project)
      .select()
      .single()
    
    if (error) handleError(error, 'creating project')
    return data
  },

  async update(id: string, updates: ProjectUpdate): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleError(error, 'updating project')
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
    
    if (error) handleError(error, 'deleting project')
  }
}

// Research Papers API
export const researchPapersApi = {
  async getAll(): Promise<ResearchPaper[]> {
    const { data, error } = await supabase
      .from('research_papers')
      .select('*')
      .order('year', { ascending: false })
    
    if (error) handleError(error, 'fetching research papers')
    return data || []
  },

  async getById(id: string): Promise<ResearchPaper | null> {
    const { data, error } = await supabase
      .from('research_papers')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) handleError(error, 'fetching research paper')
    return data
  },

  async create(paper: ResearchPaperInsert): Promise<ResearchPaper> {
    const { data, error } = await supabase
      .from('research_papers')
      .insert(paper)
      .select()
      .single()
    
    if (error) handleError(error, 'creating research paper')
    return data
  },

  async update(id: string, updates: ResearchPaperUpdate): Promise<ResearchPaper> {
    const { data, error } = await supabase
      .from('research_papers')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleError(error, 'updating research paper')
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('research_papers')
      .delete()
      .eq('id', id)
    
    if (error) handleError(error, 'deleting research paper')
  }
}

// Gallery Photos API
export const galleryApi = {
  async getAll(): Promise<GalleryPhoto[]> {
    const { data, error } = await supabase
      .from('gallery_photos')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) handleError(error, 'fetching gallery photos')
    return data || []
  },

  async getById(id: string): Promise<GalleryPhoto | null> {
    const { data, error } = await supabase
      .from('gallery_photos')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) handleError(error, 'fetching gallery photo')
    return data
  },

  async create(photo: GalleryPhotoInsert): Promise<GalleryPhoto> {
    const { data, error } = await supabase
      .from('gallery_photos')
      .insert(photo)
      .select()
      .single()
    
    if (error) handleError(error, 'creating gallery photo')
    return data
  },

  async update(id: string, updates: GalleryPhotoUpdate): Promise<GalleryPhoto> {
    const { data, error } = await supabase
      .from('gallery_photos')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleError(error, 'updating gallery photo')
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('gallery_photos')
      .delete()
      .eq('id', id)
    
    if (error) handleError(error, 'deleting gallery photo')
  }
}

// Achievements API
export const achievementsApi = {
  async getAll(): Promise<Achievement[]> {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .order('date', { ascending: false })
    
    if (error) handleError(error, 'fetching achievements')
    return data || []
  },

  async getById(id: string): Promise<Achievement | null> {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) handleError(error, 'fetching achievement')
    return data
  },

  async create(achievement: AchievementInsert): Promise<Achievement> {
    const { data, error } = await supabase
      .from('achievements')
      .insert(achievement)
      .select()
      .single()
    
    if (error) handleError(error, 'creating achievement')
    return data
  },

  async update(id: string, updates: AchievementUpdate): Promise<Achievement> {
    const { data, error } = await supabase
      .from('achievements')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) handleError(error, 'updating achievement')
    return data
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('achievements')
      .delete()
      .eq('id', id)
    
    if (error) handleError(error, 'deleting achievement')
  }
}

// Export types for use in components
export type { Announcement, AnnouncementInsert, AnnouncementUpdate }
export type { TeamMember, TeamMemberInsert, TeamMemberUpdate }
export type { Project, ProjectInsert, ProjectUpdate }
export type { ResearchPaper, ResearchPaperInsert, ResearchPaperUpdate }
export type { GalleryPhoto, GalleryPhotoInsert, GalleryPhotoUpdate }
export type { Achievement, AchievementInsert, AchievementUpdate }
