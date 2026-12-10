"use client";

import {useEffect,useRef,useState} from "react";
import type {KeyboardEvent,PointerEvent} from "react";
import type * as Three from "three";
import {skills} from "@/content/portfolio";
import {buildEngineeringModels,engineeringBackgrounds,engineeringModelKinds,engineeringPoses} from "./engineering-models";
import {EngineeringArtwork} from "./engineering-artwork";

type EngineAPI={
 select:(index:number)=>void;
 move:(index:number,x:number,y:number)=>void;
 leave:()=>void;
 nudge:(x:number,y:number)=>void;
};

export function EngineeringGrid(){
 const root=useRef<HTMLDivElement>(null);
 const api=useRef<EngineAPI|null>(null);
 const activeRef=useRef(3);
 const [active,setActive]=useState(3);

 const activate=(index:number)=>{
  if(activeRef.current!==index){activeRef.current=index;setActive(index);}
  api.current?.select(index);
 };
 const move=(index:number,event:PointerEvent<HTMLButtonElement>)=>{
  if(event.pointerType==="touch")return;
  const b=event.currentTarget.getBoundingClientRect();
  if(!b.width||!b.height)return;
  const x=Math.max(-1,Math.min(1,(event.clientX-b.left)/b.width*2-1));
  const y=Math.max(-1,Math.min(1,(event.clientY-b.top)/b.height*2-1));
  api.current?.move(index,x,y);
 };
 const keyboard=(index:number,event:KeyboardEvent<HTMLButtonElement>)=>{
  const direction:Record<string,[number,number]>={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]};
  const delta=direction[event.key];
  if(!delta||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  event.preventDefault();activate(index);api.current?.nudge(...delta);
 };

 useEffect(()=>{
  const host=root.current;
  if(!host)return;
  const buttons=Array.from(host.querySelectorAll<HTMLButtonElement>("[data-engineering-tile]"));
  if(buttons.length!==4)return;
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  const visible=buttons.map(()=>false);
  let selected=activeRef.current;
  let disposed=false,loading=false,failed=false,lost=false,running=false;
  let renderer:Three.WebGLRenderer|null=null;
  let scene:Three.Scene|null=null,camera:Three.PerspectiveCamera|null=null;
  let models:Three.Group[]=[];
  let animateDetail:ReturnType<typeof buildEngineeringModels>["animateDetail"]|undefined;
  let disposeGL:(()=>void)|undefined;
  let targetX=0,targetY=0,elapsed=0,last=0,interactiveUntil=0,engagement=0;
  let pointerInside=false;

  function clearReady(){buttons.forEach(button=>{delete button.dataset.webgl;});}
  function render(){
   if(renderer&&scene&&camera&&!lost)renderer.render(scene,camera);
  }
  function resize(){
   if(!renderer||!camera)return;
   const tile=buttons[selected];
   if(!tile.clientWidth||!tile.clientHeight)return;
   camera.aspect=tile.clientWidth/tile.clientHeight;
   camera.updateProjectionMatrix();
   renderer.setSize(tile.clientWidth,tile.clientHeight,false);
   if(visible[selected]&&!media.matches&&!document.hidden)render();
  }
  function tick(now:number){
   if(!renderer||!models[selected])return;
   // One canvas only. Idle at about 30fps; pointer interaction can use full refresh rate.
   if(last&&now-last<(now<interactiveUntil?14:31))return;
   const dt=last?Math.min(.055,(now-last)/1000):0;
   last=now;
   elapsed+=dt;
   const model=models[selected];
   const pose=engineeringPoses[selected];
   const easing=1-Math.exp(-dt*7);
   // Keep the recognizable front of each object facing the viewer.
   model.rotation.x+=(pose[0]+targetY*.38+Math.sin(elapsed*.8)*.06-model.rotation.x)*easing;
   model.rotation.y+=(pose[1]+targetX*.52+Math.sin(elapsed*.65)*.12-model.rotation.y)*easing;
   model.rotation.z+=(pose[2]+Math.sin(elapsed*.7)*.022-model.rotation.z)*easing;
   model.position.y=Math.sin(elapsed*1.25)*.035;
   const amount=pointerInside||now<interactiveUntil?1:0;
   engagement+=(amount-engagement)*easing;
   animateDetail?.(selected,elapsed,engagement,easing,targetX,targetY);
   render();
  }
  function sync(){
   if(!renderer)return;
   const shouldRun=!!(visible[selected]&&!document.hidden&&!media.matches&&!lost&&!disposed);
   if(shouldRun===running)return;
   running=shouldRun;last=0;
   renderer.setAnimationLoop(shouldRun?tick:null);
  }
  function attach(){
   if(!renderer)return;
   clearReady();
   if(media.matches||lost){sync();return;}
   const slot=buttons[selected].querySelector(".tile-live");
   if(!slot)return;
   if(renderer.domElement.parentElement!==slot)slot.appendChild(renderer.domElement);
   models.forEach((model,i)=>{model.visible=i===selected;});
   renderer.setClearColor(engineeringBackgrounds[selected],1);
   buttons[selected].dataset.webgl="ready";
   resize();sync();
  }
  async function load(){
   if(disposed||loading||renderer||failed||media.matches||!visible[selected])return;
   loading=true;
   try{
    const T=await import("three");
    if(disposed||media.matches)return;
    renderer=new T.WebGLRenderer({alpha:false,antialias:true,powerPreference:"low-power"});
    const gl=renderer;
    gl.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    gl.outputColorSpace=T.SRGBColorSpace;
    gl.toneMapping=T.ACESFilmicToneMapping;
    gl.toneMappingExposure=1.05;
    gl.domElement.setAttribute("aria-hidden","true");
    scene=new T.Scene();
    camera=new T.PerspectiveCamera(39,1,.1,40);camera.position.set(0,0,6.2);
    const ambient=new T.HemisphereLight(0xffffff,0x626a65,1.55);scene.add(ambient);
    const key=new T.DirectionalLight(0xffffff,2.35);key.position.set(-3,5,6);scene.add(key);
    const rim=new T.DirectionalLight(0xd6dfd9,1.25);rim.position.set(4,2,-4);scene.add(rim);
    const objects=buildEngineeringModels(T);models=objects.models;animateDetail=objects.animateDetail;scene.add(...models);
    const onLost=(event:Event)=>{event.preventDefault();lost=true;clearReady();sync();};
    const onRestored=()=>{lost=false;attach();};
    gl.domElement.addEventListener("webglcontextlost",onLost);
    gl.domElement.addEventListener("webglcontextrestored",onRestored);
    disposeGL=()=>{
     gl.setAnimationLoop(null);
     gl.domElement.removeEventListener("webglcontextlost",onLost);
     gl.domElement.removeEventListener("webglcontextrestored",onRestored);
     const geometries=new Set<Three.BufferGeometry>();
     const materials=new Set<Three.Material>();
     scene?.traverse(object=>{
      if(object instanceof T.Mesh||object instanceof T.Line||object instanceof T.Points){
       geometries.add(object.geometry);
       for(const material of Array.isArray(object.material)?object.material:[object.material])materials.add(material);
      }
     });
     geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
     gl.dispose();gl.domElement.remove();gl.forceContextLoss();
    };
    attach();
   }catch{
    failed=true;clearReady();disposeGL?.();
    if(renderer&&!disposeGL){renderer.dispose();renderer.domElement.remove();}
    renderer=null;
   }finally{loading=false;}
  }
  function select(index:number){
   if(index<0||index>=buttons.length)return;
   if(selected!==index){
    selected=index;targetX=0;targetY=0;pointerInside=false;engagement=0;
    elapsed=0;
    last=0;
    attach();
   }
   void load();sync();
  }
  api.current={
   select,
   move:(index,x,y)=>{
    if(selected!==index)select(index);
    if(media.matches)return;
    targetX=x;targetY=y;pointerInside=true;interactiveUntil=performance.now()+500;
   },
   leave:()=>{targetX=0;targetY=0;pointerInside=false;interactiveUntil=0;},
   nudge:(x,y)=>{
    if(media.matches)return;
    targetX=Math.max(-1,Math.min(1,targetX+x));
    targetY=Math.max(-1,Math.min(1,targetY+y));
    interactiveUntil=performance.now()+750;
   },
  };
  const io=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const i=buttons.indexOf(entry.target as HTMLButtonElement);
    if(i>=0)visible[i]=entry.isIntersecting&&entry.intersectionRatio>.05;
   }
   void load();sync();
  },{threshold:[0,.05,.2]});
  buttons.forEach(button=>io.observe(button));
  const ro=new ResizeObserver(resize);buttons.forEach(button=>ro.observe(button));
  const onPreference=()=>{if(media.matches){clearReady();sync();}else{attach();void load();sync();}};
  document.addEventListener("visibilitychange",sync);
  media.addEventListener("change",onPreference);
  return()=>{
   disposed=true;api.current=null;io.disconnect();ro.disconnect();
   document.removeEventListener("visibilitychange",sync);media.removeEventListener("change",onPreference);
   clearReady();disposeGL?.();
  };
 },[]);

 return <div ref={root} id="skills" className="skill-grid">
  {skills.map((skill,index)=><article key={skill.name} className="skill-card" data-reveal>
   <button type="button" className="skill-art" data-engineering-tile={index} data-engineering-model={engineeringModelKinds[index]} aria-label={"Explore "+skill.name+" interactive artwork"} aria-pressed={active===index}
    onPointerEnter={event=>{if(event.pointerType!=="touch")activate(index);}}
    onPointerMove={event=>move(index,event)}
    onPointerLeave={()=>api.current?.leave()}
    onFocus={()=>activate(index)}
    onKeyDown={event=>keyboard(index,event)}
    onClick={()=>{activate(index);api.current?.nudge(.25,.12);}}>
    <span className="tile-fallback" aria-hidden="true"><EngineeringArtwork index={index}/></span>
    <span className="tile-live" aria-hidden="true"/>
    <span className="art-marks" aria-hidden="true"><i/><i/></span>
   </button>
   <div className="skill-label"><span className="marks" aria-hidden="true"><i/><i/></span><div><h3>{skill.name}</h3><p>{skill.stack}</p></div></div>
  </article>)}
 </div>;
}
