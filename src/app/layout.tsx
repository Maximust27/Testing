import type { Metadata } from "next";
import { Geist, Geist_Mono, Barlow_Condensed } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
const sans=Geist({variable:"--font-geist-sans",subsets:["latin"],display:"swap"});
const mono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"],display:"swap"});
const condensed=Barlow_Condensed({variable:"--font-condensed",subsets:["latin"],weight:["600","700","800","900"],display:"swap"});
export const metadata:Metadata={
 title:"Pradipa D Ahnaf — Software Engineer",
 description:"Selected full-stack projects, professional experience and web engineering by Pradipa D Ahnaf.",
 robots:{index:false,follow:false},
 openGraph:{title:"Pradipa D Ahnaf — Software Engineer",description:"Engineering with purpose. Creating with intention.",type:"website"},
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 return <html lang="en" className={`${sans.variable} ${mono.variable} ${condensed.variable} antialiased`}><body>{children}</body></html>;
}
