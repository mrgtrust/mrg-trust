import Link from "next/link";
import {notFound} from "next/navigation";
import {z} from "zod";
import {adminCheck} from "@/lib/supabase";
import {type Entry,pageKey} from "@/lib/content";
import {catalog,kinds,labels,pageFields,projectStatuses,type Catalog} from "@/lib/admin-config";
import {focus,pages} from "@/lib/site";
import {ActionForm} from "@/components/admin-form";
import {remove,save} from "../../../actions";

type Props={params:Promise<{table:string;id:string}>};
export default async function Editor({params}:Props){
 const {table,id}=await params;
 const {db,allowed}=await adminCheck();
 if(!allowed||!db)return null;
 if(!Object.hasOwn(catalog,table)||(id!=="new"&&!z.uuid().safeParse(id).success))notFound();
 const key=table as Catalog;
 const {label,fields}=catalog[key];
 let row:Entry|undefined;
 if(id!=="new"){
  const {data,error}=await db.from(key).select("*").eq("id",id).maybeSingle();
  if(error)throw new Error("Unable to load content.");
  if(!data)notFound();
  row=data as Entry;
 }
 const categories=key==="projects"?await db.from("project_categories").select("id,title").order("title"):null;
 if(categories?.error)throw new Error("Unable to load project categories.");
 const pageOptions=[["site-contact","Website Contact & Donation Settings"],...Object.entries(pages).map(([path,value])=>[pageKey(path),value.title])];
 return <><Link href={"/admin/"+key}>Back to {label}</Link><h1>{row?"Edit "+row.title:"Add Record"}</h1>
 {key==="pages"&&<p className="empty">For Website Contact & Donation Settings, enter the email in Summary and phone in Content. Use the dedicated fields for address, social links and donation URL. Unpublished page overrides use the built-in text.</p>}
 <ActionForm action={save.bind(null,key,row?.id ?? null)} submit="Save Record" upload={(fields as readonly string[]).includes("media")} video={key==="gallery"}>
  {fields.map(field=>{
    const label=key==="pages"&&pageFields[field]?pageFields[field]:labels[field];
    if(field==="media")return <div key={field}>{row?.media_path&&<p>Current file: {row.media_path}</p>}<input type="hidden" name="media_path" value={row?.media_path??""}/><label>{labels.media_alt}<input name="media_alt" defaultValue={row?.media_alt} maxLength={300}/></label></div>;
    if(field==="published"||field==="approved"||field==="verified")return <label key={field} className="check"><input type="checkbox" name={field} defaultChecked={row?.[field]}/>{label}</label>;
    if(field==="slug"&&key==="pages")return <label key={field}>{label}<select name={field} defaultValue={row?.slug}>{pageOptions.map(([value,title])=><option key={value} value={value}>{title}</option>)}</select></label>;
    if(field==="kind"||field==="status")return <label key={field}>{label}<select name={field} defaultValue={row?.[field]}>{(field==="status"?projectStatuses:kinds[key as keyof typeof kinds]).map(value=><option value={value} key={value}>{value}</option>)}</select></label>;
    if(field==="category"&&key==="gallery"){
      const options=new Set([...focus.map(area=>area[1]),"Training Activities","Events","Project Photographs",row?.category].filter(Boolean));
      return <label key={field}>{label}<select name={field} defaultValue={row?.category??""}><option value="">No category</option>{[...options].map(value=><option key={value}>{value}</option>)}</select></label>;
    }
    if(field==="category"&&key==="projects")return <label key={field}>{label}<select name={field} defaultValue={row?.category??""}><option value="">No category</option>{categories?.data?.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}</select></label>;
    if(field==="summary"||field==="body"||field==="outcome")return <label key={field}>{label}<textarea name={field} defaultValue={row?.[field]} rows={field==="body"?7:3} maxLength={field==="summary"?1000:field==="outcome"?6000:30000}/></label>;
    return <label key={field}>{label}<input name={field} defaultValue={row?.[field]??""} required={field==="title"||field==="slug"} type={field==="value"?"number":field==="external_url"?"url":"text"} min={field==="value"?0:undefined} max={field==="value"?2147483647:undefined} maxLength={field==="title"?180:field==="slug"?160:undefined} pattern={field==="slug"?"[a-z0-9]+(-+[a-z0-9]+)*":undefined}/></label>;
  })}
 </ActionForm>
 {row&&<details className="delete-box"><summary>Delete Record</summary><ActionForm action={remove.bind(null,key,row.id)} submit="Permanently Delete"><label className="check"><input type="checkbox" name="confirm" required/>Confirm deletion of {row.title}</label></ActionForm></details>}
 </>;
}