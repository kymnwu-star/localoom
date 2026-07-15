import { createClient } from "@supabase/supabase-js";

export type Database = {
  public: {
    Tables: {
      edition: {
        Row: {
          id: string;
          title: string;
          category: string;
          body: string;
          location: string | null;
          image_url: string | null;
          published_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["edition"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["edition"]["Row"]>;
      };
      events: {
        Row: {
          id: string;
          title: string;
          period: string;
          place: string;
          description: string;
        };
        Insert: Partial<Database["public"]["Tables"]["events"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["events"]["Row"]>;
      };
      collections: {
        Row: {
          id: string;
          title: string;
          description: string;
        };
        Insert: Partial<Database["public"]["Tables"]["collections"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["collections"]["Row"]>;
      };
      places: {
        Row: {
          id: string;
          name: string;
          neighborhood: string;
          note: string | null;
        };
        Insert: Partial<Database["public"]["Tables"]["places"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["places"]["Row"]>;
      };
    };
  };
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient<Database>(supabaseUrl, supabaseAnonKey)
    : null;
