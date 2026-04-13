import { createClient } from "@supabase/supabase-js";
import { Product } from "./mockData";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dummy.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "dummy";

export const supabase = createClient(supabaseUrl, supabaseKey);

// We define our Supabase Product type. 
// It matches the existing `Product` interface in our mockData.ts
// so we don't have to change all the components.
export type SupabaseProduct = Product;
