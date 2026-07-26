import { createClient } from '@supabase/supabase-js';

const DEFAULT_URL = 'https://cpcsijhmfshfbeamxugw.supabase.co';
const DEFAULT_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNwY3NpamhtZnNoZmJlYW14dWd3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM2NDUwMzcsImV4cCI6MjA5OTIyMTAzN30.k1GaAtr7UFsTWXy9wcz20x6qNWHg5AGxyEclprydGu8';

let supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_URL;
let supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_ANON_KEY;

if (supabaseUrl.includes('placeholder')) {
  supabaseUrl = DEFAULT_URL;
}
if (supabaseAnonKey.includes('placeholder')) {
  supabaseAnonKey = DEFAULT_ANON_KEY;
}

// Clean up the URL just in case it includes /rest/v1 or trailing slashes
if (supabaseUrl.endsWith('/rest/v1/')) {
  supabaseUrl = supabaseUrl.replace('/rest/v1/', '');
} else if (supabaseUrl.endsWith('/rest/v1')) {
  supabaseUrl = supabaseUrl.replace('/rest/v1', '');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
