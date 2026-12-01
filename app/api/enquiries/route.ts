import {NextResponse} from "next/server";
import {enquirySchema,enquiryTables,type EnquiryKind} from "@/lib/forms";
import {publicDb} from "@/lib/supabase";
export async function POST(request:Request){
 const origin=request.headers.get("origin");
 const host=request.headers.get("x-forwarded-host") ?? request.headers.get("host");
 if(!origin || !URL.canParse(origin) || ![new URL(request.url).origin,process.env.NEXT_PUBLIC_SITE_URL].includes(origin) && new URL(origin).host!==host)
  return NextResponse.json({message:"This request could not be verified."},{status:403});
 try {
  const raw=await request.text();
  if(raw.length>9000) return NextResponse.json({message:"Your message is too long."},{status:413});
  const input=JSON.parse(raw);
  if(!input || typeof input!=="object" || !Object.hasOwn(enquiryTables,input.kind))return NextResponse.json({message:"Unknown form."},{status:400});
  const parsed=enquirySchema.safeParse(input);
  if(!parsed.success)return NextResponse.json({message:"Check the submitted details."},{status:400});
  const {website,consent,...data}=parsed.data;
  if(website)return NextResponse.json({message:"Your message was received."});
  if(!publicDb)return NextResponse.json({message:"Online submissions are unavailable. Please email or call MRG Trust."},{status:503});
  const {error}=await publicDb.from(enquiryTables[input.kind as EnquiryKind]).insert({...data,consent});
  if(error) {
   if(error.code==="P0001") return NextResponse.json({message:"A recent submission already exists. Please try again later."},{status:429});
   console.error("Enquiry insert failed",error.code);
   return NextResponse.json({message:"We could not save your message. Try again or contact us directly."},{status:500});
  }
  return NextResponse.json({message:"Thank you. Your message was received."});
 } catch {
  return NextResponse.json({message:"We could not read your submission."},{status:400});
 }
}