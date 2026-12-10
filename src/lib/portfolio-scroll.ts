import type Lenis from "lenis";

// One Lenis instance owns smooth navigation. Native scroll is the fallback.
let portfolioLenis:Lenis|null=null;
export function setPortfolioLenis(instance:Lenis|null){portfolioLenis=instance;}
export function scrollPortfolioTo(y:number,immediate=false){
 const top=Math.max(0,y);
 if(portfolioLenis){portfolioLenis.scrollTo(top,{immediate,force:true,duration:.72});return;}
 window.scrollTo({top,behavior:immediate||window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
}
