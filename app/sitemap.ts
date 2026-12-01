import type {MetadataRoute} from "next";
import {publicRows} from "@/lib/content";
import {pages,pageUrl} from "@/lib/site";
export const dynamic="force-dynamic";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const entries=(await publicRows("projects")).map(row=>({url:pageUrl("/projects/"+row.slug),lastModified:row.updated_at}));
 return [...Object.keys(pages).map(path=>({url:pageUrl(path)})),...entries];
}