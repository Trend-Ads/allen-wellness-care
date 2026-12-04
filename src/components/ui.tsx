import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const links = [["Home","home"],["About","about"],["Services","services"],["Highlights","highlights"],["Testimonials","testimonials"],["FAQ","faq"],["Blogs","blogs"],["Contact","booking"]];
export function Brand(){return <Link className="brand" href="/#home" aria-label="Allen Wellness Care home"><Image src="/allen-buddha.webp" width={46} height={46} alt=""/><span>ALLEN<small>WELLNESS CARE</small></span></Link>}
export function LinkButton({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}){return <a className={light?"action light":"action"} href={href}>{children}<ArrowUpRight size={17}/></a>}
export function Photo({id,alt,sizes}:{id:string|number;alt:string;sizes:string}){return <Image src={"/retreat/"+id+".webp"} alt={alt} fill sizes={sizes} className="object-cover"/>}

