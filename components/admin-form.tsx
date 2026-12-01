"use client";
import {createBrowserClient} from "@supabase/ssr";
import {startTransition,useActionState,useState} from "react";
import {Button} from "./ui/button";
import {type Result} from "@/app/admin/actions";
import {extensions} from "@/lib/admin-config";

type Action=(state:Result,form:FormData)=>Promise<Result>;
export function ActionForm({action,children,submit,upload=false,video=false}:{action:Action;children:React.ReactNode;submit:string;upload?:boolean;video?:boolean}){
 const [uploaded,setUploaded]=useState<{file:File;path:string}>();
 const [state,run,pending]=useActionState(async (previous:Result,form:FormData)=>{
  const file=form.get("file");
  form.delete("file");
  if(file instanceof File&&file.size){
   const extension=extensions[file.type];
   if(!extension||(!video&&file.type.startsWith("video/"))||file.size>25*1024*1024)return {error:"Choose a supported file up to 25 MB."};
   const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
   if(!url||!key)return {error:"Supabase Storage is unavailable."};
   if(uploaded?.file.name===file.name&&uploaded.file.size===file.size&&uploaded.file.lastModified===file.lastModified){
    form.set("media_path",uploaded.path);
   } else {
    const db=createBrowserClient(url,key);
    const path=crypto.randomUUID()+"."+extension;
    const {error}=await db.storage.from("site-media").upload(path,file,{contentType:file.type});
    if(error)return {error:"Upload failed. Check the file and try again."};
    setUploaded({file,path});
    form.set("media_path",path);
   }
  }
  return action(previous,form);
 },{});
 return <form className="form admin-form" onSubmit={event=>{event.preventDefault();const form=new FormData(event.currentTarget);startTransition(()=>run(form));}}><fieldset disabled={pending}>{children}{upload&&<label>Upload a new file<input name="file" type="file" accept={video?"image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm":"image/jpeg,image/png,image/webp,image/avif"}/><small>Maximum 25 MB</small></label>}<Button disabled={pending}>{pending?"Working…":submit}</Button></fieldset>{state.error&&<p role="alert" className="form-error">{state.error}</p>}{state.success&&<p role="status">{state.success}</p>}</form>;
}