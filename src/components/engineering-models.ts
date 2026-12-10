import type * as Three from "three";

export const engineeringBackgrounds=[0xe8e8e4,0xe4e5e1,0x242726,0x101212] as const;
export const engineeringModelKinds=["responsive-interface","server-rack","database-stack","git-workflow"] as const;
export const engineeringPoses=[
 [.13,-.30,-.025],
 [.15,-.38,.015],
 [.22,-.27,0],
 [.10,-.21,-.025],
] as const;

// All meshes are procedural and share the same restrained monochrome palette.
// No external model, texture or additional WebGL context is needed.
export function buildEngineeringModels(T:typeof import("three")){
 const models=Array.from({length:4},()=>new T.Group());
 const mat=(color:number,metalness=.08,roughness=.65)=>new T.MeshStandardMaterial({color,metalness,roughness});
 const dark=mat(0x292c2b),black=mat(0x141716),mid=mat(0x656b68,.18),silver=mat(0xaab0ac,.27),paper=mat(0xe9ebe7),white=mat(0xdce2de,.12),pale=mat(0xbfc7c2),line=mat(0x464d49);
 const edgeDark=new T.LineBasicMaterial({color:0x171a19,transparent:true,opacity:.42});
 const edgeLight=new T.LineBasicMaterial({color:0xc3ccc6,transparent:true,opacity:.35});
 function mesh(group:Three.Group,geometry:Three.BufferGeometry,material:Three.Material,x:number,y:number,z:number,outline?:Three.LineBasicMaterial){
  const object=new T.Mesh(geometry,material);
  object.position.set(x,y,z);
  if(outline)object.add(new T.LineSegments(new T.EdgesGeometry(geometry,25),outline));
  group.add(object);
  return object;
 }
 function box(group:Three.Group,w:number,h:number,d:number,x:number,y:number,z:number,material:Three.Material,outline?:Three.LineBasicMaterial){
  return mesh(group,new T.BoxGeometry(w,h,d),material,x,y,z,outline);
 }
 function ball(group:Three.Group,r:number,x:number,y:number,z:number,material:Three.Material){
  return mesh(group,new T.SphereGeometry(r,14,10),material,x,y,z);
 }
 function tube(group:Three.Group,points:Three.Vector3[],r:number,material:Three.Material){
  const curve=points.length===2?new T.LineCurve3(points[0],points[1]):new T.CatmullRomCurve3(points);
  return mesh(group,new T.TubeGeometry(curve,points.length===2?1:36,r,8,false),material,0,0,0);
 }
 const v=(x:number,y:number,z=0)=>new T.Vector3(x,y,z);

 // 01 / FRONTEND: browser window, navigation, content cards and a phone.
 const frontend=models[0];
 const browser=new T.Group();frontend.add(browser);
 box(browser,2.48,1.62,.18,-.23,.20,-.13,dark,edgeDark);
 box(browser,2.31,1.43,.045,-.23,.20,-.015,paper);
 box(browser,2.31,.20,.055,-.23,.815,.014,mid);
 for(let i=0;i<3;i++)ball(browser,.031,-1.27+i*.10,.815,.048,white);
 box(browser,1.09,.065,.025,-.13,.815,.052,pale);
 box(browser,.38,1.18,.045,-1.17,.105,.015,silver);
 for(let i=0;i<4;i++)box(browser,.235,.035,.02,-1.17,.46-i*.18,.05,line);
 box(browser,1.70,.14,.04,-.03,.52,.015,dark);
 box(browser,1.02,.055,.04,-.37,.35,.015,mid);
 for(let i=0;i<3;i++){
  const x=-.57+i*.59;
  box(browser,.52,.43,.055,x,-.005,.02,i===0?silver:pale);
  box(browser,.35,.045,.022,x,-.295,.055,mid);
  box(browser,.26,.031,.022,x-.045,-.39,.055,silver);
 }
 // The mobile view is a distinct, forward layer rather than a duplicated plane.
 const phone=new T.Group();frontend.add(phone);
 box(phone,.70,1.34,.16,1.06,-.37,.40,black,edgeDark);
 box(phone,.57,1.16,.04,1.06,-.37,.50,paper);
 box(phone,.57,.14,.045,1.06,.135,.529,mid);
 box(phone,.36,.055,.03,1.06,.135,.561,dark);
 box(phone,.43,.30,.035,1.06,-.15,.53,silver);
 for(let i=0;i<3;i++)box(phone,.39-i*.05,.045,.025,1.06-i*.025,-.39-i*.12,.55,mid);
 box(phone,.24,.038,.03,1.06,-.87,.56,dark);

 // 02 / BACKEND: three rack-mounted service units, slots, ports and status LEDs.
 const rack=models[1];
 const modules:Three.Group[]=[];
 box(rack,2.18,.13,1.00,0,-1.01,0,black,edgeDark);
 box(rack,2.18,.13,1.00,0,1.01,0,dark,edgeDark);
 for(const x of [-1.04,1.04])box(rack,.12,1.93,1.00,x,0,0,dark,edgeDark);
 for(let i=0;i<3;i++){
  const y=.60-i*.60;
  const unit=new T.Group();rack.add(unit);modules.push(unit);
  box(unit,1.94,.49,.90,0,y,0,mid,edgeDark);
  box(unit,1.85,.38,.065,0,y,.475,silver,edgeDark);
  box(unit,.44,.20,.035,-.61,y,.523,dark);
  for(let j=0;j<4;j++)box(unit,.37,.019,.02,-.61,y+.064-j*.042,.551,black);
  for(let j=0;j<3;j++){
   const x=-.20+j*.18;
   box(unit,.12,.10,.035,x,y-.025,.53,black);
   box(unit,.067,.022,.018,x,y-.02,.553,pale);
  }
  box(unit,.24,.12,.03,.66,y,.532,dark);
  for(let j=0;j<2;j++)ball(unit,.031,.59+j*.13,y,.568,white);
  // Side ventilation makes the rack read as a volume from oblique views.
  for(let j=0;j<4;j++)box(rack,.022,.025,.47,1.107,y+.12-j*.08,0,mid);
 }
 for(const x of [-.76,.76])box(rack,.29,.12,.52,x,-1.12,0,black);

 // 03 / DATA: the classic database cylinder, realized as three storage layers.
 const database=models[2];
 const disks:Three.Group[]=[];
 mesh(database,new T.CylinderGeometry(.78,.78,1.87,48),dark,0,0,0);
 for(let i=0;i<3;i++){
  const y=.66-i*.66;
  const disk=new T.Group();database.add(disk);disks.push(disk);
  mesh(disk,new T.CylinderGeometry(.99,.99,.50,64),silver,0,y,0,edgeDark);
  mesh(disk,new T.CylinderGeometry(.985,.985,.055,64),white,0,y+.245,0);
  mesh(disk,new T.CylinderGeometry(.985,.985,.045,64),dark,0,y-.242,0);
  for(const dy of [-.16,.17]){
   const rim=mesh(disk,new T.TorusGeometry(.994,.018,8,64),pale,0,y+dy,0);
   rim.rotation.x=Math.PI/2;
  }
  for(let j=0;j<3;j++){
   const angle=-.20+j*.20;
   ball(disk,.029,1.005*Math.sin(angle),y,1.005*Math.cos(angle),white);
  }
 }
 // Subtle concentric top plate reinforces the stacked disk silhouette.
 for(const radius of [.45,.68,.86]){
  const rim=mesh(disks[0],new T.TorusGeometry(radius,.012,6,48),mid,0,.94,0);
  rim.rotation.x=Math.PI/2;
 }

 // 04 / WORKFLOW: an actual source-control graph with a branch and merge.
 const flow=models[3];
 const y=-.47;
 const points=[v(-1.26,y),v(-.42,y),v(.42,y),v(1.26,y)];
 for(let i=0;i<points.length-1;i++)tube(flow,[points[i],points[i+1]],.055,pale);
 const branchA=v(-.43,.53),branchB=v(.42,.53);
 const branchIn=[points[0],v(-.94,y+.04),v(-.66,.43),branchA];
 const branchOut=[branchB,v(.70,.49),v(.99,y+.07),points[3]];
 tube(flow,branchIn,.045,silver);
 tube(flow,[branchA,branchB],.045,silver);
 tube(flow,branchOut,.045,silver);
 function commit(p:Three.Vector3,finish=false){
  const disk=mesh(flow,new T.CylinderGeometry(finish?.205:.165,finish?.205:.165,.18,40),dark,p.x,p.y,p.z,edgeLight);
  disk.rotation.x=Math.PI/2;
  const rim=mesh(flow,new T.TorusGeometry(finish?.175:.136,.042,10,40),white,p.x,p.y,p.z+.092);
  rim.rotation.z=0;
  if(finish)tube(flow,[v(p.x-.09,p.y,p.z+.13),v(p.x-.025,p.y-.065,p.z+.13),v(p.x+.10,p.y+.08,p.z+.13)],.025,white);
  else ball(flow,.043,p.x,p.y,p.z+.11,pale);
 }
 points.forEach((p,i)=>commit(p,i===3));commit(branchA);commit(branchB);
 for(let i=0;i<4;i++){
  const p=points[i];
  box(flow,.34,.033,.022,p.x,-.88,.025,mid);
  box(flow,.23,.024,.022,p.x,-.96,.025,dark);
 }
 // Small code/check details remain deliberately minimal and monochromatic.
 tube(flow,[v(-.79,.90,.02),v(-.93,.77,.02),v(-.79,.65,.02)],.023,pale);
 tube(flow,[v(-.65,.90,.02),v(-.51,.77,.02),v(-.65,.65,.02)],.023,pale);
 models.forEach((model,i)=>{const pose=engineeringPoses[i];model.rotation.set(pose[0],pose[1],pose[2]);});
 // Light packets travel along the exact branch and merge path.
 const mainPath=new T.LineCurve3(points[0],points[3]);
 const branchPath=new T.CurvePath<Three.Vector3>();
 branchPath.add(new T.CatmullRomCurve3(branchIn));
 branchPath.add(new T.LineCurve3(branchA,branchB));
 branchPath.add(new T.CatmullRomCurve3(branchOut));
 const packetMaterial=new T.MeshBasicMaterial({color:0xf2f6f3});
 const packets=[ball(flow,.070,points[0].x,y,.13,packetMaterial),ball(flow,.060,points[0].x,y,.13,packetMaterial)];
 const sample=new T.Vector3();

 // Each discipline has its own meaningful motion, driven by the shared renderer.
 // All offsets are bounded; they do not affect layout or allocate geometry per frame.
 function animateDetail(index:number,time:number,engagement:number,ease:number,x:number,y:number){
  if(index===0){
   browser.position.x+=(-x*.065*engagement-browser.position.x)*ease;
   phone.position.x+=(.12*engagement+x*.075*engagement-phone.position.x)*ease;
   phone.position.z+=(.26*engagement-phone.position.z)*ease;
   phone.rotation.y+=(-x*.12*engagement-phone.rotation.y)*ease;
  }else if(index===1){
   modules.forEach((unit,i)=>{
    const spread=.25+.12*Math.cos(i*1.5-y*1.8);
    unit.position.z+=(spread*engagement-unit.position.z)*ease;
   });
  }else if(index===2){
   disks.forEach((disk,i)=>{
    const sign=i===1?-1:1;
    disk.rotation.y+=(sign*time*(.08+.31*engagement)-disk.rotation.y)*ease;
    disk.position.y+=((1-i)*.13*engagement-disk.position.y)*ease;
   });
  }else{
   packets.forEach((packet,i)=>{
    const path=i===0?mainPath:branchPath;
    const point=path.getPointAt((time*.28+i*.37)%1,sample);
    packet.position.set(point.x,point.y,point.z+.13);
    packet.scale.setScalar(.66+engagement*.45);
   });
  }
 }
 return {models,animateDetail};
}
