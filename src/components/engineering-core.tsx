"use client";

import {useEffect,useRef,useState} from "react";
import type {KeyboardEvent,PointerEvent,ReactNode} from "react";
import type * as Three from "three";
import {skills} from "@/content/portfolio";

type EngineAPI={
 select:(index:number)=>void;
 move:(index:number,x:number,y:number)=>void;
 leave:()=>void;
 nudge:(x:number,y:number)=>void;
};
const backgrounds=[0xe8e8e4,0xe4e5e1,0x242726,0x101212];

function buildModels(T:typeof import("three")){
 const models=Array.from({length:4},()=>new T.Group());
 function wire(group:Three.Group,geometry:Three.BufferGeometry,color:number,opacity:number){
  const edges=new T.WireframeGeometry(geometry);
  geometry.dispose();
  const lines=new T.LineSegments(edges,new T.LineBasicMaterial({color,transparent:true,opacity}));
  group.add(lines);
  return lines;
 }
 function ring(group:Three.Group,radius:number,color:number,opacity:number){
  const vertices:Three.Vector3[]=[];
  for(let i=0;i<=96;i++){const a=i/96*Math.PI*2;vertices.push(new T.Vector3(radius*Math.cos(a),radius*Math.sin(a),0));}
  const line=new T.Line(new T.BufferGeometry().setFromPoints(vertices),new T.LineBasicMaterial({color,transparent:true,opacity}));
  group.add(line);
  return line;
 }
 function nodes(group:Three.Group,points:number[],color:number,size=.05){
  const geometry=new T.BufferGeometry();
  geometry.setAttribute("position",new T.Float32BufferAttribute(points,3));
  group.add(new T.Points(geometry,new T.PointsMaterial({color,size,transparent:true,opacity:.9})));
 }

 // Frontend: a stack of responsive interface planes.
 for(let i=0;i<4;i++){
  const plane=wire(models[0],new T.PlaneGeometry(2.35,1.45,8,5),0x252827,i===3?.8:.36);
  plane.position.set(0,(i-1.5)*.15,(i-1.5)*.43);
 }
 const corners:number[]=[];
 for(const x of [-1.175,1.175])for(const y of [-.725,.725])for(let i=0;i<4;i++)corners.push(x,y+(i-1.5)*.15,(i-1.5)*.43);
 nodes(models[0],corners,0x101212,.065);
 models[0].rotation.set(.34,.45,.12);

 // Backend: nested service rings, ports and interconnected layers.
 for(let i=0;i<5;i++){
  const orbit=ring(models[1],.47+i*.2,0x202321,.72-i*.075);
  orbit.rotation.set(i*.23,i*.31,0);
  orbit.position.z=(i-2)*.08;
 }
 const serviceNodes:number[]=[];
 for(let i=0;i<20;i++){const a=i/20*Math.PI*2;serviceNodes.push(1.27*Math.cos(a),1.27*Math.sin(a),.2*Math.sin(a*3));}
 nodes(models[1],serviceNodes,0x111312,.07);
 wire(models[1],new T.IcosahedronGeometry(.34,0),0x151817,.8);
 models[1].rotation.set(.25,.3,0);

 // Data & systems: a responsive lattice rather than a stock illustration.
 for(let layer=0;layer<2;layer++){
  const surface=new T.PlaneGeometry(3,3,27,27);
  const p=surface.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i);
   p.setZ(i,Math.sin(x*2.35+y*.9)*.32+Math.cos(y*3.1-x)*.16+layer*.16);
  }
  const lines=wire(models[2],surface,layer?0xd4d8d5:0x77837e,layer?.53:.34);
  lines.rotation.x=-.65;
 }
 models[2].rotation.set(.1,.25,.17);

 // Engineering workflow: retain the original orbital network language.
 wire(models[3],new T.IcosahedronGeometry(1.17,2),0xc5ceca,.43);
 wire(models[3],new T.IcosahedronGeometry(.64,1),0x858e89,.66);
 for(let i=0;i<3;i++)ring(models[3],1.6,0xc5ceca,.38).rotation.set(i*.7,.45+i*.52,i*.25);
 const network:number[]=[];
 for(let i=0;i<38;i++){const y=1-2*(i+.5)/38,a=i*2.399963,r=Math.sqrt(1-y*y);network.push(1.2*r*Math.cos(a),1.2*y,1.2*r*Math.sin(a));}
 nodes(models[3],network,0xe4e8e5,.042);
 models[3].rotation.set(.13,.2,0);
 return models;
}

function CoreFallback(){
 return <svg className="core-fallback" viewBox="0 0 300 300" aria-hidden="true"><defs><radialGradient id="core-bg"><stop stopColor="#343b39"/><stop offset="1" stopColor="#101212"/></radialGradient></defs><rect width="300" height="300" fill="url(#core-bg)"/>{Array.from({length:14},(_,i)=><ellipse key={i} cx="150" cy="150" rx="115" ry={24+i*3.7} transform={`rotate(${i*13} 150 150)`} fill="none" stroke="#909b96" strokeWidth=".65" opacity=".6"/>)}<circle cx="150" cy="150" r="66" fill="none" stroke="#707873" strokeWidth=".7"/></svg>;
}

export function EngineeringGrid({artwork}:{artwork:ReactNode[]}){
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
  let disposeGL:(()=>void)|undefined;
  let targetX=.13,targetY=.2,spin=0,last=0,interactiveUntil=0;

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
   spin+=dt*(selected===2?.12:.21);
   const model=models[selected];
   const easing=1-Math.exp(-dt*7);
   model.rotation.x+=(targetY*.75+.22-model.rotation.x)*easing;
   model.rotation.y+=(spin+targetX*.85-model.rotation.y)*easing;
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
   renderer.setClearColor(backgrounds[selected],1);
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
    gl.domElement.setAttribute("aria-hidden","true");
    scene=new T.Scene();
    camera=new T.PerspectiveCamera(39,1,.1,40);camera.position.set(0,0,6.2);
    models=buildModels(T);scene.add(...models);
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
    selected=index;targetX=.13;targetY=.2;
    spin=models[index]?.rotation.y||0;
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
    targetX=x;targetY=y;interactiveUntil=performance.now()+500;
   },
   leave:()=>{targetX=.13;targetY=.2;},
   nudge:(x,y)=>{
    if(media.matches)return;
    targetX=Math.max(-1,Math.min(1,targetX+x));
    targetY=Math.max(-1,Math.min(1,targetY+y));
    spin+=.24;interactiveUntil=performance.now()+750;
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
   <button type="button" className="skill-art" data-engineering-tile={index} aria-label={"Explore "+skill.name+" interactive artwork"} aria-pressed={active===index}
    onPointerEnter={event=>{if(event.pointerType!=="touch")activate(index);}}
    onPointerMove={event=>move(index,event)}
    onPointerLeave={()=>api.current?.leave()}
    onFocus={()=>activate(index)}
    onKeyDown={event=>keyboard(index,event)}
    onClick={()=>{activate(index);api.current?.nudge(.25,.12);}}>
    <span className="tile-fallback" aria-hidden="true">{index===3?<CoreFallback/>:artwork[index]}</span>
    <span className="tile-live" aria-hidden="true"/>
    <span className="art-marks" aria-hidden="true"><i/><i/></span>
   </button>
   <div className="skill-label"><span className="marks" aria-hidden="true"><i/><i/></span><div><h3>{skill.name}</h3><p>{skill.stack}</p></div></div>
  </article>)}
 </div>;
}
