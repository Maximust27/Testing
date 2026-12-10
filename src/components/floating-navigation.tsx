"use client";

import {useEffect,useRef,useState} from "react";
import {nav} from "@/content/portfolio";

const chapters=[
 {label:"About",href:"#about"},
 {label:"Projects",href:"#projects"},
 {label:"Engineering",href:"#engineering"},
 {label:"Experience",href:"#experience"},
 {label:"Contact",href:"#contact"},
] as const;

export function FloatingNavigation(){
 const root=useRef<HTMLElement>(null);
 const progress=useRef<HTMLSpanElement>(null);
 const menu=useRef<HTMLDetailsElement>(null);
 const [state,setState]=useState({visible:false,chapter:0});
 useEffect(()=>{
  const hero=document.querySelector<HTMLElement>(".hero");
  const nodes=chapters.map(item=>document.querySelector<HTMLElement>(item.href));
  let frame=0;
  let pastHero=false;
  function update(){
   frame=0;
   const threshold=Math.min(220,window.innerHeight*.27);
   // Hysteresis prevents flicker from small reverse scrolls near the hero edge.
   const heroBottom=hero?.getBoundingClientRect().bottom??Infinity;
   pastHero=heroBottom<(pastHero?84:52);
   const visible=pastHero;
   let chapter=0;
   nodes.forEach((node,index)=>{if(node&&node.getBoundingClientRect().top<=threshold)chapter=index;});
   // The footer can be shorter than the viewport. At the bottom it still owns the indicator.
   const limit=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
   if(window.scrollY>=limit-5)chapter=chapters.length-1;
   if(progress.current)progress.current.style.transform="scaleX("+Math.min(1,Math.max(0,window.scrollY/limit))+")";
   const focused=document.activeElement;
   const keepVisible=!!(focused&&root.current?.contains(focused)&&focused.matches(":focus-visible"));
   setState(prev=>prev.visible===(visible||keepVisible)&&prev.chapter===chapter?prev:{visible:visible||keepVisible,chapter});
   if(!visible&&!keepVisible){
    if(focused instanceof HTMLElement&&root.current?.contains(focused))focused.blur();
    if(menu.current)menu.current.open=false;
   }
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule,{passive:true});
  document.addEventListener("focusout",schedule);
  const observer=new ResizeObserver(schedule);
  if(hero)observer.observe(hero);
  const main=document.querySelector("main");
  if(main)observer.observe(main);
  schedule();
  return()=>{if(frame)cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);document.removeEventListener("focusout",schedule);};
 },[]);
 const chapter=chapters[state.chapter];
 const close=()=>{if(menu.current)menu.current.open=false;};
 return <nav ref={root} className="floating-nav" aria-label="Quick navigation" data-visible={state.visible} inert={!state.visible} aria-hidden={!state.visible}>
  <div className="floating-main">
   <a href="#home" className="floating-brand" aria-label="Back to top"><span aria-hidden="true">▪▪</span> PDA</a>
   <span className="floating-current micro">0{state.chapter+1} / {chapter.label}</span>
   <div className="floating-links">{nav.map(([label,href])=><a key={href} href={href} aria-current={chapter.href===href?"location":undefined}>{label}</a>)}</div>
   <details ref={menu} className="floating-menu" onKeyDown={e=>{if(e.key==="Escape"){close();menu.current?.querySelector("summary")?.focus();}}}>
    <summary>Menu <span aria-hidden="true">+</span></summary>
    <div>{chapters.map(item=><a key={item.href} href={item.href} aria-current={chapter.href===item.href?"location":undefined} onClick={close}>{item.label}</a>)}</div>
   </details>
  </div>
  <div className="floating-progress" aria-hidden="true"><span ref={progress}/></div>
 </nav>;
}
