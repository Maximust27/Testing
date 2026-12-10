"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {setPortfolioLenis} from "@/lib/portfolio-scroll";

export function MotionSystem(){
 const splash=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   const fine=window.matchMedia("(pointer: fine)").matches;
   const lenis=fine?new Lenis({autoRaf:false,duration:.85,smoothWheel:true,syncTouch:false,anchors:{offset:-76},allowNestedScroll:false,prevent:node=>node instanceof HTMLElement&&node.scrollHeight>node.clientHeight+1&&(node instanceof HTMLTextAreaElement||node.matches(".case-detail > div"))}):null;
   const tick=(time:number)=>lenis?.raf(time*1000);
   if(lenis){setPortfolioLenis(lenis);lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);document.documentElement.classList.add("has-smooth-scroll");}
   const ctx=gsap.context(()=>{
    const atTop=window.scrollY<40&&!window.location.hash;
    let first=false;
    try{first=!sessionStorage.getItem("pda-visited");}catch{first=true;}
    const heroLines=gsap.utils.toArray<HTMLElement>(".hero-line > span");
    const heroTimeline=gsap.timeline({defaults:{ease:"power3.out"}});
    if(atTop&&first&&splash.current){
     const overlay=splash.current;
     gsap.set(overlay,{visibility:"visible",opacity:1,yPercent:0});
     heroTimeline.fromTo(overlay.querySelector(".splash-brand"),{yPercent:115,opacity:0},{yPercent:0,opacity:1,duration:.55},0)
      .fromTo(overlay.querySelector(".splash-track i"),{scaleX:0},{scaleX:1,duration:.52,ease:"power2.inOut"},0)
      .to(overlay,{yPercent:-101,duration:.64,ease:"power4.inOut",onComplete:()=>{gsap.set(overlay,{visibility:"hidden"});try{sessionStorage.setItem("pda-visited","1");}catch{/* Storage is optional. */}}},.56)
      .from(heroLines,{yPercent:110,stagger:.065,duration:.72},.83)
      .from(".hero-header,.hero-mark,.hero-note-left,.hero-note-right,.hero-description",{opacity:0,y:10,duration:.50,stagger:.045},.96);
    }else if(atTop){heroTimeline.from(heroLines,{yPercent:108,duration:.7,stagger:.055},0);}
    gsap.to(".hero-media",{yPercent:3,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el=>{
     gsap.from(el,{opacity:0,y:16,duration:.60,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 93%",once:true}});
    });
    gsap.to(".engineering-bg",{yPercent:3,ease:"none",scrollTrigger:{trigger:".engineering",start:"top bottom",end:"bottom top",scrub:true}});
    // Static rotated glyphs keep their art direction; animate only short translations.
    gsap.from(".glyph-drop",{y:(i:number)=>-35-(i%4)*16,opacity:0,stagger:.032,duration:.64,ease:"back.out(1.08)",clearProps:"transform,opacity",scrollTrigger:{trigger:".wordmark-art",start:"top 98%",once:true}});
   });
   const raf=requestAnimationFrame(()=>ScrollTrigger.refresh());
   let mounted=true;
   document.fonts.ready.then(()=>{if(mounted)ScrollTrigger.refresh();});
   return ()=>{mounted=false;cancelAnimationFrame(raf);ctx.revert();if(lenis){gsap.ticker.remove(tick);gsap.ticker.lagSmoothing(500,33);lenis.off("scroll",ScrollTrigger.update);setPortfolioLenis(null);lenis.destroy();document.documentElement.classList.remove("has-smooth-scroll");}};
  });
  return ()=>mm.revert();
 },[]);
 return <div ref={splash} className="splash" aria-hidden="true"><div className="splash-name-mask"><div className="splash-brand">Pradipa D Ahnaf</div></div><div className="splash-track"><i/></div><span className="micro">Software engineering / portfolio</span></div>;
}

const ribbonCopy=[
 ["Turning complexity into clarity","Software engineer","Web engineering","Next.js / React / TypeScript"],
 ["PHP / Laravel / Livewire","HTML / CSS / Tailwind CSS","JavaScript / Inertia.js","Software engineer"],
 ["Engineering with purpose","MySQL / Eloquent ORM","Git / GitHub / Vite","Creating with intention"],
 ["Full-stack development","Laravel / PHP","Frontend / Backend","Turning complexity into clarity"],
];
export function RibbonSection(){
 const root=useRef<HTMLDivElement>(null);
 const tracks=useRef<HTMLDivElement[]>([]);
 const pausedRef=useRef(false);
 const [paused,setPaused]=useState(false);
 const applyPause=useRef<((value:boolean)=>void)|null>(null);
 useEffect(()=>{
  if(!root.current)return;
  const node=root.current;
  const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   let visible=false;
   const tweens:gsap.core.Tween[]=[];
   function sync(){tweens.forEach(t=>t.paused(!visible||pausedRef.current||document.hidden));}
   function create(){
    tweens.splice(0).forEach(t=>t.kill());
    tracks.current.forEach((track,index)=>{
     const width=track.firstElementChild?.getBoundingClientRect().width||0;
     if(!width)return;
     gsap.set(track,{x:index%2?-width:0});
     tweens.push(gsap.to(track,{x:index%2?0:-width,duration:width/(index%2?45:59),ease:"none",repeat:-1,paused:true}));
    });
    sync();
   }
   const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();});io.observe(node);
   const ro=new ResizeObserver(create);ro.observe(node);
   document.addEventListener("visibilitychange",sync);
   applyPause.current=()=>sync();
   create();
   return()=>{io.disconnect();ro.disconnect();document.removeEventListener("visibilitychange",sync);applyPause.current=null;tweens.forEach(t=>t.kill());tracks.current.forEach(t=>gsap.set(t,{clearProps:"transform"}));};
  });
  return()=>mm.revert();
 },[]);
 const toggle=()=>{const next=!pausedRef.current;pausedRef.current=next;setPaused(next);applyPause.current?.(next);};
 return <section ref={root} className="ribbon-section" aria-label="Technology stack">
  <span className="sr-only">Laravel, PHP, HTML, CSS, JavaScript, TypeScript, Next.js, React, Tailwind CSS, Livewire, Inertia.js, MySQL, Git and GitHub.</span>
  <div className="ribbon-field" aria-hidden="true">{ribbonCopy.map((words,index)=><div key={index} className={"ribbon-band ribbon-band-"+index}><div className="ribbon-track" ref={el=>{if(el)tracks.current[index]=el;}}>{[0,1].map(group=><div key={group} className="ribbon-group">{Array.from({length:5},(_,cycle)=>words.map((word,i)=><span className="ribbon-cell" key={cycle+"-"+i}><b>▪▪</b><span>{word}</span></span>))}</div>)}</div></div>)}</div>
  <button className="ribbon-pause micro" type="button" onClick={toggle} aria-pressed={paused}>[ {paused?"Play":"Pause"} ribbons ]</button>
 </section>;
}
