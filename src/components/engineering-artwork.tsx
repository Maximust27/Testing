import {engineeringModelKinds} from "./engineering-models";

// Matching static artwork for reduced motion, inactive tiles, or unavailable WebGL.
export function EngineeringArtwork({index}:{index:number}){
 const id="engineering-art-"+index;
 const bg=index<2?"#e5e6e2":index===2?"#242726":"#101212";
 const ink=index<2?"#333937":"#b8c2bc";
 return <svg className={index===3?"core-fallback":undefined} data-artwork={engineeringModelKinds[index]} viewBox="0 0 320 320" aria-hidden="true">
  <defs>
   <linearGradient id={id+"-face"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#dfe3de"/><stop offset="1" stopColor="#909995"/></linearGradient>
   <linearGradient id={id+"-side"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#656f6a"/><stop offset="1" stopColor="#303735"/></linearGradient>
   <radialGradient id={id+"-shade"}><stop stopColor="#000" stopOpacity=".23"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
  </defs>
  <rect width="320" height="320" fill={bg}/>
  <ellipse cx="160" cy="264" rx="115" ry="20" fill={"url(#"+id+"-shade)"}/>
  <g fill="none" stroke={ink} opacity=".26" strokeWidth=".8"><path d="M22 45V22H45M275 22H298V45M22 275V298H45M275 298H298V275"/><path d="M154 22h12M154 298h12"/></g>
  {index===0&&<g stroke="#333937" strokeWidth="1" strokeLinejoin="round">
   <path d="M54 89L75 71H247L226 89Z" fill="#727b76"/><path d="M226 89L247 71V210L226 228Z" fill="#444b48"/>
   <rect x="54" y="89" width="172" height="139" rx="3" fill="#2b302e"/>
   <rect x="61" y="96" width="158" height="124" rx="1" fill="#eff0ec"/>
   <path d="M61 96H219V114H61Z" fill="#929b96"/>
   {[68,75,82].map(x=><circle key={x} cx={x} cy="105" r="2" fill="#eef0ec" stroke="none"/>)}
   <path d="M62 115H91V220H62Z" fill="#c0c7c1" stroke="none"/>
   {[130,144,158,172].map(y=><path key={y} d={"M67 "+y+"h18"} stroke="#626b66" strokeWidth="3"/>)}
   <path d="M99 125H209V139H99Z" fill="#333937" stroke="none"/>
   <path d="M99 147H178" stroke="#89928c" strokeWidth="4"/>
   {[99,137,175].map(x=><g key={x}><rect x={x} y="159" width="33" height="31" fill="#b2bcb6" stroke="none"/><path d={"M"+x+" 199h27M"+x+" 206h20"} stroke="#77817b" strokeWidth="2.5"/></g>)}
   <path d="M218 157L229 150H267L256 157Z" fill="#68726d"/><path d="M256 157L267 150V250L256 257Z" fill="#3a423e"/>
   <rect x="205" y="157" width="51" height="100" rx="5" fill="#252b28"/>
   <rect x="210" y="163" width="41" height="86" rx="2" fill="#e9ece7" stroke="none"/>
   <rect x="210" y="163" width="41" height="13" fill="#89958d" stroke="none"/>
   <rect x="216" y="184" width="29" height="24" fill="#b0bab3" stroke="none"/>
   <path d="M216 216h29M216 224h23M216 232h17" stroke="#68736c" strokeWidth="2.5"/>
  </g>}
  {index===1&&<g stroke="#353c39" strokeWidth="1.1" strokeLinejoin="round">
   <path d="M62 90L104 65H254L213 90Z" fill={"url(#"+id+"-face)"}/><path d="M213 90L254 65V228L213 253Z" fill={"url(#"+id+"-side)"}/>
   <rect x="62" y="90" width="151" height="163" rx="2" fill="#303633"/>
   {[105,153,201].map(y=><g key={y}>
    <rect x="70" y={y} width="135" height="39" rx="1.5" fill={"url(#"+id+"-face)"}/>
    <rect x="78" y={y+9} width="30" height="21" fill="#333b37"/>
    {[0,1,2,3].map(n=><path key={n} d={"M82 "+(y+13+n*4)+"h22"} stroke="#9aa49d" strokeWidth="1.2"/>)}
    {[119,133,147].map(x=><rect key={x} x={x} y={y+15} width="9" height="10" fill="#373f3b"/>)}
    <rect x="171" y={y+10} width="26" height="19" fill="#363e3a"/>
    <circle cx="179" cy={y+19} r="2.3" fill="#e5eae5"/><circle cx="189" cy={y+19} r="2.3" fill="#a8b4ac"/>
   </g>)}
   {[111,159,207].map(y=><g key={y}>{[0,1,2].map(n=><path key={n} d={"M224 "+(y+n*5)+"l19 -11"} stroke="#9aa29d" opacity=".65"/>)}</g>)}
   <path d="M77 253v8h25v-8M173 253v8h25v-8" fill="#252b28"/>
  </g>}
  {index===2&&<g stroke="#404944" strokeWidth="1">
   <rect x="91" y="78" width="138" height="162" rx="45" fill="#454e49"/>
   {[196,145,94].map(y=><g key={y}>
    <path d={"M74 "+y+" C74 "+(y-32)+" 246 "+(y-32)+" 246 "+y+" V"+(y+35)+" C246 "+(y+68)+" 74 "+(y+68)+" 74 "+(y+35)+"Z"} fill={"url(#"+id+"-side)"}/>
    <path d={"M74 "+(y+26)+" C74 "+(y+58)+" 246 "+(y+58)+" 246 "+(y+26)} fill="none" stroke="#c5cec7" strokeWidth="1.1"/>
    <ellipse cx="160" cy={y} rx="86" ry="28" fill={"url(#"+id+"-face)"}/>
    {[146,160,174].map(x=><circle key={x} cx={x} cy={y+44} r="2" fill="#e0e6e1" stroke="none"/>)}
   </g>)}
   {[32,49,65].map(r=><ellipse key={r} cx="160" cy="94" rx={r} ry={r*.31} fill="none" stroke="#7f8982" strokeWidth=".8"/>)}
  </g>}
  {index===3&&<g strokeLinecap="round" strokeLinejoin="round">
   <path d="M55 191H265" fill="none" stroke="#56635c" strokeWidth="9" transform="translate(3 4)"/>
   <path d="M55 191H265M55 191C86 191 94 111 125 111H195C226 111 234 191 265 191" fill="none" stroke="#abb8b0" strokeWidth="6"/>
   {[[55,191],[125,191],[195,191],[265,191],[125,111],[195,111]].map(([x,y],i)=><g key={i}><circle cx={x+3} cy={y+4} r="14" fill="#3a4941"/><circle cx={x} cy={y} r="14" fill="#242d28" stroke="#d7dfd9" strokeWidth="3"/>{i===3?<path d={"M"+(x-7)+" "+y+"l5 5 9 -11"} fill="none" stroke="#d7dfd9" strokeWidth="2.5"/>:<circle cx={x} cy={y} r="3" fill="#c5d0c8"/>}</g>)}
   <path d="M103 82l-10 9 10 9M112 82l10 9 -10 9" fill="none" stroke="#bdc9c1" strokeWidth="2"/>
   {[55,125,195,265].map(x=><g key={x} stroke="#66736c" strokeWidth="2"><path d={"M"+(x-12)+" 225h24M"+(x-8)+" 232h16"}/></g>)}
  </g>}
 </svg>;
}
