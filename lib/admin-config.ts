export const catalog={
 pages:{label:"Website Pages", fields:["slug","title","summary","body","media","location","outcome","external_url","published"]},
 projects:{label:"Projects",fields:["slug","title","summary","body","category","status","media","published"]},
 project_categories:{label:"Project Categories",fields:["slug","title","published"]},
 team_members:{label:"Team & Leadership",fields:["slug","title","kind","summary","body","media","published"]},
 partners:{label:"Project Partners",fields:["slug","title","summary","external_url","media","approved","published"]},
 impact_statistics:{label:"Impact Statistics",fields:["slug","title","value","summary","verified","published"]},
 success_stories:{label:"Success Stories",fields:["slug","title","summary","location","body","outcome","media","approved","published"]},
 gallery:{label:"Gallery",fields:["slug","title","kind","category","summary","media","external_url","published"]},
 news:{label:"News & Updates",fields:["slug","title","summary","body","media","published"]},
} as const;
export const inbox={
 enquiries:"Contact Enquiries",
 volunteer_applications:"Volunteer Applications",
 csr_enquiries:"CSR & Partnership Enquiries",
} as const;
export type Catalog=keyof typeof catalog;
export type Inbox=keyof typeof inbox;
export const inboxStatuses=["new","in_progress","closed"] as const;
export const kinds={team_members:["leadership","team","members"],gallery:["image","video"]} as const;
export const projectStatuses=["active","completed","upcoming"] as const;
export const labels:Record<string,string>={
 slug:"URL slug",title:"Title or display name",summary:"Summary",body:"Content",category:"Category",status:"Status",kind:"Type",value:"Verified total",location:"Location",outcome:"Outcome",external_url:"HTTPS link",published:"Publish",verified:"I have verified this total",approved:"I have permission to publish this content",media_alt:"Image description or accessible media title",media:"Photo or video",
};
export const pageFields:Record<string,string>={slug:"Page key",location:"Verified address (site-contact only)",outcome:"Official social links, one per line (site-contact only)",external_url:"Verified donation URL (site-contact only)"};
export const extensions:Record<string,string>={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/avif":"avif","video/mp4":"mp4","video/webm":"webm"};
