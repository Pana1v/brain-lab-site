// Debug script to test Supabase connectivity and operations
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dfyjgoabiwuuoqireepd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmeWpnb2FiaXd1dW9xaXJlZXBkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMzMwMDEsImV4cCI6MjA3NDkwOTAwMX0.qsvRrtc6QcCTd_wbqTa9P5TaZqUHQx5LvuO_6jS7lzM'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testSupabaseConnection() {
  console.log('🔍 Testing Supabase connection and operations...')
  
  try {
    // 1. Test basic connection
    const { data: healthCheck, error: healthError } = await supabase
      .from('announcements')
      .select('count')
      .limit(1)
    
    if (healthError) {
      throw new Error(`Connection failed: ${healthError.message}`)
    }
    console.log('✅ Connection successful')

    // 2. Test write operation
    const testData = {
      title: 'Debug Test',
      content: 'Testing write operation at ' + new Date().toISOString(),
      type: 'news',
      priority: 'low',
      publish_date: new Date().toISOString().split('T')[0],
      is_active: true
    }

    console.log('📝 Attempting to write test data:', testData)
    
    const { data: insertData, error: insertError } = await supabase
      .from('announcements')
      .insert(testData)
      .select()
      .single()
    
    if (insertError) {
      throw new Error(`Write operation failed: ${insertError.message}\nDetails: ${JSON.stringify(insertError, null, 2)}`)
    }
    console.log('✅ Write successful:', insertData)

    // 3. Test read operation
    const { data: readData, error: readError } = await supabase
      .from('announcements')
      .select('*')
      .eq('title', 'Debug Test')
      .single()
    
    if (readError) {
      throw new Error(`Read operation failed: ${readError.message}`)
    }
    console.log('✅ Read successful:', readData)

    // 4. Clean up test data
    const { error: deleteError } = await supabase
      .from('announcements')
      .delete()
      .eq('title', 'Debug Test')
    
    if (deleteError) {
      throw new Error(`Cleanup failed: ${deleteError.message}`)
    }
    console.log('✅ Cleanup successful')

  } catch (err) {
    console.error('❌ Test failed:', err.message)
    console.error('Full error:', err)
  }
}

testSupabaseConnection()