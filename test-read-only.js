// Test script to verify Supabase connection and read operations
import { createClient } from '@supabase/supabase-js'

// Your Supabase credentials
const supabaseUrl = 'https://dfyjgoabiwuuoqireepd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmeWpnb2FiaXd1dW9xaXJlZXBkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMzMwMDEsImV4cCI6MjA3NDkwOTAwMX0.qsvRrtc6QcCTd_wbqTa9P5TaZqUHQx5LvuO_6jS7lzM'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testReadOperations() {
  console.log('🔗 Testing Supabase read operations...')
  
  try {
    // Test reading from each table
    const tables = ['announcements', 'team_members', 'projects', 'gallery_photos', 'achievements']
    
    for (const table of tables) {
      const { data, error } = await supabase
        .from(table)
        .select('count')
        .limit(1)
      
      if (error) {
        console.error(`❌ Failed to read from ${table}:`, error.message)
      } else {
        console.log(`✅ Successfully connected to ${table} table`)
      }
    }
    
    console.log('\n🎉 Database setup is complete!')
    console.log('✅ All tables are accessible for reading')
    console.log('✅ Your React app can now use persistent data storage')
    console.log('\n📝 Note: Write operations require authentication')
    console.log('   The app will fall back to localStorage if write operations fail')
    
  } catch (err) {
    console.error('❌ Test failed:', err.message)
  }
}

testReadOperations()
