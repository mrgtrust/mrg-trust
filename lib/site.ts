export const name = "MRG Trust";
export const tagline = "Compassion in Action";
export const trustFounded = 2020;
export const trustOrigin = "Shri Ganganagar, Rajasthan";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? "https://"+vercelHost : "http://localhost:3000");
export const intro = "Based in Rajasthan, MRG Trust works to expand access to education, practical skills and livelihood opportunities.";
export const focus = [
  ["women-empowerment","Women Empowerment","Supporting access to skills training, income opportunities and community participation for women.","women"],
  ["skill-development","Skill Development","Building practical skills that can help people access work and earn a living.","skills"],
  ["entrepreneurship","Entrepreneurship Development","Building practical knowledge for starting and running a small business.","enterprise"],
  ["education","Education & School Development","Supporting access to education and better learning environments.","education"],
  ["livelihood","Livelihood Support","Helping people build a steadier income through local opportunities.","livelihood"],
  ["community-development","Community Development","Supporting local participation in decisions that affect community life.","community"],
] as const;
type PageInfo = { title: string; summary: string; image?: string };
export const pages: Record<string, PageInfo> = {
  "/": { title:"Creating Opportunities. Empowering Lives.", summary:intro },
  "/about": {title:"MRS Trust",summary:"Founded in "+trustFounded+" in "+trustOrigin+", MRG Trust works towards stronger communities through education, healthcare and social welfare.",image:"about-community"},
  "/our-work": {title:"Our Work",summary:"Learn about the trust’s priorities in education, practical training, livelihoods and community participation."},
  "/projects": {title:"Our Projects",summary:"Browse government skills and enterprise schemes and check for approved MRG Trust projects."},
  "/projects/upcoming": {title:"Upcoming Projects",summary:"Check for planned MRG Trust projects as details are approved for publication."},
  "/contact": {title:"Contact Us",summary:"Contact us by phone, email or WhatsApp for information about our work, project updates or partnerships."},
  "/donate": {title:"Support Our Initiatives",summary:"Contact MRG Trust for current giving options and verified payment instructions."},
  "/privacy": {title:"Privacy Policy",summary:"When you contact us, we use the details you share, such as your name, contact information and message, to respond. If you contact us on WhatsApp, that service has its own privacy policy. Contact MRG Trust with questions about your information."},
  "/terms": {title:"Terms & Conditions",summary:"The website provides information about MRG Trust. Please contact us to confirm programme participation, partnership or giving arrangements."},
  ...Object.fromEntries(focus.map(([slug,title,summary,image])=>["/our-work/"+slug,{title,summary,image}]))
};
export const nav = [
  {href:"/",title:"Home",links:[]},
  ...[["/about","About Us"],["/our-work","Our Work"],["/projects","Projects"]].map(([href,title])=>({href,title,links:Object.keys(pages).filter(path=>path.startsWith(href+"/") || (["/about","/projects"].includes(href) && path===href)).map(path=>({href:path,title:path==="/projects"?"All Projects":pages[path].title}))})),
  {href:"/contact",title:"Contact Us",links:[]}
];
export const publicImage = (file: string) => (process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "")+"/images/"+file;
export const media = (key: string) => publicImage(key+".webp");
export const pageUrl = (path: string) => new URL(path.replace(/^\//,""),siteUrl.replace(/\/$/,"")+"/").href;
export const defaultBody:Record<string,string>={
 "/about":"Rai Singh Verma heads MRG Trust. The trust has its registered office in Shri Ganganagar and its corporate office in Jaipur.\n\nOur priorities are access to education and practical skills, community health and social welfare. Practical training can help people prepare for employment or start a small business.\n\nCompassion, dignity, transparency and community participation guide this work. We aim to listen to local priorities, involve residents in decisions and share project information once it is approved.",
 "/our-work/women-empowerment":"Access to training can give women more options for earning an income. This focus area also considers barriers to participation, such as training schedules, travel and access to local opportunities.",
 "/our-work/skill-development":"Practical training helps learners apply what they learn to real tasks. The focus is on skills employers need and skills people can use to work independently.",
 "/our-work/entrepreneurship":"Testing demand, setting prices and tracking costs are useful skills for people turning an idea or a trade into a source of income.",
 "/our-work/education":"This focus area looks at barriers to learning, from access to school to the availability of suitable spaces and learning materials.",
 "/our-work/livelihood":"Local demand and access to markets influence how people earn a living. This focus area looks at options for steady income through employment, self-employment and small enterprise.",
 "/our-work/community-development":"Community development starts with listening to residents. Residents and local organisations can then decide together which shared needs to address first.",
};