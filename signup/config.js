import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.86.0/+esm'

const supabaseUrl = 'https://bjvevrpliergybfrowca.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJqdmV2cnBsaWVyZ3liZnJvd2NhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0NzE4NzAsImV4cCI6MjA4MDA0Nzg3MH0.WHGlM7IW_pybTDg7CviSFh_1z8MA-42bkdSzU_IFVlM'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase