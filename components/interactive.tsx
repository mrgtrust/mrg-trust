"use client";
import {useState} from "react";

import Link from "next/link";
import type {Entry} from "@/lib/content";

import {Photo} from "./photo";

export function ProjectList({records,categories,emptyMessage}:{records: Array<Entry & {image?:string}>; categories:Record<string,string>; emptyMessage:string}){
 const [category,setCategory]=useState("");
 const [status,setStatus]=useState("");
 if(!records.length)return <p className="empty">{emptyMessage}</p>;
 const filtered=records.filter(item=>(!category || item.category===category)&&(!status || item.status===status));
 return <>
  <div className="filters"><label>Focus area<select value={category} onChange={event=>setCategory(event.target.value)}><option value="">All focus areas</option>{Object.entries(categories).map(([id,title])=><option value={id} key={id}>{title}</option>)}</select></label><label>Status<select value={status} onChange={event=>setStatus(event.target.value)}><option value="">All statuses</option><option value="active">Ongoing</option><option value="completed">Completed</option><option value="upcoming">Upcoming</option></select></label></div>
  {!filtered.length?<p className="empty" role="status">No projects match these filters.</p>:<div className="cards">{filtered.map(item=><article className="card" key={item.id}>{item.image&&<Photo src={item.image} alt={item.media_alt}/>}<div className="card-copy"><p className="eyebrow">{item.status==="active"?"Ongoing":item.status}{item.category&&categories[item.category]?" · "+categories[item.category]:""}</p><h3>{item.title}</h3><p>{item.summary}</p><Link href={"/projects/"+item.slug}>Learn More<span className="sr-only"> about {item.title}</span></Link></div></article>)}</div>}
 </>;
}