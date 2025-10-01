// Test script to verify write operations work
import { createClient } from '@supabase/supabase-js'

// Your Supabase credentials
const supabaseUrl = 'https://dfyjgoabiwuuoqireepd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmeWpnb2FiaXd1dW9xaXJlZXBkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMzMwMDEsImV4cCI6MjA3NDkwOTAwMX0.qsvRrtc6QcCTd_wbqTa9P5TaZqUHQx5LvuO_6jS7lzM'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testWriteOperations() {
  console.log('🧪 Testing write operations...')
  
  try {
    // Test creating an announcement
    const testAnnouncement = {
      title: 'Test Announcement - Write Operation',
      content: 'This is a test to verify write operations work correctly.',
      type: 'news',
      priority: 'low',
      publish_date: new Date().toISOString().split('T')[0],
      is_active: true,
      tags: ['test', 'write-operation']
    }
    
    const { data: created, error: createError } = await supabase
      .from('announcements')
      .insert(testAnnouncement)
      .select()
      .single()
    
    if (createError) {
      console.error('❌ CREATE test failed:', createError.message)
      console.error('You need to run the update-policies.sql script in your Supabase dashboard')
      return false
    }
    
    console.log('✅ CREATE test passed - announcement created with ID:', created.id)
    
    // Test updating the announcement
    const { data: updated, error: updateError } = await supabase
      .from('announcements')
      .update({ title: 'Updated Test Announcement' })
      .eq('id', created.id)
      .select()
      .single()
    
    if (updateError) {
      console.error('❌ UPDATE test failed:', updateError.message)
      return false
    }
    
    console.log('✅ UPDATE test passed')
    
    // Test deleting the announcement
    const { error: deleteError } = await supabase
      .from('announcements')
      .delete()
      .eq('id', created.id)
    
    if (deleteError) {
      console.error('❌ DELETE test failed:', deleteError.message)
      return false
    }
    
    console.log('✅ DELETE test passed')
    console.log('🎉 All write operations working correctly!')
    console.log('Your app should now persist data properly.')
    return true
    
  } catch (err) {
    console.error('❌ Write test failed:', err.message)
    return false
  }
}

testWriteOperations()
