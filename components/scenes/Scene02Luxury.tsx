"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";
import { ImageHero } from "@/components/images/ImageHero";

export default function Scene02Luxury() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Staggered reveals for typography
  const subtitleRef = useReveal("up", 0.0);
  const headlineRef = useReveal("up", 0.2);
  const paragraphRef = useReveal("up", 0.4);

  return (
    <section 
      id="philosophy"
      ref={containerRef}
      className="relative min-h-[120vh] w-full bg-surface flex flex-col items-center justify-center py-32 px-6 overflow-hidden"
    >
      {/* 
        Subtle Environmental Element: Slow-moving ambient gradient 
        This provides a gentle "breathing" effect to the scene without distracting from the content.
      */}
      <motion.div 
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen"
        animate={{
          background: [
            "radial-gradient(ellipse at 10% 20%, rgba(212,175,55,0.03) 0%, transparent 50%)",
            "radial-gradient(ellipse at 90% 80%, rgba(212,175,55,0.03) 0%, transparent 50%)",
            "radial-gradient(ellipse at 10% 20%, rgba(212,175,55,0.03) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* 
        Image Layer with Parallax
        We use an absolute positioned image to act as a soft background element or editorial cutout.
        Since we don't have real images yet, we'll use a placeholder setup that mimics an editorial cutout.
      */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-[80vh] opacity-30 mix-blend-screen pointer-events-none origin-top-right scale-110">
        <ImageHero
          src="/placeholder-editorial.jpg" // Note: Since we don't have images, this will break if the file doesn't exist. Let's make it a CSS placeholder.
          alt="Luxury Editorial"
          className="hidden" // Hiding the actual image tag since we lack the asset
          containerClassName="bg-gradient-to-bl from-primary/10 to-transparent"
        />
        {/* Fallback procedural editorial shape */}
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.1),_transparent_60%)]" />
      </div>

      <div className="z-10 max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Typography Block */}
        <div className="col-span-1 md:col-span-7 space-y-12">
          <div className="space-y-6">
            <h3 ref={subtitleRef} className="font-sans text-primary tracking-[0.3em] text-xs uppercase">
              The Philosophy
            </h3>
            
            <h2 ref={headlineRef} className="font-heading text-5xl md:text-7xl font-light leading-tight">
              A sanctuary for <br />
              <span className="italic text-foreground/80">uncompromising</span> beauty.
            </h2>
          </div>
          
          <div ref={paragraphRef} className="max-w-md space-y-6 text-foreground/90 font-sans text-lg font-light leading-relaxed">
            <p>
              We believe true luxury is invisible. It is felt in the precision of a cut, the ambient warmth of the room, and the seamless intuition of our artists.
            </p>
            <p>
              ZenX is not merely a salon—it is a private retreat designed to restore your equilibrium while elevating your aesthetic.
            </p>
          </div>
        </div>
        
        {/* Right Image Block (Editorial Portrait) */}
        <div className="col-span-1 md:col-span-5 h-[60vh] md:h-[80vh] relative mt-12 md:mt-0">
          <div className="w-full h-full glass rounded-[var(--radius-xl)] overflow-hidden relative group">
            
            <img 
              src="/images/luxury_editorial.png" 
              alt="Luxury Editorial Portrait" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute inset-0 opacity-10 mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <span className="font-heading text-xl">The Ritual</span>
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-primary">Est. 2026</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

