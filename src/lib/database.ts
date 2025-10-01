import { supabase, Database } from './supabase'

// Type aliases for easier use
type Announcement = Database['public']['Tables']['announcements']['Row']
type AnnouncementInsert = Database['public']['Tables']['announcements']['Insert']
type AnnouncementUpdate = Database['public']['Tables']['announcements']['Update']

type TeamMember = Database['public']['Tables']['team_members']['Row']
type TeamMemberInsert = Database['public']['Tables']['team_members']['Insert']
type TeamMemberUpdate = Database['public']['Tables']['team_members']['Update']

type Project = Database['public']['Tables']['projects']['Row']
type ProjectInsert = Database['public']['Tables']['projects']['Insert']
type ProjectUpdate = Database['public']['Tables']['projects']['Update']

// Announcements API
export const announcementsApi = {
  // Get all announcements
  async getAll(): Promise<Announcement[]> {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching announcements:', error)
      throw error
    }
    
    return data || []
  },

  // Get announcement by ID
  async getById(id: string): Promise<Announcement | null> {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching announcement:', error)
      return null
    }
    
    return data
  },

  // Create new announcement
  async create(announcement: AnnouncementInsert): Promise<Announcement> {
    const { data, error } = await supabase
      .from('announcements')
      .insert(announcement)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating announcement:', error)
      throw error
    }
    
    return data
  },

  // Update announcement
  async update(id: string, updates: AnnouncementUpdate): Promise<Announcement> {
    const { data, error } = await supabase
      .from('announcements')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating announcement:', error)
      throw error
    }
    
    return data
  },

  // Delete announcement
  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('announcements')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting announcement:', error)
      throw error
    }
  }
}

// Team Members API
export const teamMembersApi = {
  // Get all team members
  async getAll(): Promise<TeamMember[]> {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching team members:', error)
      throw error
    }
    
    return data || []
  },

  // Get team member by ID
  async getById(id: string): Promise<TeamMember | null> {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching team member:', error)
      return null
    }
    
    return data
  },

  // Create new team member
  async create(member: TeamMemberInsert): Promise<TeamMember> {
    const { data, error } = await supabase
      .from('team_members')
      .insert(member)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating team member:', error)
      throw error
    }
    
    return data
  },

  // Update team member
  async update(id: string, updates: TeamMemberUpdate): Promise<TeamMember> {
    const { data, error } = await supabase
      .from('team_members')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating team member:', error)
      throw error
    }
    
    return data
  },

  // Delete team member
  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting team member:', error)
      throw error
    }
  }
}

// Projects API
export const projectsApi = {
  // Get all projects
  async getAll(): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching projects:', error)
      throw error
    }
    
    return data || []
  },

  // Get project by ID
  async getById(id: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching project:', error)
      return null
    }
    
    return data
  },

  // Create new project
  async create(project: ProjectInsert): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .insert(project)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating project:', error)
      throw error
    }
    
    return data
  },

  // Update project
  async update(id: string, updates: ProjectUpdate): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating project:', error)
      throw error
    }
    
    return data
  },

  // Delete project
  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting project:', error)
      throw error
    }
  }
}

// Utility functions for data transformation
export const transformAnnouncement = {
  toDb: (announcement: any): AnnouncementInsert => ({
    title: announcement.title,
    content: announcement.content,
    type: announcement.type,
    priority: announcement.priority,
    publish_date: announcement.publishDate,
    expiry_date: announcement.expiryDate || null,
    is_active: announcement.isActive,
    tags: announcement.tags || []
  }),
  
  fromDb: (announcement: Announcement): any => ({
    id: announcement.id,
    title: announcement.title,
    content: announcement.content,
    type: announcement.type,
    priority: announcement.priority,
    publishDate: announcement.publish_date,
    expiryDate: announcement.expiry_date,
    isActive: announcement.is_active,
    tags: announcement.tags
  })
}

export const transformTeamMember = {
  toDb: (member: any): TeamMemberInsert => ({
    name: member.name,
    role: member.role,
    category: member.category,
    email: member.email,
    phone: member.phone || null,
    specialization: member.specialization,
    join_date: member.joinDate,
    graduation_date: member.graduationDate || null,
    image_url: member.imageUrl || null,
    bio: member.bio || null,
    is_alumni: member.isAlumni,
    current_position: member.currentPosition || null
  }),
  
  fromDb: (member: TeamMember): any => ({
    id: member.id,
    name: member.name,
    role: member.role,
    category: member.category,
    email: member.email,
    phone: member.phone,
    specialization: member.specialization,
    joinDate: member.join_date,
    graduationDate: member.graduation_date,
    imageUrl: member.image_url,
    bio: member.bio,
    isAlumni: member.is_alumni,
    currentPosition: member.current_position
  })
}

export const transformProject = {
  toDb: (project: any): ProjectInsert => ({
    title: project.title,
    description: project.description,
    status: project.status,
    lead: project.lead,
    start_date: project.startDate,
    end_date: project.endDate || null,
    category: project.category,
    tags: project.tags || [],
    funding: project.funding || null,
    collaborators: project.collaborators || []
  }),
  
  fromDb: (project: Project): any => ({
    id: project.id,
    title: project.title,
    description: project.description,
    status: project.status,
    lead: project.lead,
    startDate: project.start_date,
    endDate: project.end_date,
    category: project.category,
    tags: project.tags,
    funding: project.funding,
    collaborators: project.collaborators
  })
}
