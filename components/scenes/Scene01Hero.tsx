"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function Scene01Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    if (textRef.current) {
      tl.fromTo(textRef.current.children, {
        opacity: 0,
        y: 30,
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen w-full bg-[#050505] pt-24 px-6 md:px-12 flex items-center">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left: Image Container with Gold Border Accent */}
          <div className="relative w-full h-[60vh] lg:h-[75vh] border-l border-[#D4AF37]/50 pl-6 lg:pl-12 py-6">
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-[#D4AF37]/50" />
            <div className="absolute bottom-0 left-0 w-8 h-[1px] bg-[#D4AF37]/50" />
            <div className="relative w-full h-full bg-[#050505] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=1471&auto=format&fit=crop"
                alt="Luxury Salon Model"
                className="w-full h-full object-cover object-top opacity-90"
              />
              {/* Blur edges overlay */}
              <div className="absolute inset-0 shadow-[inset_0_0_120px_40px_#050505] pointer-events-none" />
            </div>
          </div>

          {/* Right: Text Content */}
          <div ref={textRef} className="flex flex-col items-start space-y-8 pr-4">
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-[#D4AF37] leading-[1.1] font-light">
              Elevate Your Beauty, <br />
              Define Your Style.
            </h1>
            <p className="text-lg md:text-xl text-[#FFFFF0]/80 font-light max-w-md leading-relaxed">
              Experience bespoke hair and beauty services in a sanctuary of luxury and sophistication.
            </p>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#D4AF37] text-[#050505] font-semibold text-sm tracking-widest uppercase px-8 py-4 flex items-center gap-3 hover:bg-[#F3E5AB] transition-colors mt-4"
            >
              EXPLORE SERVICES
              <span className="text-lg leading-none">→</span>
            </button>
          </div>

        </div>
        
        {/* Subtle Bottom Border Line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent mt-24" />
      </div>
    </section>
  );
}
