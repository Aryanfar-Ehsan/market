// src/lib/supabaseClient.ts
import { createClient } from "@supabase/supabase-js";

// مطمئن شو این متغیرها در .env.local موجود هستند
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
