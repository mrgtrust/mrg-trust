import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { cache } from "react";

export const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const publicDb = url && key ? createClient(url,key, {
  auth:{ persistSession:false, autoRefreshToken:false },
  global:{ fetch:(input,init)=>fetch(input,{...init,cache:"no-store"}) }
}) : null;

export async function sessionDb() {
  if (!url || !key) return null;
  const jar = await cookies();
  return createServerClient(url,key,{cookies:{
    getAll:()=>jar.getAll(),
    setAll:(items)=>{ try { items.forEach(({name,value,options})=>jar.set(name,value,options)); } catch { /* Proxy persists refreshed session cookies. */ } }
  }});
}

export const adminCheck = cache(async ()=>{
  const db = await sessionDb();
  if (!db) return { db:null, allowed:false };
  const {data:{user}} = await db.auth.getUser();
  if (!user) return {db,allowed:false};
  const {data,error}=await db.rpc("is_admin");
  return {db,allowed:!error && data===true};
});