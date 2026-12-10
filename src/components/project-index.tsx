"use client";

import Image from "next/image";
import {useCallback,useEffect,useRef,useState} from "react";
import {AnimatePresence,motion,useReducedMotion} from "motion/react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {profile,projects} from "@/content/portfolio";
import {scrollPortfolioTo} from "@/lib/portfolio-scroll";

const pinMedia="(min-width: 1000px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";
const indexAt=(progress:number)=>Math.min(projects.length-1,Math.max(0,Math.floor(progress*projects.length)));

export function ProjectIndex(){
 const section=useRef<HTMLElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const pin=useRef<ScrollTrigger|null>(null);
 const activeRef=useRef(0);
 const [active,setActive]=useState(0);
 const [direction,setDirection]=useState(1);
 const [expanded,setExpanded]=useState(false);
 const reduced=useReducedMotion();
 const project=projects[active];

 const activate=useCallback((index:number)=>{
  if(index===activeRef.current)return;
  setDirection(index>activeRef.current?1:-1);
  activeRef.current=index;
  setActive(index);
  setExpanded(false);
 },[]);

 const select=useCallback((index:number)=>{
  const trigger=pin.current;
  if(trigger&&trigger.end>trigger.start){
   // A row click seeks the middle of the corresponding scroll chapter.
   // ScrollTrigger remains the only owner of the active project while pinned.
   const destination=trigger.start+(trigger.end-trigger.start)*(index+.5)/projects.length;
   // Seek atomically inside a pinned stage. Do not leave a Lenis tween
   // competing with the next wheel/native scroll. The image and copy animate instead.
   scrollPortfolioTo(destination,true);
   ScrollTrigger.update();
   activate(index);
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
   const sync=(st:ScrollTrigger)=>{
    if(st.end<=st.start)return;
    activate(indexAt((window.scrollY-st.start)/(st.end-st.start)));
   };
   const update=(st:ScrollTrigger)=>{
    root.dataset.workStart=String(st.start);
    root.dataset.workEnd=String(st.end);
    sync(st);
   };
   const trigger=ScrollTrigger.create({
    id:"portfolio-selected-work",
    trigger:node,
    pin:node,
    pinSpacing:true,
    start:"top 76px",
    end:()=> "+="+Math.round(Math.max(200,window.innerHeight*.38)*projects.length),
    anticipatePin:1,
    invalidateOnRefresh:true,
    refreshPriority:1,
    onUpdate:sync,
    onEnter:sync,
    onEnterBack:sync,
    onLeave:()=>activate(projects.length-1),
    onLeaveBack:()=>activate(0),
    onRefresh:update,
   });
   pin.current=trigger;
   // Native jumps, scrollbar drags and wheel input all derive the active row
   // from the same document scroll position, including outside the pin range.
   const onScroll=()=>sync(trigger);
   window.addEventListener("scroll",onScroll,{passive:true});
   ScrollTrigger.sort();
   const raf=requestAnimationFrame(()=>ScrollTrigger.refresh());
   return()=>{
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll",onScroll);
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
   if(index>=0)select(index);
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
    <div><span className="marks" aria-hidden="true"><i/><i/></span><h2 className="section-heading" id="work-title">Selected work</h2><div className="work-progress-header"><p className="micro work-scroll-hint"><span>0{active+1} / 0{projects.length}</span><span>Scroll to explore ↓</span></p><div className="work-progress" role="progressbar" aria-label="Selected project progress" aria-valuemin={1} aria-valuemax={projects.length} aria-valuenow={active+1}><span style={{transform:"scaleX("+((active+1)/projects.length)+")"}}/></div></div></div>
    <figure className="work-preview" id="work-preview">
     <div className="work-preview-frame">
      {projects.map((p,i)=><motion.div key={p.repo} className="work-preview-image" aria-hidden={active!==i} initial={false} animate={{opacity:active===i?1:0,clipPath:active===i?"inset(0% 0% 0% 0%)":direction>0?"inset(100% 0% 0% 0%)":"inset(0% 0% 100% 0%)"}} transition={{duration:reduced?0:.38,ease:[.22,1,.36,1]}} style={{zIndex:active===i?2:1,pointerEvents:active===i?"auto":"none"}}>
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
       <span className="project-no">{String(i+1).padStart(2,"0")}</span><span>{p.name}</span><span className="project-category">{p.category}</span>
      </button><a href={profile.github+"/"+p.repo} aria-label={p.name+" source code on GitHub"} target="_blank" rel="noreferrer">↗</a>
     </div>)}</div>
    <div id="work-summary" className="work-summary">
     <motion.div key={project.repo} className="work-story" initial={reduced?false:"hidden"} animate="shown" variants={{hidden:{},shown:{transition:{staggerChildren:reduced?0:.045}}}}>
      <motion.div variants={{hidden:{opacity:0,y:6},shown:{opacity:1,y:0,transition:{duration:reduced?0:.24}}}}><p className="micro work-stack">{project.stack}</p><p className="work-intro">{project.summary}</p><p className="work-role">{project.role}</p></motion.div>
      <div className="work-problem-solution">
       {[["Problem",project.problem],["Solution",project.solution],["My role",project.contribution]].map(([label,copy])=><motion.div key={label} variants={{hidden:{opacity:0,y:5},shown:{opacity:1,y:0,transition:{duration:reduced?0:.23}}}}><h3 className="micro">{label}</h3><p>{copy}</p></motion.div>)}
      </div>
     </motion.div>
     <div className="project-actions"><button type="button" className="bracket-link" aria-expanded={expanded} aria-controls={expanded?"case-detail":undefined} onClick={()=>setExpanded(v=>!v)}>[ {expanded?"Close":"Case study"} {expanded?"−":"+"} ]</button><a className="bracket-link" target="_blank" rel="noreferrer" href={profile.github+"/"+project.repo}>[ Source code ↗ ]</a></div>
     <div className="case-slot">
      <AnimatePresence initial={false}>{expanded&&<motion.div id="case-detail" className="case-detail" initial={reduced?false:{opacity:0,y:4}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.2}}><div><h3>Implementation</h3><p>{project.details}</p></div></motion.div>}</AnimatePresence>
     </div>
    </div>
    <a className="bracket-link work-skip" href="#engineering">[ Continue to engineering <span aria-hidden="true">↓</span> ]</a>
   </div>
  </div>
 </section>;
}
