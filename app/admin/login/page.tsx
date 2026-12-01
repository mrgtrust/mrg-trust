import Link from "next/link";
import {redirect} from "next/navigation";
import {adminCheck} from "@/lib/supabase";
import {ActionForm} from "@/components/admin-form";
import {login} from "../actions";
export default async function Login(){
 const {db,allowed}=await adminCheck();
 if(allowed)redirect("/admin");
 return <div className="login card card-copy"><Link href="/">MRG Trust</Link><h1>Administrator sign-in</h1>{db?<ActionForm action={login} submit="Sign In"><label>Email<input name="email" type="email" autoComplete="username" required/></label><label>Password<input name="password" type="password" autoComplete="current-password" required/></label></ActionForm>:<p>Connect Supabase using the setup guide to enable administrator sign-in.</p>}</div>;
}