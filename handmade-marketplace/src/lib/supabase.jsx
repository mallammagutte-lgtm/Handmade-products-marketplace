
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

const isConfigured =
  supabaseUrl &&
  supabaseKey &&
  supabaseUrl !== "https://your-project.supabase.co" &&
  supabaseKey !== "your_supabase_anon_key";

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;
