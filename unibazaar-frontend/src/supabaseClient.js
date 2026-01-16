import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mogbjwouobatjpcoswqa.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1vZ2Jqd291b2JhdGpwY29zd3FhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5MjI4NjAsImV4cCI6MjA4MTQ5ODg2MH0.0LH5uvISjx1UtAPXiJnhhCo1WNB2cHqwTBoxRF6ngAY'

export const supabase = createClient(supabaseUrl, supabaseKey)