import Image from "next/image";
import Link from "next/link";
import type {Metadata} from "next";
import {Button} from "@/components/ui/button";
import {Contact,FocusCards,Section} from "@/components/public";


import {asset,pageOverride} from "@/lib/content";
import {media,pages,trustFounded} from "@/lib/site";

export async function generateMetadata():Promise<Metadata>{
 const home=await pageOverride("/");
 return {description:home?.summary ?? pages["/"].summary,alternates:{canonical:"/"},openGraph:{title:"MRG Trust | Compassion in Action",description:home?.summary ?? pages["/"].summary,url:"/",images:[asset(home?.media_path) ?? media("hero")]}};
}
export default async function Home(){
 const [home,about]=await Promise.all([pageOverride("/"),pageOverride("/about")]);
 const hero=asset(home?.media_path);
 return <>
  <section className="hero">
   <Image src={hero ?? media("hero")} unoptimized={!!hero?.startsWith("/api/")} alt={home?.media_alt ?? ""} fill preload sizes="100vw"/>
   <div className="hero-shade"/>
   <div className="wrap hero-content">
    <p className="eyebrow">MRG Trust · Compassion in Action · Since {trustFounded}</p>
    <h1>{home?.title ?? <>Creating Opportunities.<br/><em>Empowering Lives.</em></>}</h1>
    <p>{home?.summary ?? pages["/"].summary}</p>{home?.body&&<p className="body-text">{home.body}</p>}
    <div className="actions"><Button variant="gold" asChild><Link href="/our-work">Explore Our Work</Link></Button><Button variant="outline" asChild><Link href="/contact">Contact Us</Link></Button></div>
   </div>
   {!hero&&<span className="hero-caption">Illustrative imagery</span>}
  </section>
  <section className="section"><div className="wrap">
   <div className="home-about"><p className="eyebrow">About Us</p><h2>MRS Trust</h2><p>{about?.summary ?? pages["/about"].summary}</p><Button asChild><Link href="/about">Read More</Link></Button></div>
  </div></section>
  <Section title="Our Focus Areas" kicker="Our Work" tone="soft" href="/our-work" link="Explore All Areas"><FocusCards/></Section>
  <Section title="Our Projects" href="/projects" link="View All Projects"><p>Browse skills and livelihood schemes and check for approved MRG Trust project updates.</p></Section>

  <Section title="Contact Us" tone="soft"><Contact map/></Section>
 </>;
}