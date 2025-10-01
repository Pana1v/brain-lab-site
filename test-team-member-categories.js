// Debug script to test team member operations in Supabase
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dfyjgoabiwuuoqireepd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmeWpnb2FiaXd1dW9xaXJlZXBkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMzMwMDEsImV4cCI6MjA3NDkwOTAwMX0.qsvRrtc6QcCTd_wbqTa9P5TaZqUHQx5LvuO_6jS7lzM'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testTeamMemberOperations() {
  console.log('🔍 Testing Team Member operations with different categories...')
  
  const categories = ['faculty', 'phd', 'masters', 'bachelors', 'interns', 'staff']
  
  for (const category of categories) {
    try {
      // Test adding a team member for each category
      const testMember = {
        name: `Test ${category.charAt(0).toUpperCase() + category.slice(1)}`,
        role: `Test ${category} Role`,
        category: category,
        email: `test.${category}@example.com`,
        specialization: 'Test Specialization',
        join_date: new Date().toISOString().split('T')[0],
        is_alumni: false
      }

      console.log(`\n📝 Testing ${category} category:`)
      console.log('Attempting to add team member:', testMember)

      // Try to add the team member
      const { data: insertData, error: insertError } = await supabase
        .from('team_members')
        .insert(testMember)
        .select()
        .single()

      if (insertError) {
        throw new Error(`Write operation failed for ${category}: ${insertError.message}\nDetails: ${JSON.stringify(insertError, null, 2)}`)
      }
      console.log(`✅ Successfully added ${category} member:`, insertData)

      // Clean up test data
      const { error: deleteError } = await supabase
        .from('team_members')
        .delete()
        .eq('email', testMember.email)

      if (deleteError) {
        throw new Error(`Cleanup failed for ${category}: ${deleteError.message}`)
      }
      console.log(`✅ Cleanup successful for ${category}`)

    } catch (err) {
      console.error(`❌ Test failed for ${category}:`, err.message)
      console.error('Full error:', err)
    }
  }
}

testTeamMemberOperations()