import Image from "next/image";
import { profile, nav, projects, skills, experience } from "@/content/portfolio";
import { ProjectIndex } from "@/components/project-index";
import { MotionSystem, RibbonSection } from "@/components/motion-system";
import { EngineeringGrid } from "@/components/engineering-core";
import { ContactForm } from "@/components/contact-form";
import { ScatteredWordmark } from "@/components/scattered-wordmark";
import { FloatingNavigation } from "@/components/floating-navigation";

const Marks=()=> <span className="marks" aria-hidden="true"><i/><i/></span>;

function FeaturedMedia({index,secondary=false}:{index:0|3;secondary?:boolean}){
 const project=projects[index];
 return <a href={"#project-"+project.repo.toLowerCase()} className="featured-card" data-reveal>
  <div className="featured-collage">
   <div className="collage-primary"><Image src={project.image} alt={project.name+(index===0?" dashboard screenshot":" website screenshot")} fill unoptimized sizes="(max-width: 760px) 44vw, 24vw" /></div>
   <span className="collage-seam" aria-hidden="true"/>
   <i className="corner c1"/><i className="corner c2"/><i className="corner c3"/><i className="corner c4"/>
  </div>
  <span className="micro featured-caption">{project.name}<br/>{secondary?"CONTENT AND WEB ENGINEERING":"SYSTEMS BUILT WITH INTENTION"}</span>
 </a>;
}

export default function Home(){
 return <main id="home" className="site-shell">
  <MotionSystem/>
  <FloatingNavigation/>
  <a className="skip-link" href="#about">Skip to content</a>
  <section className="hero" aria-labelledby="hero-title">
   <div className="hero-media" aria-hidden="true"><Image className="hero-image" src="/images/portrait.webp" alt="" fill preload unoptimized sizes="100vw"/><div className="hero-shade"/><div className="photo-grain"/></div>
   <header className="hero-header"><a className="brand" href="#home" aria-label="Pradipa D Ahnaf, home">{profile.name}</a><nav aria-label="Main navigation">{nav.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav></header>
   <h1 id="hero-title" className="hero-headline"><span className="hero-line"><span>Building</span></span><span className="hero-line"><span>digital systems</span></span><span className="hero-line"><span>that matter.</span></span></h1>
   <p className="hero-secondary"><span className="hero-line"><span>Turning</span></span><span className="hero-line"><span>complexity</span></span><span className="hero-line"><span>into clarity.</span></span></p>
   <div className="hero-mark"><Marks/></div>
   <p className="micro hero-note-right">Software engineering<br/>beyond the interface.</p>
   <p className="micro hero-note-left">Building systems that work<br/>as well as they look.</p>
   <div className="hero-description hero-intro"><p className="hero-profession">Full-stack software engineer</p><p className="hero-intro-copy">Building maintainable web applications, from the interface to the system.</p><a href="#projects" className="bracket-link hero-cta">[ Explore my work <span aria-hidden="true">↓</span> ]</a></div>
  </section>

  <section id="about" className="editorial about-section" aria-labelledby="about-title">
   <div className="about-left"><Marks/><div data-reveal><p className="editorial-copy">I am Pradipa D Ahnaf, a full-stack software engineer. I focus on useful, maintainable web applications — connecting clear interfaces with the systems behind them.</p><a href={profile.cv} className="bracket-link" target="_blank" rel="noreferrer">[ View CV ↗ ]</a></div></div>
   <div className="about-right"><h2 id="about-title" className="section-heading" data-reveal>Engineering with purpose.<br/>Creating with intention.</h2><div className="featured-grid"><FeaturedMedia index={0}/><FeaturedMedia index={3} secondary/></div></div>
  </section>

  <ProjectIndex/>
  <RibbonSection/>

  <section className="engineering" id="engineering" aria-labelledby="engineering-title">
   <div className="engineering-bg" aria-hidden="true"><Image src="/images/portrait.webp" alt="" fill unoptimized sizes="100vw"/><div className="engineering-shade"/><span className="photo-grain"/></div>
   <div className="engineering-top"><div data-reveal><Marks/><h2 className="section-heading" id="engineering-title">Inside the<br/>engineering process</h2><a href="#skills" className="bracket-link">[ Explore stack ]</a></div><p className="micro engineering-note" data-reveal>From interface to infrastructure. Four connected disciplines, one engineering approach.</p></div>
   <p className="engineering-interaction-note micro"><span>01 — 04 / Engineering disciplines</span><span>Explore each object · hover or tap</span></p>
   <EngineeringGrid/>
  </section>

  <section id="experience" className="editorial experience-section" aria-labelledby="experience-title">
   <div data-reveal><Marks/><h2 id="experience-title" className="section-heading">The journey<br/>so far.</h2><p className="editorial-copy experience-intro">Full-stack development, collaborative projects, and a foundation in informatics.</p><a href={profile.cv} className="bracket-link" target="_blank" rel="noreferrer">[ View résumé ↗ ]</a></div>
   <div className="experience-list">{experience.map(item=><article key={item.organization} className="experience-row" data-reveal><span className="micro">{item.date}</span><div><h3>{item.organization}</h3><p>{item.role}</p><p className="muted">{item.detail}</p></div></article>)}</div>
  </section>

  <footer id="contact" className="contact" aria-labelledby="contact-title">
   <div className="contact-main"><div data-reveal><h2 className="section-heading" id="contact-title">Let&apos;s build<br/>something meaningful.</h2><p className="editorial-copy contact-copy">Open to software engineering opportunities and meaningful collaborations. Let&apos;s build something useful.</p><a className="bracket-link" href={"mailto:"+profile.email}>[ Get in touch ↗ ]</a></div>
   <div className="contact-right" data-reveal><ContactForm/><div className="footer-nav"><div>{[["Home","#home"],...nav].map(([label,href])=><a key={href} href={href}>[ {label} ]</a>)}</div><div>{skills.map(s=><a key={s.name} href="#skills">[ {s.name} ]</a>)}</div><div><a href={profile.github} target="_blank" rel="noreferrer">[ GitHub ↗ ]</a><a href={profile.linkedin} target="_blank" rel="noreferrer">[ LinkedIn ↗ ]</a><a href={profile.cv} target="_blank" rel="noreferrer">[ CV ↗ ]</a></div></div></div></div>
   <ScatteredWordmark/>
  </footer>
 </main>;
}
