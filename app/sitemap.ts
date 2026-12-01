import type {MetadataRoute} from "next";
import {publicRows} from "@/lib/content";
import {pages,siteUrl} from "@/lib/site";
export const dynamic="force-dynamic";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const entries=(await publicRows("projects")).map(row=>({url:new URL("/projects/"+row.slug,siteUrl).href,lastModified:row.updated_at}));
 return [...Object.keys(pages).map(path=>({url:new URL(path,siteUrl).href})),...entries];
}