import { createClient } from '@supabase/supabase-js'

// These 2 go come from Supabase Dashboard -> Settings -> API
// You go add them for Render later as Environment Variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://YOUR-PROJECT.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'YOUR-ANON-KEY'

export const supabase = createClient(supabaseUrl, supabaseKey)

// FAPSHI KEYS - For MoMo Payment
// You go add these for Render later as Environment Variables
export const FAPSHI_CONFIG = {
  apiUser: process.env.FAPSHI_API_USER || 'YOUR_FAPSHI_API_USER',
  apiKey: process.env.FAPSHI_API_KEY || 'YOUR_FAPSHI_API_KEY',
  baseUrl: 'https://live.fapshi.com',
}
