type SchemePhoto = { file: string; alt: string; author: string; source: string; license: "2.0" | "4.0" | "SA 4.0" };
type ReferenceProject = {
  title: string;
  category: string;
  summary: string;
  image: string;
  photo?: SchemePhoto;
  watchlist?: true;
};

const textiles:SchemePhoto = {
  file:"scheme-textiles.jpg", alt:"Garment production workers at sewing machines in Tiruppur",
  author:"Fabrics for Freedom", source:"https://commons.wikimedia.org/wiki/File:India_textile_fashion_industry_workers.jpg",license:"2.0",
};

export const referenceProjects:readonly ReferenceProject[]=[
  {title:"SAMARTH (Textile Ministry)",category:"Skill Development",summary:"Employment-oriented training and skills upgrades across parts of the textiles and apparel sector.",image:"skills",photo:textiles},
  {title:"PMKVY",category:"Skill Development",summary:"Short-term vocational training and certification, including recognition of prior learning.",image:"scheme-digital-training"},
  {title:"UPSDM",category:"Skill Development",summary:"The Uttar Pradesh Skill Development Mission works with public and private training providers to offer industry-relevant vocational training and placement support for young people in the state.",image:"scheme-upsdm"},
  {title:"ESDM (TSSC)",category:"Skill Development",summary:"The ESDM skills initiative builds workforce capabilities in electronics system design and manufacturing.",image:"skills",photo:{file:"scheme-electronics.jpg",alt:"Soldering iron used in electronics work",author:"Santhosh Notagar99",source:"https://commons.wikimedia.org/wiki/File:Soldering_Iron.jpg",license:"4.0"}},
  {title:"START-UP",category:"Entrepreneurship Development",summary:"Startup India’s learning programme introduces aspiring founders to entrepreneurship and business fundamentals.",image:"scheme-enterprise"},
  {title:"PM Vishwakarma",category:"Entrepreneurship Development",summary:"Training, toolkit assistance and market support for artisans and craftspeople in eligible traditional trades.",image:"enterprise",photo:{file:"scheme-pottery.jpg",alt:"A Jaipur potter shaping clay on a wheel",author:"Soap Boy 1",source:"https://commons.wikimedia.org/wiki/File:Old_potter,_Jaipur_1.jpg",license:"SA 4.0"}},
  {title:"PMKVY 4.0",category:"Skill Development",summary:"This edition includes training in emerging fields such as robotics, mechatronics and drones.",image:"scheme-robotics",watchlist:true},
  {title:"SAMARTH Textile 2.0",category:"Skill Development",summary:"The proposed next phase focuses on updating textile training in collaboration with industry and academic institutions.",image:"scheme-modern-textiles",watchlist:true},
];