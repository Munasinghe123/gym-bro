"use client";

import React, { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import seethrough from '../public/seethrough.png'
import gymbro from '../public/gymbro.jpg'

gsap.registerPlugin(ScrollTrigger);

export default function Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: "top top",
          end: "+=150%",           
          scrub: true,
          pin: true,              
          anticipatePin: 1,
        },
      });

    
      tl.fromTo(
        bgRef.current,
        { scale: 1.05 },
        { scale: 1, ease: "none" },
        0
      );

     
      tl.fromTo(
        overlayRef.current,
        { scale: 1, opacity: 1 },
        {
          scale: 3,               
          opacity: 0,            
          ease: "power1.inOut",
          transformOrigin: "50% 50%",
        },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-black"
    >
      {/* Background image */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-[center_-25%]"
         style={{
        
          backgroundImage:`url(${gymbro.src})`}}
      />
     
      {/* See-through image */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-cover bg-[center_25%]"
        style={{backgroundImage:`url(${seethrough.src})`}}
      > 
      </div>

      {/* Headline */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-white 2xl:text-[8.5rem] md:text-[6.5rem] text-[3.3rem] font-bold uppercase leading-[9vw] tracking-[-.35vw]">
          Muscle pump
        </h1>
      </div>
    </section>
  );
}
