type SchemePhoto = { file: string; alt: string; author: string; source: string; license: "2.0" | "4.0" | "SA 4.0" };
type ReferenceProject = {
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt?: string;
  photo?: SchemePhoto;
  watchlist?: true;
};

export const referenceProjects:readonly ReferenceProject[]=[
  {title:"RSLDC SAMARTH",category:"Skill Development",summary:"A Rajasthan programme that helps people from underserved communities build practical skills for employment or self-employment.",image:"scheme-rsldc-samarth",imageAlt:"Adult learners practising garment alterations with an instructor in a Rajasthan training centre"},
  {title:"RAJKViK",category:"Skill Development",summary:"Rajasthan’s Rojgar Aadharit Jan Kaushal Vikas Karyakram (RAJKViK) helps unemployed young people prepare for jobs by offering training that matches employer needs.",image:"scheme-rajkvik",imageAlt:"A trainee learning bench assembly and quality inspection from a workshop mentor"},
  {title:"MMKVY",category:"Skill Development",summary:"Mukhya Mantri Kaushal Vikas Yojana brings together Rajasthan’s RAJKViK, SAKSHM and SAMARTH programmes, covering training for employment, self-employment and underserved communities.",image:"scheme-mmkvy",imageAlt:"Vocational trainees practising on electrical training boards"},
  {title:"NABARD",category:"Livelihood Support",summary:"The National Bank for Agriculture and Rural Development supports vocational training for rural youth and helps self-help groups build livelihood and enterprise skills.",image:"scheme-nabard",imageAlt:"Women in a rural self-help group weighing and packaging millet"},
  {title:"PMKVY",category:"Skill Development",summary:"Short-term vocational training and certification, including recognition of prior learning.",image:"scheme-digital-training"},
  {title:"UPSDM",category:"Skill Development",summary:"The Uttar Pradesh Skill Development Mission works with public and private training providers to offer industry-relevant vocational training and placement support for young people in the state.",image:"scheme-upsdm"},
  {title:"ESDM (TSSC)",category:"Skill Development",summary:"The ESDM skills initiative builds workforce capabilities in electronics system design and manufacturing.",image:"skills",photo:{file:"scheme-electronics.jpg",alt:"Soldering iron used in electronics work",author:"Santhosh Notagar99",source:"https://commons.wikimedia.org/wiki/File:Soldering_Iron.jpg",license:"4.0"}},
  {title:"START-UP",category:"Entrepreneurship Development",summary:"Startup India’s learning programme introduces aspiring founders to entrepreneurship and business fundamentals.",image:"scheme-enterprise"},
  {title:"PM Vishwakarma",category:"Entrepreneurship Development",summary:"Training, toolkit assistance and market support for artisans and craftspeople in eligible traditional trades.",image:"enterprise",photo:{file:"scheme-pottery.jpg",alt:"A Jaipur potter shaping clay on a wheel",author:"Soap Boy 1",source:"https://commons.wikimedia.org/wiki/File:Old_potter,_Jaipur_1.jpg",license:"SA 4.0"}},
  {title:"PMKVY 4.0",category:"Skill Development",summary:"This edition includes training in emerging fields such as robotics, mechatronics and drones.",image:"scheme-robotics",watchlist:true},
];