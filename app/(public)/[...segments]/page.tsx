import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {cache} from "react";
import {asset,getContact,pageOverride,publicEntry} from "@/lib/content";
import {defaultBody,media,pages} from "@/lib/site";
import {ProjectReferences} from "@/components/project-references";
import {Contact,FocusCards,Projects} from "@/components/public";

import {Button} from "@/components/ui/button";

type Props={params:Promise<{segments:string[]}>};
const resolve=cache(async(path:string)=>{
 if(Object.hasOwn(pages,path)){
  const page=pages[path],entry=await pageOverride(path);
  return {title:entry?.title ?? page.title, summary:entry?.summary ?? page.summary,body:entry?.body || defaultBody[path],image:asset(entry?.media_path) ?? (path==="/about"&&page.image?media(page.image):undefined),illustration:!entry?.media_path,alt:entry?.media_alt};
 }
 const [,group,slug,...rest]=path.split("/");
 if(!slug||rest.length||group!=="projects")return null;
 const row=await publicEntry(group,slug);
 if(!row)return null;
 return {title:row.title,summary:row.summary,body:row.body,image:asset(row.media_path),illustration:!row.media_path,alt:row.media_alt,status:row.status};
});
export function generateStaticParams(){
 return Object.keys(pages).filter(path=>path!=="/").map(path=>({segments:path.slice(1).split("/")}));
}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const path="/"+(await params).segments.join("/");
 const info=await resolve(path);
 if(!info)return {title:"Page not found",robots:{index:false}};
 return {title:info.title,description:info.summary,alternates:{canonical:path},openGraph:{title:info.title+" | MRG Trust",description:info.summary,url:path,images:info.image?[info.image]:undefined}};
}
async function PageContent({path}:{path:string}){
 switch(path){
  case "/our-work":return <FocusCards showImages={false}/>;
  case "/projects":return <><ProjectReferences/><section className="project-references"><h2>MRG Trust Projects</h2><Projects/></section></>;
  case "/projects/upcoming":return <><p><Link href="/projects#upcoming-programmes">Browse the scheme watchlist</Link></p><section className="project-references"><h2>Upcoming MRG Trust Projects</h2><Projects mode="upcoming"/></section><Link href="/projects">View all projects</Link></>;
  case "/contact":return <Contact map/>;
  case "/donate":{
   const {donation}=await getContact();
   return <Button asChild>{donation?<a href={donation}>Continue to Donation</a>:<Link href="/contact">Ask About Giving</Link>}</Button>;
  }
  default:return path.startsWith("/our-work/")?<div className="actions"><Button asChild><Link href="/projects">Explore Projects</Link></Button><Button variant="outline" asChild><Link href="/contact">Contact Us</Link></Button></div>:null;
 }
}
export default async function InnerPage({params}:Props){
 const {segments}=await params;
 const path="/"+segments.join("/");
 const info=await resolve(path);
 if(!info)notFound();
 const parent=segments.length>1?"/"+segments[0]:null;
 return <>
  <section className="page-banner"><div className={"wrap banner-grid"+(info.image?"":" banner-text-only")}><div><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{parent&&<><span aria-hidden="true">/</span><Link href={parent}>{pages[parent].title}</Link></>}<span aria-hidden="true">/</span><span aria-current="page">{info.title}</span></nav><h1>{info.title}</h1><p>{info.summary}</p></div>{info.image&&<figure className="banner-photo"><Image src={info.image} unoptimized={info.image.startsWith("/api/")} alt={info.alt ?? ""} fill sizes="(max-width: 700px) 100vw, 32vw" preload/>{info.illustration&&<figcaption>Illustrative imagery</figcaption>}</figure>}</div></section>
  <div className="wrap page-content">{info.status&&path.startsWith("/projects/")&&<p className="eyebrow">{info.status==="active"?"Ongoing":info.status}</p>}{info.body&&<div className="article body-text">{info.body}</div>}<PageContent path={path}/></div>
 </>;
}