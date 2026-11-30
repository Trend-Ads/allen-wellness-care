"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowDown,ArrowUpRight,Menu,X} from "lucide-react";
import {ContactDetails} from "./ContactDetails";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {Brand,links,Photo} from "./ui";

export function Motion(){useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const media=gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)",()=>{
    const ctx=gsap.context(()=>{
      const timeline=gsap.timeline({defaults:{ease:"power3.out"}});
      timeline.from(".hero-photo",{clipPath:"inset(0 0 8% 0)",scale:1.045,duration:1.3})
        .from(".hero .label",{opacity:0,y:8,duration:.45},.15)
        .from(".headline-line",{yPercent:105,duration:.8,stagger:.13},.22)
        .from(".hero-copy,.hero-actions>a,.scroll-note",{opacity:0,y:10,stagger:.1,duration:.65},.65);
      gsap.utils.toArray<HTMLElement>(".reveal").forEach(el=>gsap.from(el,{opacity:0,y:20,duration:.8,scrollTrigger:{trigger:el,start:"top 96%",once:true}}));
      gsap.utils.toArray<HTMLElement>(".photo-reveal").forEach(el=>gsap.from(el,{clipPath:"inset(5% 0 0 0)",duration:1,scrollTrigger:{trigger:el,start:"top 94%",once:true}}));
      if(matchMedia("(min-width:800px)").matches)gsap.fromTo(".break-photo",{yPercent:-3},{yPercent:3,ease:"none",scrollTrigger:{trigger:".image-break",scrub:true,start:"top bottom",end:"bottom top"}});
    });return ()=>ctx.revert();
  });return ()=>media.revert();
},[]);return null}

export function Navigation(){const [solid,setSolid]=useState(false);const menu=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const update=()=>setSolid(window.scrollY>40);update();window.addEventListener("scroll",update,{passive:true});return ()=>window.removeEventListener("scroll",update)},[]);
  function show(){menu.current?.showModal();if(!matchMedia("(prefers-reduced-motion: reduce)").matches)gsap.fromTo(".mobile-menu nav a",{opacity:0,y:12},{opacity:1,y:0,stagger:.045,duration:.3,overwrite:true})}
  return <><header className={solid?"site-header solid":"site-header"}><Brand/><nav aria-label="Main navigation">{links.map(([name,id])=><a key={id} href={"#"+id}>{name}</a>)}</nav><a className="nav-book" href="#booking">Book an Appointment <ArrowUpRight size={16}/></a><button className="menu-toggle" aria-label="Open navigation" onClick={show}><Menu/></button></header><dialog className="mobile-menu" ref={menu}><button autoFocus className="dismiss" aria-label="Close navigation" onClick={()=>menu.current?.close()}><X/></button><nav aria-label="Mobile navigation">{[...links,["Book an Appointment","booking"]].map(([name,id])=><a key={id} href={"#"+id} onClick={()=>menu.current?.close()}>{name}<ArrowUpRight/></a>)}</nav></dialog></>
}

const previews=[["Rest","A pause in soft linen and warm light.",1,"Softly folded linen towels"],["Ritual","The quiet rhythm of oil meeting stone.",2,"Oil being poured into a ceramic bowl"],["Stillness","Space to sit, breathe and linger.",5,"A woven chair beside a sunlit courtyard"]] as const;
export function Treatments(){const [index,setIndex]=useState(0);const active=previews[index];return <section id="treatments" className="treatments section"><div className="section-head reveal"><span className="label">Treatment discovery</span><h2>The ritual <i>edit.</i></h2><p>Explore the textures and scents behind our signature therapies.</p></div><div className="discovery"><div className="treatment-img" key={active[2]}><Photo id={active[2]} alt={active[3]} sizes="(max-width:700px) 90vw, 52vw"/></div><div className="treatment-list">{previews.map(([name,desc],i)=><button key={name} onClick={()=>setIndex(i)} onFocus={()=>setIndex(i)} onPointerEnter={e=>{if(e.pointerType==="mouse")setIndex(i)}} aria-pressed={index===i}><small>0{i+1}</small><span>{name}{index===i&&<em>{desc}</em>}</span>{index===i?<ArrowDown/>:<ArrowUpRight/>}</button>)}</div></div></section>}
export function Enquiry() {
  const ref = useRef<HTMLDialogElement>(null);
  return <>
    <button className="action light" onClick={() => ref.current?.showModal()}>Book Your Experience <ArrowUpRight size={17}/></button>
    <dialog ref={ref} className="enquiry" aria-labelledby="enquiry-title">
      <button className="dismiss" aria-label="Close enquiry" onClick={() => ref.current?.close()}><X/></button>
      <span className="label">Appointment enquiry</span><h2 id="enquiry-title">Plan your visit.</h2>
      <p>Call or email us to choose a therapy and confirm your appointment.</p>
      <ContactDetails/>
    </dialog>
  </>;
}
