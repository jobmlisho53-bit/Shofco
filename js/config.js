const SUPABASE_URL =
"https://gsropdxcoyanoyeriyis.supabase.co";

const SUPABASE_KEY =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdzcm9wZHhjb3lhbm95ZXJpeWlzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA3ODY2MjIsImV4cCI6MjA5NjM2MjYyMn0.ZtiduMHpgJGNWi8zHqQ4UA1xVkDK9Hr-KBnULpj1ZCw";

const supabaseClient =
supabase.createClient(
SUPABASE_URL,
SUPABASE_KEY
);
