import Image from "next/image";
import { profile, nav, projects, skills, experience } from "@/content/portfolio";
import { ProjectIndex } from "@/components/project-index";
import { MotionSystem, RibbonSection } from "@/components/motion-system";
import { EngineeringCore } from "@/components/engineering-core";
import { ContactForm } from "@/components/contact-form";
import { ScatteredWordmark } from "@/components/scattered-wordmark";

const Marks=()=> <span className="marks" aria-hidden="true"><i/><i/></span>;

function FeaturedMedia({index,secondary=false}:{index:0|3;secondary?:boolean}){
 const project=projects[index];
 return <a href={"#project-"+project.repo.toLowerCase()} className="featured-card" data-reveal>
  <div className="featured-collage">
   <div className="collage-primary"><Image src={project.image} alt={project.name+" application screenshot"} fill sizes="(max-width: 760px) 44vw, 20vw" /></div>
   <div className="collage-detail" aria-hidden="true"><Image src={project.image} alt="" fill sizes="12vw"/></div>
   <i className="corner c1"/><i className="corner c2"/><i className="corner c3"/><i className="corner c4"/>
  </div>
  <span className="micro featured-caption">{project.name}<br/>{secondary?"CONTENT AND WEB ENGINEERING":"SYSTEMS BUILT WITH INTENTION"}</span>
 </a>;
}

function AbstractArt({kind}:{kind:number}){
 if(kind===0)return <svg viewBox="0 0 300 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><filter id="grain-0"><feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="3" stitchTiles="stitch"/></filter><filter id="blur-0"><feGaussianBlur stdDeviation="10"/></filter></defs><rect width="300" height="300" fill="#e9e9e4"/><path d="M-20 207Q47 90 118 156T215 100Q269 28 331 32L340 330H-20Z" fill="#141414" filter="url(#blur-0)"/><path d="M-20 282Q70 180 103 215T200 314H-20Z" fill="#777" filter="url(#blur-0)"/><rect width="300" height="300" filter="url(#grain-0)" opacity=".38" style={{mixBlendMode:"multiply"}}/></svg>;
 if(kind===1)return <svg viewBox="0 0 300 300" aria-hidden="true"><defs><filter id="grain-1"><feTurbulence type="fractalNoise" baseFrequency=".22 .8" numOctaves="3" stitchTiles="stitch"/></filter><radialGradient id="ring-grad"><stop offset=".22" stopColor="#242424"/><stop offset=".24" stopColor="#e8e8e4"/><stop offset=".35" stopColor="#141414"/><stop offset=".41" stopColor="#eee"/><stop offset=".49" stopColor="#151515"/><stop offset=".58" stopColor="#ddd"/><stop offset=".65" stopColor="#111"/><stop offset=".72" stopColor="#eee"/><stop offset=".79" stopColor="#444"/><stop offset=".87" stopColor="#e8e8e4"/><stop offset=".94" stopColor="#111"/></radialGradient></defs><rect width="300" height="300" fill="#eeeeeb"/><circle cx="150" cy="150" r="134" fill="url(#ring-grad)"/><circle cx="150" cy="150" r="129" filter="url(#grain-1)" opacity=".55" style={{mixBlendMode:"multiply"}}/><circle cx="150" cy="150" r="38" fill="#303030"/></svg>;
 return <svg viewBox="0 0 300 300" aria-hidden="true"><defs><linearGradient id="wave-bg" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#111"/><stop offset=".48" stopColor="#c1c3bf"/><stop offset="1" stopColor="#171717"/></linearGradient><filter id="grain-2"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="300" height="300" fill="url(#wave-bg)"/>{Array.from({length:55},(_,i)=><path key={i} d={`M-65 ${i*8-110} C35 ${i*7-150}, 105 ${i*6+110}, 175 ${i*7-40} S310 ${i*8-90}, 355 ${i*8+30}`} stroke={i%2?"#1d1d1d":"#ebebeb"} strokeWidth=".75" opacity=".64" fill="none"/>)}<rect width="300" height="300" filter="url(#grain-2)" opacity=".28" style={{mixBlendMode:"multiply"}}/></svg>;
}

