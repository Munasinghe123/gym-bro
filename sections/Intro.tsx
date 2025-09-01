"use client"

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imageRef.current && sectionRef.current) {
      gsap.to(imageRef.current, {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current, 
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden">
        <div className=" top-0 h-15 bg-black"></div>
      <div className="absolute inset-0 -z-10" ref={imageRef}>
        <Image
          src="/gymbro.jpg"
          alt="gym bro"
          fill
          className="object-cover"
          style={{ objectPosition: "center -20%" }}
        />
      </div>

      <div className="absolute inset-0 bg-black/50 -z-5" />

      <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-white text-5xl font-bold">Push Your Limits</h1>
      </div>
    </section>
  );
}

export default Intro;
