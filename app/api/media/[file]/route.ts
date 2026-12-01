import {publicDb,key,url} from "@/lib/supabase";
export async function GET(request:Request,{params}:{params:Promise<{file:string}>}){
 const {file}=await params;
 if(!publicDb || !key || !url || !/^[a-f0-9-]{36}\.(jpg|png|webp|avif|mp4|webm)$/.test(file))return new Response(null,{status:404});
 const headers=new Headers({apikey:key,Authorization:"Bearer "+key});
 const range=request.headers.get("range");
 if(range)headers.set("Range",range);
 const response=await fetch(new URL("/storage/v1/object/authenticated/site-media/"+file,url),{headers,cache:"no-store"});
 if(!response.ok)return new Response(null,{status:response.status===416?416:404});
 const outgoing=new Headers({"Cache-Control":"no-store"});
 for(const name of ["content-type","content-length","content-range","accept-ranges"]){
  const value=response.headers.get(name);
  if(value)outgoing.set(name,value);
 }
 return new Response(response.body,{status:response.status,headers:outgoing});
}