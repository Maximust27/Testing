"use client";
import Image from "next/image";
import {useEffect,useState} from "react";
import {AnimatePresence, motion, useReducedMotion} from "motion/react";
import {profile,projects} from "@/content/portfolio";

export function ProjectIndex(){
 const [active,setActive]=useState(0);
 const [expanded,setExpanded]=useState(false);
 const reduced=useReducedMotion();
 const project=projects[active];
 useEffect(()=>{
  const sync=(hash:string)=>{const i=projects.findIndex(p=>hash==="#project-"+p.repo.toLowerCase());if(i>=0){setActive(i);setExpanded(false);}};
  const onHash=()=>sync(window.location.hash);
  const onClick=(event:MouseEvent)=>{const target=event.target;if(!(target instanceof Element))return;const link=target.closest<HTMLAnchorElement>('a[href^="#project-"]');if(link)sync(link.hash);};
  const raf=requestAnimationFrame(onHash);window.addEventListener("hashchange",onHash);document.addEventListener("click",onClick);
  return()=>{cancelAnimationFrame(raf);window.removeEventListener("hashchange",onHash);document.removeEventListener("click",onClick);};
 },[]);
 const select=(index:number)=>{if(index!==active){setActive(index);setExpanded(false);}};
 return <section id="projects" className="editorial work-section" aria-labelledby="work-title">
  <div className="work-left"><div data-reveal><span className="marks" aria-hidden="true"><i/><i/></span><h2 className="section-heading" id="work-title">Selected work</h2></div>
   <figure className="work-preview" id="work-preview">
    <div className="work-preview-frame"><AnimatePresence initial={false}>
     <motion.div key={project.repo} className="work-preview-image" initial={reduced?false:{opacity:0,clipPath:"inset(0 100% 0 0)"}} animate={{opacity:1,clipPath:"inset(0 0% 0 0)"}} exit={reduced?{opacity:0}:{opacity:0,clipPath:"inset(0 0 0 100%)"}} transition={{duration:reduced?0:.52,ease:[.22,1,.36,1]}}>
      <Image src={project.image} alt={project.name+" application screenshot"} fill sizes="(max-width: 760px) 92vw, 36vw"/>
     </motion.div>
    </AnimatePresence></div>
    <figcaption className="micro">0{active+1} / {project.name} — {project.category}</figcaption>
   </figure>
  </div>
  <div className="work-right" data-reveal>
   <div className="work-table" aria-label="Selected projects">{projects.map((p,i)=>
    <div className={"project-row"+(active===i?" is-active":"")} key={p.repo} id={"project-"+p.repo.toLowerCase()} onPointerEnter={e=>{if(e.pointerType==="mouse"&&!expanded)select(i);}}>
     <button type="button" onClick={()=>select(i)} onFocus={()=>{if(!expanded)select(i);}} aria-pressed={active===i} aria-controls="work-preview work-summary">
      <span className="project-no">{active===i?"▪▪":String(i+1).padStart(2,"0")}</span><span>{p.name}</span><span className="project-category">{p.category}</span>
     </button><a href={profile.github+"/"+p.repo} aria-label={p.name+" source code on GitHub"} target="_blank" rel="noreferrer">↗</a>
    </div>)}</div>
   <div id="work-summary" className="work-summary">
    <p className="micro work-stack">{project.stack}</p><p className="work-intro">{project.summary}</p>
    <div className="project-actions"><button type="button" className="bracket-link" aria-expanded={expanded} aria-controls={expanded?"case-detail":undefined} onClick={()=>setExpanded(v=>!v)}>[ {expanded?"Close":"Case study"} {expanded?"−":"+"} ]</button><a className="bracket-link" target="_blank" rel="noreferrer" href={profile.github+"/"+project.repo}>[ Source code ↗ ]</a></div>
    <AnimatePresence initial={false}>{expanded&&<motion.div id="case-detail" className="case-detail" initial={reduced?false:{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.32}}><div><h3>Implementation</h3><p>{project.details}</p><h3>Technology</h3><p>{project.stack}</p><p className="micro muted">Source code available for review.</p></div></motion.div>}</AnimatePresence>
   </div>
  </div>
 </section>;
}
