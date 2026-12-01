"use client";
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {ChevronDown, Mail, Menu, Phone, X} from "lucide-react";
import {nav,publicImage,tagline} from "@/lib/site";


export function Brand(){
 return <Link href="/" className="brand" aria-label="MRG Trust home"><Image src={publicImage("mrg-logo.png")} width={2172} height={724} sizes="(max-width: 450px) 138px, 165px" alt="MRG — A Name of Trust"/></Link>;
}
export function Header({email,phone}:{email:string;phone:string}){
 const path=usePathname();
 const [mobile,setMobile]=useState(false);
 const [open,setOpen]=useState("");
 const close=()=>{setMobile(false);setOpen("");};
 return <header className="header" onKeyDown={event=>{
   if(event.key==="Escape"){
     if(open){document.getElementById("toggle-"+open)?.focus();setOpen("");}
     else if(mobile){document.getElementById("mobile-toggle")?.focus();setMobile(false);}
   }
 }}>
  <div className="contact-bar"><div className="wrap"><span>{tagline}</span><div><a href={"mailto:"+email}><Mail size={14}/>{email}</a><a href={"tel:"+phone.replaceAll(" ","")}><Phone size={14}/>{phone}</a></div></div></div>
  <div className="wrap nav-row"><Brand/>
   <button id="mobile-toggle" className="mobile-toggle" aria-controls="site-navigation" aria-label={mobile?"Close navigation":"Open navigation"} aria-expanded={mobile} onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button>
   <nav id="site-navigation" className={mobile?"nav expanded":"nav"} aria-label="Main navigation">
    {nav.map(({title,href,links},index)=>{
      const active=path===href || (href!=="/" && path.startsWith(href+"/"));
      const id=String(index);
      return <div key={href} className="nav-item" onMouseEnter={()=>{if(!mobile && links.length)setOpen(id)}} onMouseLeave={()=>{if(!mobile)setOpen(current=>current===id?"":current)}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(current=>current===id?"":current)}}>
        <div className="nav-label"><Link onClick={close} className={active?"active":undefined} href={href} aria-current={path===href?"page":undefined}>{title}</Link>{links.length>0&&<button id={"toggle-"+id} aria-label={title+" submenu"} aria-expanded={open===id} aria-controls={"submenu-"+id} onClick={()=>setOpen(open===id?"":id)}><ChevronDown size={15}/></button>}</div>
        {links.length>0&&<div id={"submenu-"+id} className="dropdown" hidden={open!==id}>{links.map(link=><Link key={link.href} onClick={close} href={link.href} aria-current={path===link.href?"page":undefined}>{link.title}</Link>)}</div>}
      </div>;
    })}

   </nav>
  </div>
 </header>;
}