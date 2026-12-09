"use client";
import {useEffect,useRef} from "react";

export function EngineeringCore(){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=host.current;
  if(!el)return;
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  if(media.matches)return;
  let disposed=false,visible=false,loading=false;
  let cleanup:(()=>void)|undefined;
  let setVisible:((v:boolean)=>void)|undefined;
  async function load(){
   if(disposed||loading)return;
   loading=true;
   try{
    const THREE=await import("three");
    if(disposed||media.matches)return;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(39,1,.1,40);camera.position.set(0,0,6.6);
    let renderer:InstanceType<typeof THREE.WebGLRenderer>;
    try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});}catch{return;}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setClearColor(0x080a0a,0);
    renderer.domElement.setAttribute("aria-hidden","true");
    el.appendChild(renderer.domElement);el.dataset.webgl="ready";
    const model=new THREE.Group();scene.add(model);
    const wireMaterial=new THREE.LineBasicMaterial({color:0xc5ceca,transparent:true,opacity:.38});
    const coreMaterial=new THREE.LineBasicMaterial({color:0x777e7b,transparent:true,opacity:.63});
    const base=new THREE.IcosahedronGeometry(1.17,2);
    const edges=new THREE.WireframeGeometry(base);base.dispose();
    model.add(new THREE.LineSegments(edges,wireMaterial));
    const innerBase=new THREE.IcosahedronGeometry(.64,1);
    const inner=new THREE.WireframeGeometry(innerBase);innerBase.dispose();
    const innerModel=new THREE.LineSegments(inner,coreMaterial);model.add(innerModel);
    const orbitPoints:InstanceType<typeof THREE.Vector3>[]=[];
    for(let i=0;i<=96;i++){const t=i/96*Math.PI*2;orbitPoints.push(new THREE.Vector3(1.6*Math.cos(t),1.6*Math.sin(t),0));}
    const orbitGeo=new THREE.BufferGeometry().setFromPoints(orbitPoints);
    for(let i=0;i<3;i++){const ring=new THREE.Line(orbitGeo,wireMaterial);ring.rotation.set(i*.7,.45+i*.52,i*.25);model.add(ring);}
    const vertices:number[]=[];
    for(let i=0;i<38;i++){const y=1-2*(i+.5)/38,t=i*2.399963,r=Math.sqrt(1-y*y);vertices.push(1.2*r*Math.cos(t),1.2*y,1.2*r*Math.sin(t));}
    const nodeGeo=new THREE.BufferGeometry();nodeGeo.setAttribute("position",new THREE.Float32BufferAttribute(vertices,3));
    const nodeMat=new THREE.PointsMaterial({color:0xe4e8e5,size:.038,transparent:true,opacity:.9});
    model.add(new THREE.Points(nodeGeo,nodeMat));
    let targetX=.13,targetY=.2,spin=0,last=0;
    const pointer=(e:PointerEvent)=>{const b=el.getBoundingClientRect();targetY=(e.clientX-b.left)/b.width-.5;targetX=(e.clientY-b.top)/b.height-.5;};
    const leave=()=>{targetX=.13;targetY=.2;};
    const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.render(scene,camera);};
    const ro=new ResizeObserver(resize);ro.observe(el);resize();
    const tick=(now:number)=>{const dt=last?Math.min(.05,(now-last)/1000):0;last=now;spin+=dt*.21;model.rotation.x+=(targetX*.75-model.rotation.x)*.05;model.rotation.y+=(spin+targetY*.8-model.rotation.y)*.05;innerModel.rotation.z+=dt*.15;renderer.render(scene,camera);};
    const sync=()=>{last=0;renderer.setAnimationLoop(visible&&!document.hidden&&!media.matches?tick:null);};
    const contextLost=(e:Event)=>{e.preventDefault();renderer.setAnimationLoop(null);delete el.dataset.webgl;};
    const contextRestored=()=>{el.dataset.webgl="ready";resize();sync();};
    setVisible=v=>{visible=v;sync();};
    el.addEventListener("pointermove",pointer);el.addEventListener("pointerleave",leave);
    renderer.domElement.addEventListener("webglcontextlost",contextLost);renderer.domElement.addEventListener("webglcontextrestored",contextRestored);
    document.addEventListener("visibilitychange",sync);
    media.addEventListener("change",sync);
    sync();
    cleanup=()=>{renderer.setAnimationLoop(null);ro.disconnect();el.removeEventListener("pointermove",pointer);el.removeEventListener("pointerleave",leave);document.removeEventListener("visibilitychange",sync);media.removeEventListener("change",sync);renderer.domElement.removeEventListener("webglcontextlost",contextLost);renderer.domElement.removeEventListener("webglcontextrestored",contextRestored);edges.dispose();inner.dispose();orbitGeo.dispose();nodeGeo.dispose();wireMaterial.dispose();coreMaterial.dispose();nodeMat.dispose();renderer.dispose();renderer.domElement.remove();delete el.dataset.webgl;};
   }catch{/* Static artwork remains if WebGL or chunk loading fails. */}
  }
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)void load();setVisible?.(visible);},{rootMargin:"0px"});
  io.observe(el);
  return()=>{disposed=true;io.disconnect();cleanup?.();};
 },[]);
 return <div ref={host} className="engineering-core" aria-label="Abstract illustration of interconnected systems" role="img"><svg className="core-fallback" viewBox="0 0 300 300" aria-hidden="true"><defs><radialGradient id="core-bg"><stop stopColor="#343b39"/><stop offset="1" stopColor="#101212"/></radialGradient></defs><rect width="300" height="300" fill="url(#core-bg)"/>{Array.from({length:14},(_,i)=><ellipse key={i} cx="150" cy="150" rx="115" ry={24+i*3.7} transform={`rotate(${i*13} 150 150)`} fill="none" stroke="#909b96" strokeWidth=".65" opacity=".6"/>)}<circle cx="150" cy="150" r="66" fill="none" stroke="#707873" strokeWidth=".7"/></svg></div>;
}
