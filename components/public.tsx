import Link from "next/link";
import {Mail, Phone, MapPin, MessageCircle} from "lucide-react";
import {asset,getContact,pageOverride,publicRows} from "@/lib/content";
import {publicDb} from "@/lib/supabase";
import {focus,media,pages,tagline} from "@/lib/site";
import {whatsappLink} from "@/lib/whatsapp";
import {Brand} from "./header";
import {Button} from "./ui/button";
import {Photo} from "./photo";
import {ProjectList} from "./interactive";
import {Enquiry} from "./enquiry";

export function Section({title,kicker,href,link,children,tone=""}:{title:string;kicker?:string;href?:string;link?:string;children:React.ReactNode;tone?:string}){
 return <section className={"section "+tone}><div className="wrap"><div className="section-heading"><div>{kicker&&<p className="eyebrow">{kicker}</p>}<h2>{title}</h2></div>{href&&<Button variant="outline" asChild><Link href={href}>{link}</Link></Button>}</div>{children}</div></section>;
}
export async function FocusCards({showImages=true}:{showImages?:boolean}={}){
 const updates=await Promise.all(focus.map(([slug])=>pageOverride("/our-work/"+slug)));
 return <div className="cards">{focus.map(([slug,title,summary,image],index)=>{
 const update=updates[index];
 const custom=asset(update?.media_path);
 return <article className="card" key={slug}>{showImages&&<Photo src={custom ?? media(image)} alt={update?.media_alt} illustration={!custom}/>}<div className="card-copy"><h3>{update?.title ?? title}</h3><p>{update?.summary ?? summary}</p><Link href={"/our-work/"+slug}>Learn More<span className="sr-only"> about {title}</span></Link></div></article>;
 })}</div>;
}
export async function Projects({mode="all"}:{mode?:"all"|"upcoming"}){
 const [projects,categories]=await Promise.all([publicRows("projects"),publicRows("project_categories")]);
 const records=projects.filter(row=>mode==="all" || row.status==="upcoming");

 return <ProjectList emptyMessage={mode==="upcoming"?"There are no upcoming MRG Trust projects listed yet.":"MRG Trust has not published any project updates yet."} records={records.map(row=>({...row,image:asset(row.media_path)}))} categories={Object.fromEntries(categories.map(row=>[row.id,row.title]))}/>;
}
export async function Contact({map=false}:{map?:boolean}){
 const {email,phone,address}=await getContact();
 const whatsapp=whatsappLink(phone);
 return <div className={publicDb?"contact-layout":undefined}><div className="contact-details"><h2>Contact details</h2><p><a href={"mailto:"+email}><Mail size={20}/>{email}</a></p><p><a href={"tel:"+phone.replaceAll(" ","")}><Phone size={20}/>{phone}</a></p>{whatsapp&&<p><a href={whatsapp}><MessageCircle size={20}/>Chat on WhatsApp</a></p>}{address&&<p><MapPin size={20}/>{address}</p>}{map&&address&&<iframe title="MRG Trust location" loading="lazy" src={"https://maps.google.com/maps?output=embed&q="+encodeURIComponent(address)}/>}</div>{publicDb&&<Enquiry/>}</div>;
}
export async function Footer(){
 const {email,phone,address,social}=await getContact();
 const about=await pageOverride("/about");
 return <footer className="footer"><div className="wrap footer-grid"><div><Brand/><p>{about?.summary ?? "Community welfare, education and skills in Rajasthan."}</p></div>
  <div><h2>Quick Links</h2>{["/about","/projects","/contact"].map(path=><Link key={path} href={path}>{pages[path].title}</Link>)}</div>
  <div><h2>Our Work</h2>{focus.map(([slug,title])=><Link key={slug} href={"/our-work/"+slug}>{title}</Link>)}</div>
  <div><h2>Contact</h2><a href={"mailto:"+email}>{email}</a><a href={"tel:"+phone.replaceAll(" ","")}>{phone}</a>{address&&<p>{address}</p>}{social.map(url=><a href={url} key={url}>{new URL(url).hostname.replace(/^www\./,"")}</a>)}</div>
 </div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} MRG Trust. {tagline}.</span><div><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms & Conditions</Link></div></div></footer>;
}