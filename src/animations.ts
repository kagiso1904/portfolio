import {useEffect} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
export function useMotion(reduced:boolean,key:string){useEffect(()=>{if(reduced)return;const lenis=new Lenis({duration:1.1,smoothWheel:true});const tick=(time:number)=>lenis.raf(time*1000);gsap.ticker.add(tick);const ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.fromTo(el,{autoAlpha:0,y:45},{autoAlpha:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));gsap.utils.toArray<HTMLElement>('.story-panel').forEach(el=>gsap.fromTo(el,{opacity:.35,scale:.95},{opacity:1,scale:1,scrollTrigger:{trigger:el,start:'top 80%',end:'bottom 40%',scrub:true}}))});return()=>{gsap.ticker.remove(tick);lenis.destroy();ctx.revert()}},[reduced,key])}
