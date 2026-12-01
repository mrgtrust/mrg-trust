import {MessageCircle} from "lucide-react";
import {whatsappLink} from "@/lib/whatsapp";
import {Header} from "@/components/header";
import {Footer} from "@/components/public";
import {getContact} from "@/lib/content";
export default async function PublicLayout({children}:{children:React.ReactNode}){
 const {email,phone}=await getContact();
 const whatsapp=whatsappLink(phone);
 return <><a className="skip" href="#main">Skip to content</a><Header email={email} phone={phone}/><main id="main">{children}</main><Footer/>{whatsapp&&<a className="whatsapp-float" href={whatsapp} aria-label="Chat with MRG Trust on WhatsApp"><MessageCircle size={22} aria-hidden="true"/><span>WhatsApp</span></a>}</>;
}