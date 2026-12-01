import Image from "next/image";
export function Photo({src,alt="",illustration=false,priority=false}:{src:string;alt?:string;illustration?:boolean;priority?:boolean}){
 return <figure className="photo"><Image src={src} unoptimized={src.startsWith("/api/")} alt={alt} fill preload={priority} sizes="(max-width: 620px) 100vw, (max-width: 950px) 50vw, 40vw"/>{illustration&&<figcaption>Illustrative imagery</figcaption>}</figure>;
}