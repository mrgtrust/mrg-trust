import type {Metadata} from "next";
import {siteUrl} from "@/lib/site";
import "./globals.css";

export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:"MRG Trust | Compassion in Action",template:"%s | MRG Trust"},description:"MRG Trust focuses on education, skills, livelihoods and community development."};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en-IN"><body>{children}</body></html>;
}