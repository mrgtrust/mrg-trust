import "server-only";
import {cache} from "react";
import {publicDb} from "./supabase";

export type Entry = {
 id:string; slug:string; title:string; summary:string; body:string; media_path:string|null; media_alt:string;
 category:string|null; status:string; kind:string; value:number|null; verified:boolean; approved:boolean;
 location:string; outcome:string; external_url:string|null; published:boolean; updated_at:string;
};
export const tables = ["pages","projects","project_categories","team_members","partners","impact_statistics","success_stories","gallery","news"] as const;
export type Table = typeof tables[number];
export const publicRows = cache(async (table:Table)=>{
 if (!publicDb) return [];
 const {data,error}=await publicDb.from(table).select("*").eq("published",true).order("created_at",{ascending:false});
 if(error) {console.error("Public content query failed",table,error.code); return [];}
 return (data ?? []) as Entry[];
});
export const publicEntry = cache(async (table:"projects"|"news",slug:string)=>{
 if(!publicDb)return undefined;
 const {data,error}=await publicDb.from(table).select("*").eq("published",true).eq("slug",slug).maybeSingle();
 if(error)console.error("Public record query failed",table,error.code);
 return data as Entry | undefined;
});
export const pageOverride = cache(async (path:string)=>{
 if(!publicDb)return undefined;
 const {data,error}=await publicDb.from("pages").select("*").eq("published",true).eq("slug",pageKey(path)).maybeSingle();
 if(error) console.error("Page query failed",error.code);
 return data as Entry | undefined;
});
export function pageKey(path:string){return path==="/"?"home":path.slice(1).replaceAll("/","--");}
export const getContact = cache(async ()=>{
 const entry=await pageOverride("/site-contact");
 return {email:entry?.summary || "mrgtrustrsn@gmail.com",phone:entry?.body || "+91 9667000707",address:entry?.location ?? "",donation:entry?.external_url ?? "",social:(entry?.outcome ?? "").split(/\s+/).filter(url=>url.startsWith("https://") && URL.canParse(url))};
});
export function asset(path:string|null|undefined) {
 if(!path) return undefined;
 if(path.startsWith("/images/")) return path;
 return "/api/media/"+encodeURIComponent(path);
}