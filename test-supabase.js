// Simple test script to verify Supabase connection
// Run this with: node test-supabase.js

import { createClient } from '@supabase/supabase-js'

// Your Supabase credentials
const supabaseUrl = 'https://dfyjgoabiwuuoqireepd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRmeWpnb2FiaXd1dW9xaXJlZXBkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzMzMwMDEsImV4cCI6MjA3NDkwOTAwMX0.qsvRrtc6QcCTd_wbqTa9P5TaZqUHQx5LvuO_6jS7lzM'

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables!')
  console.error('Please check your .env.local file and ensure it contains:')
  console.error('VITE_SUPABASE_URL=your_supabase_project_url')
  console.error('VITE_SUPABASE_ANON_KEY=your_supabase_anon_key')
  process.exit(1)
}

console.log('🔗 Testing Supabase connection...')
console.log('URL:', supabaseUrl)

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testConnection() {
  try {
    // Test basic connection by querying a table
    const { data, error } = await supabase
      .from('announcements')
      .select('count')
      .limit(1)
    
    if (error) {
      console.error('❌ Database connection failed:', error.message)
      console.error('Make sure:')
      console.error('1. Your Supabase project is active')
      console.error('2. The database tables are created (run the migration)')
      console.error('3. Your anon key has the correct permissions')
      return false
    }
    
    console.log('✅ Supabase connection successful!')
    console.log('✅ Database tables are accessible')
    return true
  } catch (err) {
    console.error('❌ Connection test failed:', err.message)
    return false
  }
}

async function testCRUD() {
  console.log('\n🧪 Testing CRUD operations...')
  
  try {
    // Test CREATE
    const testAnnouncement = {
      title: 'Test Announcement',
      content: 'This is a test announcement to verify CRUD operations.',
      type: 'news',
      priority: 'low',
      publish_date: new Date().toISOString().split('T')[0],
      is_active: true,
      tags: ['test', 'crud']
    }
    
    const { data: created, error: createError } = await supabase
      .from('announcements')
      .insert(testAnnouncement)
      .select()
      .single()
    
    if (createError) {
      console.error('❌ CREATE test failed:', createError.message)
      return false
    }
    
    console.log('✅ CREATE test passed')
    
    // Test READ
    const { data: read, error: readError } = await supabase
      .from('announcements')
      .select('*')
      .eq('id', created.id)
      .single()
    
    if (readError) {
      console.error('❌ READ test failed:', readError.message)
      return false
    }
    
    console.log('✅ READ test passed')
    
    // Test UPDATE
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
    
    // Test DELETE
    const { error: deleteError } = await supabase
      .from('announcements')
      .delete()
      .eq('id', created.id)
    
    if (deleteError) {
      console.error('❌ DELETE test failed:', deleteError.message)
      return false
    }
    
    console.log('✅ DELETE test passed')
    console.log('✅ All CRUD operations working correctly!')
    return true
    
  } catch (err) {
    console.error('❌ CRUD test failed:', err.message)
    return false
  }
}

async function main() {
  console.log('🚀 Starting Supabase setup verification...\n')
  
  const connectionOk = await testConnection()
  if (!connectionOk) {
    process.exit(1)
  }
  
  const crudOk = await testCRUD()
  if (!crudOk) {
    process.exit(1)
  }
  
  console.log('\n🎉 All tests passed! Your Supabase setup is working correctly.')
  console.log('You can now run your React app with persistent data storage.')
}

main().catch(console.error)
