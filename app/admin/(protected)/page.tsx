import {adminCheck} from "@/lib/supabase";
import Link from "next/link";
export default async function Dashboard(){
 const {db,allowed}=await adminCheck();
 if(!db||!allowed)return null;
 const summaries=[
  ["Total Projects","projects",null,null],
  ["Active Projects","projects","status","active"],
  ["Upcoming Projects","projects","status","upcoming"],
  ["Published News","news","published",true],
  ["Gallery Images","gallery","kind","image"],
  ["New Contact Enquiries","enquiries","status","new"],
  ["New Volunteer Applications","volunteer_applications","status","new"],
  ["New CSR Enquiries","csr_enquiries","status","new"]
 ] as const;
 const results=await Promise.all(summaries.map(async ([label,table,field,value])=>{
  const query=db.from(table).select("id",{head:true,count:"exact"});
  const {count,error}=await (field?query.eq(field,value):query);
  return {label,table,count:error?null:count};
 }));
 return <><h1>Dashboard</h1><div className="cards">{results.map(item=><Link className="card card-copy dashboard-tile" key={item.label} href={"/admin/"+item.table}><strong>{item.count??"Unavailable"}</strong>{item.label}</Link>)}</div></>;
}