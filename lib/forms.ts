import {z} from "zod";
export const enquiryTables={contact:"enquiries",volunteer:"volunteer_applications",csr:"csr_enquiries"} as const;
export type EnquiryKind=keyof typeof enquiryTables;
export const enquirySchema=z.object({
 name:z.string().trim().min(2,"Enter your name.").max(120),
 email:z.email("Enter a valid email address.").max(254),
 phone:z.string().trim().max(40).regex(/^[+0-9 ().-]*$/,"Enter a valid phone number."),
 organization:z.string().trim().max(200),
 message:z.string().trim().min(10,"Enter at least 10 characters.").max(4000),
 website:z.string().max(200),
 consent:z.literal(true,{error:"Please agree to the privacy terms."}),
});