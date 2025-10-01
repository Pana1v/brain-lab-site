// Debug script to test team members operations
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dfyjgoabiwuuoqireepd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmeWpnb2FiaXd1dW9xaXJlZXBkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMzMwMDEsImV4cCI6MjA3NDkwOTAwMX0.qsvRrtc6QcCTd_wbqTa9P5TaZqUHQx5LvuO_6jS7lzM'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testTeamMembersOperations() {
  console.log('🔍 Testing Team Members operations...')
  
  try {
    // 1. Test basic connection
    const { data: healthCheck, error: healthError } = await supabase
      .from('team_members')
      .select('count')
      .limit(1)
    
    if (healthError) {
      throw new Error(`Connection failed: ${healthError.message}`)
    }
    console.log('✅ Connection successful')

    // 2. Test write operation with all required fields
    const testMember = {
      name: 'Test Member',
      role: 'Research Assistant',
      category: 'phd', // Must be one of: faculty, phd, masters, bachelors, interns, staff
      email: 'test@example.com',
      specialization: 'AI and Machine Learning',
      join_date: new Date().toISOString().split('T')[0],
      is_alumni: false
    }

    console.log('📝 Attempting to add team member:', testMember)
    
    const { data: insertData, error: insertError } = await supabase
      .from('team_members')
      .insert(testMember)
      .select()
      .single()
    
    if (insertError) {
      throw new Error(`Write operation failed: ${insertError.message}\nDetails: ${JSON.stringify(insertError, null, 2)}`)
    }
    console.log('✅ Write successful:', insertData)

    // 3. Test read operation
    const { data: readData, error: readError } = await supabase
      .from('team_members')
      .select('*')
      .eq('email', 'test@example.com')
      .single()
    
    if (readError) {
      throw new Error(`Read operation failed: ${readError.message}`)
    }
    console.log('✅ Read successful:', readData)

    // 4. Clean up test data
    const { error: deleteError } = await supabase
      .from('team_members')
      .delete()
      .eq('email', 'test@example.com')
    
    if (deleteError) {
      throw new Error(`Cleanup failed: ${deleteError.message}`)
    }
    console.log('✅ Cleanup successful')

  } catch (err) {
    console.error('❌ Test failed:', err.message)
    console.error('Full error:', err)
  }
}

testTeamMembersOperations()