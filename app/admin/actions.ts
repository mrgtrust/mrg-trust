"use server";
import {z} from "zod";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {adminCheck,sessionDb} from "@/lib/supabase";
import {catalog,inbox,inboxStatuses,kinds,projectStatuses,type Catalog,type Inbox} from "@/lib/admin-config";
import {pages} from "@/lib/site";
import {pageKey} from "@/lib/content";

export type Result={error?:string;success?:string};
const idSchema=z.uuid();
const https=z.url({protocol:/^https$/});
const read=(form:FormData,key:string)=>String(form.get(key) ?? "").trim();
const text=(max:number)=>z.string().max(max);
export async function login(_:Result,form:FormData):Promise<Result>{
 const credentials=z.object({email:z.email().max(254),password:z.string().min(1).max(512)}).safeParse({email:read(form,"email"),password:form.get("password")});
 const db=await sessionDb();
 if(!db)return {error:"Supabase is not configured."};
 if(!credentials.success)return {error:"Enter your email and password."};
 const {error}=await db.auth.signInWithPassword(credentials.data);
 if(error)return {error:"Sign-in failed. Check your credentials and try again."};
 const {data}=await db.rpc("is_admin");
 if(data!==true){await db.auth.signOut();return {error:"This account does not have administrator access."};}
 redirect("/admin");
}
export async function logout(){
 const db=await sessionDb();
 await db?.auth.signOut();
 redirect("/admin/login");
}
export async function save(table:Catalog,id:string|null,_:Result,form:FormData):Promise<Result>{
 const {db,allowed}=await adminCheck();
 if(!allowed||!db)return {error:"Your administrator session has expired."};
 if(!Object.hasOwn(catalog,table)||(id&&!idSchema.safeParse(id).success))return {error:"Invalid record."};
 const fields=new Set<string>(catalog[table].fields);
 const supported={
  slug:z.string().min(1).max(160).regex(/^[a-z0-9]+(-+[a-z0-9]+)*$/),
  title:z.string().min(1).max(180),summary:text(1000),body:text(30000),
  category:table==="projects"?idSchema.nullable():text(160).nullable(),
  status:z.enum(projectStatuses),kind:table==="gallery"?z.enum(kinds.gallery):z.enum(kinds.team_members),
  value:z.number().int().min(0).max(2147483647).nullable(),location:text(300),
  outcome:text(6000),external_url:https.nullable(),media_alt:text(300),
  media_path:z.string().regex(/^[a-f0-9-]{36}\.(jpg|png|webp|avif|mp4|webm)$/).nullable(),
  published:z.boolean(),verified:z.boolean(),approved:z.boolean(),
 };
 if(fields.has("media")){fields.add("media_path");fields.add("media_alt");}
 const raw:Record<string,unknown>={};
 for(const field of Object.keys(supported)){
  if(!fields.has(field))continue;
  const value=read(form,field);
  if(["published","verified","approved"].includes(field))raw[field]=value==="on";
  else if(field==="value")raw[field]=value?Number(value):null;
  else if(["category","external_url","media_path"].includes(field))raw[field]=value||null;
  else raw[field]=value;
 }
 const parsed=z.object(supported).partial().safeParse(raw);
 if(!parsed.success)return {error:"Check the value for "+parsed.error.issues[0].path.join(" ")+ "."};
 const data=parsed.data;
 if(table==="pages"){
  if(data.slug==="site-contact"){
   if(!z.email().safeParse(data.summary).success || !/^\+?[0-9 ()-]{6,35}$/.test(data.body ?? ""))return {error:"Enter a valid contact email in Summary and phone in Content."};
   if(data.outcome?.split(/\s+/).filter(Boolean).some(link=>!https.safeParse(link).success))return {error:"Enter official HTTPS social links only."};
  }else if(!Object.keys(pages).map(pageKey).includes(data.slug ?? ""))return {error:"Select a known website page key."};
 }
 if(data.published){
  if(table==="impact_statistics"&&(!data.verified || data.value==null))return {error:"Verify the total before publishing it."};
  if((table==="partners"||table==="success_stories")&&!data.approved)return {error:"Confirm permission before publishing."};
  if(table==="success_stories"&&(!data.body||!data.outcome))return {error:"Enter the approved journey and outcome before publishing."};
  if(table==="gallery"&&!data.media_path&&!(data.kind==="video"&&data.external_url))return {error:"Add a file or video link before publishing."};
 }
 if(table==="gallery"&&data.media_path && (data.kind==="video")!==/\.(mp4|webm)$/.test(data.media_path))return {error:"The file must match the selected media type."};
 if(table!=="gallery"&&data.media_path&&/\.(mp4|webm)$/.test(data.media_path))return {error:"Choose an image for this record."};
 if(table==="projects"&&["upcoming","partners"].includes(data.slug ?? ""))return {error:"That slug is reserved for a project listing."};
 const query=id?db.from(table).update(data).eq("id",id):db.from(table).insert(data);
 const {error}=await query.select("id").single();
 if(error){console.error("Admin content save failed",table,error.code);return {error:error.code==="23505"?"That slug is already in use.":"The record could not be saved. Check your values and try again."};}
 revalidatePath("/", "layout");
 redirect("/admin/"+table+"?notice=saved");
}
export async function remove(table:Catalog,id:string,_:Result,form:FormData):Promise<Result>{
 const {db,allowed}=await adminCheck();
 if(!allowed||!db||!Object.hasOwn(catalog,table)||!idSchema.safeParse(id).success)return {error:"Deletion is unavailable."};
 if(form.get("confirm")!=="on")return {error:"Confirm the deletion first."};
 const {error}=await db.from(table).delete().eq("id",id).select("id").single();
 if(error)return {error:"The record could not be deleted."};
 revalidatePath("/", "layout");
 redirect("/admin/"+table+"?notice=deleted");
}
export async function updateEnquiry(table:Inbox,id:string,_:Result,form:FormData):Promise<Result>{
 const {db,allowed}=await adminCheck();
 const status=z.enum(inboxStatuses).safeParse(form.get("status"));
 if(!allowed||!db||!Object.hasOwn(inbox,table)||!idSchema.safeParse(id).success||!status.success)return {error:"Status update is unavailable."};
 const {error}=await db.from(table).update({status:status.data}).eq("id",id).select("id").single();
 if(error)return {error:"Could not update the status."};
 revalidatePath("/admin/"+table);
 return {success:"Status updated."};
}