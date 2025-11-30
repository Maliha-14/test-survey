import { createClient } from '@supabase/supabase-js'

let supaUrl = "https://urtatwjlckaamweijizz.supabase.co"
let supaKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVydGF0d2psY2thYW13ZWlqaXp6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0NzcxODEsImV4cCI6MjA4MDA1MzE4MX0.tYlUkLsFawQPJbGyYvqwFHXbsbUyBTsh4WiUjeKzooA"

const supabase = createClient(supaUrl,supaKey)

export default supabase;