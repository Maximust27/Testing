"use client";
import {useRef,useState} from "react";
import type {FormEvent} from "react";
import {motion,useReducedMotion} from "motion/react";

const configured=process.env.NEXT_PUBLIC_FORMSPREE_ID;
const formId=configured&&/^[a-z0-9]+$/i.test(configured)?configured:"xwlbpqed";
const endpoint="https://formspree.io/f/"+formId;
export function ContactForm(){
 const [status,setStatus]=useState<"idle"|"sending"|"accepted"|"error">("idle");
 const locked=useRef(false);
 const reduced=useReducedMotion();
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(locked.current)return;
  const form=e.currentTarget;
  if(!form.reportValidity())return;
  locked.current=true;setStatus("sending");
  const abort=new AbortController();
  const timeout=window.setTimeout(()=>abort.abort(),20000);
  try{
   const res=await fetch(endpoint,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"},credentials:"omit",redirect:"error",signal:abort.signal});
   const data=await res.json().catch(()=>null);
   if(!res.ok||data?.errors||data?.ok===false||!data)throw new Error("Form not accepted");
   form.reset();setStatus("accepted");
  }catch{setStatus("error");}
  finally{window.clearTimeout(timeout);locked.current=false;}
 }
 return <form className="contact-form" action={endpoint} method="POST" onSubmit={submit} aria-label="Send a message" data-lenis-prevent>
  <div className="contact-form-top"><span className="micro">[ Contact me ]</span><span className="micro">01 / 03</span></div>
  <div className="contact-fields"><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label className="message-field">Your message<textarea name="message" required rows={2} maxLength={3000}/></label></div>
  <div className="honeypot" aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div>
  <div className="form-bottom"><p>Sent via Formspree. <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">Privacy policy ↗</a></p><motion.button whileTap={reduced?undefined:{scale:.97}} type="submit" disabled={status==="sending"} className="bracket-link">[ {status==="sending"?"Sending…":"Send message ↗"} ]</motion.button></div>
  <p className="form-status" role="status">{status==="accepted"?"Message accepted by the form service.":status==="error"?"Could not send. Please retry or use the email link.":""}</p>
 </form>;
}
