import { createClient } from "@supabase/supabase-js";

// Uses dummy values to prevent crashes if .env is missing.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://dummyproject.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "dummy-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
