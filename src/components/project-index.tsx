"use client";

import Image from "next/image";
import {useCallback,useEffect,useRef,useState} from "react";
import {AnimatePresence,motion,useReducedMotion} from "motion/react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {profile,projects} from "@/content/portfolio";
import {scrollPortfolioTo} from "@/lib/portfolio-scroll";

const pinMedia="(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
const indexAt=(progress:number)=>Math.min(projects.length-1,Math.max(0,Math.floor(progress*projects.length)));

export function ProjectIndex(){
 const section=useRef<HTMLElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const pin=useRef<ScrollTrigger|null>(null);
 const activeRef=useRef(0);
 const [active,setActive]=useState(0);
 const [expanded,setExpanded]=useState(false);
 const reduced=useReducedMotion();
 const project=projects[active];

 const activate=useCallback((index:number)=>{
  if(index===activeRef.current)return;
  activeRef.current=index;
  setActive(index);
  setExpanded(false);
 },[]);

 const select=useCallback((index:number,immediate=false)=>{
  const trigger=pin.current;
  if(trigger&&trigger.end>trigger.start){
   // A row click seeks the middle of the corresponding scroll chapter.
   // ScrollTrigger remains the only owner of the active project while pinned.
   const destination=trigger.start+(trigger.end-trigger.start)*(index+.5)/projects.length;
   scrollPortfolioTo(destination,immediate);
   if(immediate)activate(index);
  }else activate(index);
 },[activate]);

 useEffect(()=>{
  const root=section.current;
  const node=stage.current;
  if(!root||!node)return;
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add(pinMedia,()=>{
   root.dataset.workPinned="true";
   const update=(st:ScrollTrigger)=>{
    root.dataset.workStart=String(st.start);
    root.dataset.workEnd=String(st.end);
    activate(indexAt(st.progress));
   };
   const trigger=ScrollTrigger.create({
    id:"portfolio-selected-work",
    trigger:node,
    pin:node,
    pinSpacing:true,
    start:()=> "top "+Math.round(window.innerHeight*.065)+"px",
    end:()=> "+="+Math.round(Math.max(250,window.innerHeight*.55)*projects.length),
    anticipatePin:1,
    invalidateOnRefresh:true,
    refreshPriority:1,
    onUpdate:st=>activate(indexAt(st.progress)),
    onRefresh:update,
   });
   pin.current=trigger;
   ScrollTrigger.sort();
   const raf=requestAnimationFrame(()=>ScrollTrigger.refresh());
   return()=>{
    cancelAnimationFrame(raf);
    pin.current=null;
    trigger.kill(true);
    delete root.dataset.workPinned;
    delete root.dataset.workStart;
    delete root.dataset.workEnd;
   };
  });
  const fromHash=(hash:string)=>projects.findIndex(p=>hash==="#project-"+p.repo.toLowerCase());
  const syncHash=()=>{
   const index=fromHash(window.location.hash);
   if(index>=0)select(index,true);
  };
  const onClick=(event:MouseEvent)=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   if(!(event.target instanceof Element))return;
   const link=event.target.closest<HTMLAnchorElement>('a[href^="#project-"]');
   if(!link)return;
   const index=fromHash(link.hash);
   if(index<0)return;
   if(pin.current){
    event.preventDefault();
    event.stopPropagation();
    if(window.location.hash!==link.hash)window.history.pushState(window.history.state,"",link.hash);
    select(index);
   }else activate(index);
  };
  const initial=requestAnimationFrame(syncHash);
  document.addEventListener("click",onClick,true);
  window.addEventListener("hashchange",syncHash);
  return()=>{
   cancelAnimationFrame(initial);
   document.removeEventListener("click",onClick,true);
   window.removeEventListener("hashchange",syncHash);
   mm.revert();
  };
 },[activate,select]);

 return <section ref={section} id="projects" className="work-section" aria-labelledby="work-title" data-active-project={active+1}>
  <div ref={stage} className="editorial work-stage">
   <div className="work-left">
    <div><span className="marks" aria-hidden="true"><i/><i/></span><h2 className="section-heading" id="work-title">Selected work</h2><p className="micro work-scroll-hint"><span>0{active+1} / 0{projects.length}</span><span>Scroll to explore ↓</span></p></div>
    <figure className="work-preview" id="work-preview">
     <div className="work-preview-frame">
      {projects.map((p,i)=><motion.div key={p.repo} className="work-preview-image" aria-hidden={active!==i} initial={false} animate={{opacity:active===i?1:0}} transition={{duration:reduced?0:.35,ease:[.22,1,.36,1]}} style={{zIndex:active===i?2:1,pointerEvents:active===i?"auto":"none"}}>
       <Image src={p.image} alt={p.name+" application screenshot"} fill unoptimized sizes="(max-width: 760px) 92vw, 46vw"/>
      </motion.div>)}
     </div>
     <figcaption className="work-caption"><span className="micro">0{active+1} / {project.name} — {project.category}</span><a href={project.image} className="micro" target="_blank" rel="noreferrer">[ Full image ↗ ]</a></figcaption>
    </figure>
   </div>
   <div className="work-right">
    <div className="work-table" aria-label="Selected projects">{projects.map((p,i)=>
     <div className={"project-row"+(active===i?" is-active":"")} key={p.repo} id={"project-"+p.repo.toLowerCase()}>
      <button type="button" onClick={()=>select(i)} aria-pressed={active===i} aria-controls="work-preview work-summary">
       <span className="project-no">{active===i?"▪▪":String(i+1).padStart(2,"0")}</span><span>{p.name}</span><span className="project-category">{p.category}</span>
      </button><a href={profile.github+"/"+p.repo} aria-label={p.name+" source code on GitHub"} target="_blank" rel="noreferrer">↗</a>
     </div>)}</div>
    <div id="work-summary" className="work-summary">
     <p className="micro work-stack">{project.stack}</p><p className="work-intro">{project.summary}</p>
     <div className="work-problem-solution">
      <div><h3 className="micro">Problem</h3><p>{project.problem}</p></div>
      <div><h3 className="micro">Solution</h3><p>{project.solution}</p></div>
     </div>
     <div className="project-actions"><button type="button" className="bracket-link" aria-expanded={expanded} aria-controls={expanded?"case-detail":undefined} onClick={()=>setExpanded(v=>!v)}>[ {expanded?"Close":"Case study"} {expanded?"−":"+"} ]</button><a className="bracket-link" target="_blank" rel="noreferrer" href={profile.github+"/"+project.repo}>[ Source code ↗ ]</a></div>
     <div className="case-slot">
      <AnimatePresence initial={false}>{expanded&&<motion.div id="case-detail" className="case-detail" initial={reduced?false:{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.2}}><div><h3>Implementation</h3><p>{project.details}</p></div></motion.div>}</AnimatePresence>
     </div>
    </div>
   </div>
  </div>
 </section>;
}
