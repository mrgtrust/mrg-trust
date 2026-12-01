import {referenceProjects} from "@/lib/project-references";
import {media,publicImage} from "@/lib/site";
import {Photo} from "./photo";

const photoCredits=referenceProjects.flatMap(project=>project.photo?[project.photo]:[]);
export function ProjectReferences(){
 const watchlistStart=referenceProjects.find(project=>project.watchlist);
 return <section className="project-references" aria-labelledby="project-references-heading">
  <div className="project-reference-intro">
   <h2 id="project-references-heading">Skills and Livelihood Schemes</h2>
   <p>These are scheme summaries. Scroll down for MRG Trust project announcements.</p>
  </div>
  <p><a href="#upcoming-programmes">Jump to the programme watchlist</a></p>
  <div className="cards">{referenceProjects.map(project=><article key={project.title} id={project===watchlistStart?"upcoming-programmes":undefined} className="card">
   <Photo src={project.photo?publicImage(project.photo.file):media(project.image)} alt={project.photo?.alt ?? project.imageAlt} illustration/>
   <div className="card-copy">
    {project.watchlist&&<p className="eyebrow">On the watchlist</p>}
    <h3>{project.title}</h3>
    <p className="project-reference-category">{project.category}</p>
    <p>{project.summary}</p>
   </div>
  </article>)}</div>
  <details className="scheme-credits">
   <summary>Image credits</summary>
   <ul>{photoCredits.map(photo=><li key={photo.file}>
    <a href={photo.source}>{photo.author} · {photo.alt}</a>{" · "}
    <a href={"https://creativecommons.org/licenses/"+(photo.license==="SA 4.0"?"by-sa/4.0":"by/"+photo.license)+"/"}>CC BY {photo.license}</a>
    {" · Display cropped to fit"}
   </li>)}</ul>
  </details>
 </section>;
}