export default function Home(){
 return <main id="home" className="site-shell">
  <MotionSystem/>
  <a className="skip-link" href="#about">Skip to content</a>
  <section className="hero" aria-labelledby="hero-title">
   <div className="hero-media" aria-hidden="true"><Image className="hero-image" src="/images/portrait.webp" alt="" fill preload sizes="100vw"/><div className="hero-shade"/></div>
   <header className="hero-header"><a className="brand" href="#home" aria-label="Pradipa D Ahnaf, home">{profile.name}</a><nav aria-label="Main navigation">{nav.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav></header>
   <h1 id="hero-title" className="hero-headline"><span className="hero-line"><span>Building</span></span><span className="hero-line"><span>digital systems</span></span><span className="hero-line"><span>that matter.</span></span></h1>
   <p className="hero-secondary"><span className="hero-line"><span>Turning</span></span><span className="hero-line"><span>complexity</span></span><span className="hero-line"><span>into clarity.</span></span></p>
   <div className="hero-mark"><Marks/></div>
   <p className="micro hero-note-right">Software engineering<br/>beyond the interface.</p>
   <p className="micro hero-note-left">Building systems that work<br/>as well as they look.</p>
   <p className="micro hero-description">Software engineer working across frontend, backend and digital experiences to build clear, useful web applications.</p>
  </section>

  <section id="about" className="editorial about-section" aria-labelledby="about-title">
   <div className="about-left"><Marks/><div data-reveal><p className="editorial-copy">I am Pradipa D Ahnaf, a software engineer focused on building maintainable web applications and thoughtful digital experiences. From the interface to the underlying system.</p><a href={profile.cv} className="bracket-link" target="_blank" rel="noreferrer">[ View CV ↗ ]</a></div></div>
   <div className="about-right"><h2 id="about-title" className="section-heading" data-reveal>Engineering with purpose.<br/>Creating with intention.</h2><div className="featured-grid"><FeaturedMedia index={0}/><FeaturedMedia index={3} secondary/></div></div>
  </section>

  <ProjectIndex/>
  <RibbonSection/>

  <section className="engineering" id="engineering" aria-labelledby="engineering-title">
   <div className="engineering-bg" aria-hidden="true"><Image src="/images/portrait.webp" alt="" fill sizes="100vw"/><div/></div>
   <div className="engineering-top"><div data-reveal><Marks/><h2 className="section-heading" id="engineering-title">Inside the<br/>engineering process</h2><a href="#skills" className="bracket-link">[ Explore stack ]</a></div><p className="micro engineering-note" data-reveal>From frontend interfaces to backend logic, data and development workflows. A focus on the systems beneath the experience.</p></div>
   <div id="skills" className="skill-grid">
    {skills.map((skill,index)=><article key={skill.name} className="skill-card" data-reveal>
     <div className="skill-art">{index===3?<EngineeringCore/>:<AbstractArt kind={index}/>}<span className="art-marks" aria-hidden="true"><i/><i/></span></div>
     <div className="skill-label"><Marks/><div><h3>{skill.name}</h3><p>{skill.stack}</p></div></div>
    </article>)}
   </div>
  </section>

  <section id="experience" className="editorial experience-section" aria-labelledby="experience-title">
   <div data-reveal><Marks/><h2 id="experience-title" className="section-heading">The journey<br/>so far.</h2><p className="editorial-copy experience-intro">Experience in full-stack development, collaborative projects and continuous learning.</p><a href={profile.cv} className="bracket-link" target="_blank" rel="noreferrer">[ View résumé ↗ ]</a></div>
   <div className="experience-list">{experience.map(item=><article key={item.organization} className="experience-row" data-reveal><span className="micro">{item.date}</span><div><h3>{item.organization}</h3><p>{item.role}</p><p className="muted">{item.detail}</p></div></article>)}</div>
  </section>

  <footer id="contact" className="contact" aria-labelledby="contact-title">
   <div className="contact-main"><div data-reveal><h2 className="section-heading" id="contact-title">Let's build<br/>something meaningful.</h2><p className="editorial-copy contact-copy">Open to professional opportunities and meaningful collaborations. Let's turn complex ideas into useful digital solutions.</p><a className="bracket-link" href={"mailto:"+profile.email}>[ Email me ↗ ]</a></div>
   <div className="contact-right" data-reveal><ContactForm/><div className="footer-nav"><div>{[["Home","#home"],...nav].map(([label,href])=><a key={href} href={href}>[ {label} ]</a>)}</div><div>{skills.map(s=><a key={s.name} href="#skills">[ {s.name} ]</a>)}</div><div><a href={profile.github} target="_blank" rel="noreferrer">[ GitHub ↗ ]</a><a href={profile.linkedin} target="_blank" rel="noreferrer">[ LinkedIn ↗ ]</a><a href={profile.cv} target="_blank" rel="noreferrer">[ CV ↗ ]</a></div></div></div></div>
   <ScatteredWordmark/>
  </footer>
 </main>;
}
