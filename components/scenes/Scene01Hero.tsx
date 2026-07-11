"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "@/lib/motion";
import SceneHero3D from "@/components/three/SceneHero3D";

export default function Scene01Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2.0 });

    // 1.3s: Headline reveal
    if (headlineRef.current) {
      const chars = headlineRef.current.querySelectorAll(".char");
      tl.fromTo(chars, {
        opacity: 0,
        y: 40,
        rotateX: -45,
      }, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.2,
        stagger: 0.05,
        ease: motion.ease.luxury,
      });
    }

    // 1.8s: Subheading reveal
    tl.fromTo(subheadingRef.current, {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: motion.ease.luxury,
    }, "-=0.8");

    // 2.2s: Buttons reveal
    tl.fromTo(ctaRef.current, {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: motion.ease.luxury,
    }, "-=0.6");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={containerRef} className="h-screen w-full flex items-center justify-center relative overflow-hidden bg-background">
      {/* Royal Lavish Interior Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img 
          src="/images/royal_salon.png" 
          alt="Royal Lavish Salon Interior" 
          className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
        />
        {/* Cinematic gradient overlays to ensure text remains highly legible */}
        <div className="absolute inset-0 bg-background/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/60" />
        <div className="absolute inset-0 opacity-20 mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* Content - Typography layer is kept perfectly separate and above 3D */}
      <div className="z-20 text-center space-y-8 max-w-4xl px-6 -mt-16 md:-mt-24 flex flex-col items-center pointer-events-none">
        <h1 ref={headlineRef} className="font-heading text-7xl md:text-9xl font-light leading-none perspective-1000 flex flex-col gap-4 md:gap-8">
          <span className="block overflow-hidden pb-2">
            <span className="char inline-block">E</span>
            <span className="char inline-block">l</span>
            <span className="char inline-block">e</span>
            <span className="char inline-block">v</span>
            <span className="char inline-block">a</span>
            <span className="char inline-block">t</span>
            <span className="char inline-block">e</span>
          </span>
          <span className="block overflow-hidden pt-2">
            <span className="char inline-block">Y</span>
            <span className="char inline-block">o</span>
            <span className="char inline-block">u</span>
            <span className="char inline-block">r</span>
            <span className="char inline-block text-primary italic ml-4">A</span>
            <span className="char inline-block text-primary italic">u</span>
            <span className="char inline-block text-primary italic">r</span>
            <span className="char inline-block text-primary italic">a</span>
          </span>
        </h1>
        
        <p ref={subheadingRef} className="font-sans text-foreground/90 max-w-lg mx-auto text-lg leading-relaxed font-light">
          Experience the pinnacle of luxury hair and beauty treatments, tailored precisely to your unique essence.
        </p>
        
        <div ref={ctaRef} className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto">
          <button 
            onClick={() => {
              document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-10 py-4 bg-primary text-primary-foreground font-buttons rounded-full hover:opacity-90 hover:scale-[1.02] active:scale-95 transition-all duration-300"
          >
            Book Appointment
          </button>
          <button 
            onClick={() => {
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-10 py-4 bg-transparent border border-border text-foreground font-buttons rounded-full hover:bg-surface hover:scale-[1.02] active:scale-95 transition-all duration-300 glass"
          >
            Discover Services
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-20 pointer-events-none">
        <span className="font-sans text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-12 bg-border overflow-hidden">
          <div className="w-full h-full bg-primary animate-[slideUp_2s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Development Debug Toggle */}
      {process.env.NODE_ENV === "development" && (
        <button 
          onClick={() => setShowDebug(!showDebug)}
          className="absolute top-24 right-6 z-50 px-3 py-1 bg-surface border border-border text-xs rounded opacity-50 hover:opacity-100 transition-opacity font-mono"
        >
          {showDebug ? "Hide Perf" : "Show Perf"}
        </button>
      )}
    </section>
  );
}
