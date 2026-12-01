import Link from "next/link";
import {notFound} from "next/navigation";
import {adminCheck} from "@/lib/supabase";
import {catalog,inbox,inboxStatuses,type Catalog,type Inbox} from "@/lib/admin-config";
import {ActionForm} from "@/components/admin-form";
import {Button} from "@/components/ui/button";
import {updateEnquiry} from "../../actions";
type Props={params:Promise<{table:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>};
const batch=25;
const scalar=(value:unknown)=>typeof value==="string"?value:"";
const badge=(value:string)=>value.replaceAll("_"," ");
export default async function Listing({params,searchParams}:Props){
 const {table}=await params;
 const {db,allowed}=await adminCheck();
 if(!db||!allowed)return null;
 const content=Object.hasOwn(catalog,table);
 if(!content&&!Object.hasOwn(inbox,table))notFound();
 const options=await searchParams;
 const status=scalar(options.status), q=scalar(options.q).trim().slice(0,120);
 const page=Math.max(1,Math.min(100000,Number.parseInt(scalar(options.page),10)||1));
 const query=db.from(table).select("*",{count:"exact"}).order("created_at",{ascending:false}).order("id").range((page-1)*batch,page*batch-1);
 if(!content&&inboxStatuses.some(item=>item===status))query.eq("status",status);
 if(q){
  const term=q.replace(/[%_\\]/g," ").replace(/[(),"']/g," ").trim();
  if(term){
   if(content)query.ilike("title","%"+term+"%");
   else query.or("name.ilike.%"+term+"%,email.ilike.%"+term+"%,organization.ilike.%"+term+"%");
  }
 }
 const {data,error,count}=await query;
 const title=content?catalog[table as Catalog].label:inbox[table as Inbox];
 function pageLink(next:number){
  return "/admin/"+table+"?"+new URLSearchParams({page:String(next),q,status}).toString();
 }
 return <><div className="admin-title"><h1>{title}</h1>{content&&<Button asChild><Link href={"/admin/"+table+"/new"}>Add Record</Link></Button>}</div>
  {(options.notice==="saved"||options.notice==="deleted")&&<p role="status">{options.notice==="saved"?"Record saved.":"Record deleted."}</p>}
  <form className="filters"><label>Search<input name="q" defaultValue={q} maxLength={120}/></label>{!content&&<label>Status<select name="status" defaultValue={status}><option value="">All statuses</option>{inboxStatuses.map(item=><option key={item} value={item}>{badge(item)}</option>)}</select></label>}<Button variant="outline">Filter</Button></form>
  {error?<p role="alert">Could not load records. Verify the database setup and try again.</p>:<>
   {!data?.length&&<p className="empty">No records found.</p>}
   <div className="record-list">{data?.map(row=>content?<article className="record" key={row.id}><div><h2>{row.title}</h2><p>{row.slug} · {row.published?"Published":"Draft"}</p></div><Button variant="outline" asChild><Link href={"/admin/"+table+"/"+row.id}>Edit<span className="sr-only"> {row.title}</span></Link></Button></article>:<article className="record enquiry-record" key={row.id}><div><h2>{row.name}</h2><p><a href={"mailto:"+row.email}>{row.email}</a>{row.phone&&<> · <a href={"tel:"+row.phone}>{row.phone}</a></>}{row.organization&&" · "+row.organization}</p><p>{new Intl.DateTimeFormat("en-IN",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kolkata"}).format(new Date(row.created_at))}</p><p className="body-text">{row.message}</p></div><ActionForm action={updateEnquiry.bind(null,table as Inbox,row.id)} submit="Save Status"><label>Status<select name="status" defaultValue={row.status}>{inboxStatuses.map(item=><option key={item} value={item}>{badge(item)}</option>)}</select></label></ActionForm></article>)}</div>
   <div className="actions pagination">{page>1&&<Link href={pageLink(page-1)}>Previous</Link>}{count!=null&&page*batch<count&&<Link href={pageLink(page+1)}>Next</Link>}</div>
  </>}
 </>;
}