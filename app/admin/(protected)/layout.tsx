import Link from "next/link";
import {redirect} from "next/navigation";
import {adminCheck} from "@/lib/supabase";
import {catalog,inbox} from "@/lib/admin-config";
import {logout} from "../actions";
import {Button} from "@/components/ui/button";
export default async function ProtectedLayout({children}:{children:React.ReactNode}){
 const {allowed}=await adminCheck();
 if(!allowed)redirect("/admin/login");
 return <div className="wrap admin-layout"><aside><Link className="admin-brand" href="/admin">MRG Trust Admin</Link><nav aria-label="Admin navigation"><Link href="/admin">Dashboard</Link>{Object.entries(catalog).map(([key,item])=><Link key={key} href={"/admin/"+key}>{item.label}</Link>)}{Object.entries(inbox).map(([key,label])=><Link key={key} href={"/admin/"+key}>{label}</Link>)}</nav><Link href="/">View Website</Link><form action={logout}><Button variant="outline">Sign Out</Button></form></aside><div className="admin-content">{children}</div></div>;
}