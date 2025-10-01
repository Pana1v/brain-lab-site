import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types based on your schema
export interface Database {
  public: {
    Tables: {
      announcements: {
        Row: {
          id: string
          title: string
          content: string
          type: 'opening' | 'news' | 'event' | 'deadline'
          priority: 'low' | 'medium' | 'high'
          publish_date: string
          expiry_date: string | null
          is_active: boolean
          tags: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          type: 'opening' | 'news' | 'event' | 'deadline'
          priority: 'low' | 'medium' | 'high'
          publish_date: string
          expiry_date?: string | null
          is_active?: boolean
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          type?: 'opening' | 'news' | 'event' | 'deadline'
          priority?: 'low' | 'medium' | 'high'
          publish_date?: string
          expiry_date?: string | null
          is_active?: boolean
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      team_members: {
        Row: {
          id: string
          name: string
          role: string
          category: 'faculty' | 'phd' | 'masters' | 'bachelors' | 'interns' | 'staff'
          email: string
          phone: string | null
          specialization: string
          join_date: string
          graduation_date: string | null
          image_url: string | null
          bio: string | null
          is_alumni: boolean
          current_position: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          role: string
          category: 'faculty' | 'phd' | 'masters' | 'bachelors' | 'interns' | 'staff'
          email: string
          phone?: string | null
          specialization: string
          join_date: string
          graduation_date?: string | null
          image_url?: string | null
          bio?: string | null
          is_alumni?: boolean
          current_position?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          role?: string
          category?: 'faculty' | 'phd' | 'masters' | 'bachelors' | 'interns' | 'staff'
          email?: string
          phone?: string | null
          specialization?: string
          join_date?: string
          graduation_date?: string | null
          image_url?: string | null
          bio?: string | null
          is_alumni?: boolean
          current_position?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          description: string
          status: 'ongoing' | 'completed'
          lead: string
          start_date: string
          end_date: string | null
          category: string
          tags: string[]
          funding: string | null
          collaborators: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          status: 'ongoing' | 'completed'
          lead: string
          start_date: string
          end_date?: string | null
          category: string
          tags?: string[]
          funding?: string | null
          collaborators?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          status?: 'ongoing' | 'completed'
          lead?: string
          start_date?: string
          end_date?: string | null
          category?: string
          tags?: string[]
          funding?: string | null
          collaborators?: string[]
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
