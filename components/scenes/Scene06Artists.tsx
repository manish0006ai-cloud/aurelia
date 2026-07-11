"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";

export default function Scene06Artists() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const subtitleRef = useReveal("up", 0.0);
  const headlineRef = useReveal("up", 0.2);

  const artists = [
    {
      id: "a1",
      name: "Elena Rostova",
      role: "Creative Director",
      bio: "With over a decade of mastery in architectural cutting, Elena approaches hair as a sculptural medium. Her philosophy is rooted in finding the perfect equilibrium between structure and effortless movement.",
      specialties: ["Structural Cuts", "Bespoke Styling", "Editorial"],
      image: "/images/elena.png"
    },
    {
      id: "a2",
      name: "Marcus Chen",
      role: "Master Colorist",
      bio: "Marcus is an alchemist of pigment. He specializes in creating seamless, multi-dimensional color that mimics natural light, ensuring absolute integrity of the hair fiber during every transformation.",
      specialties: ["Balayage", "Color Correction", "Bond Repair"],
      image: "/images/marcus.png"
    }
  ];

  return (
    <section 
      id="artisans"
      ref={containerRef}
      className="relative min-h-screen w-full bg-surface flex flex-col items-center py-32 px-6 overflow-hidden"
    >
      <div className="max-w-7xl w-full flex flex-col gap-24">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-6">
          <h3 ref={subtitleRef} className="font-sans text-primary tracking-[0.3em] text-xs uppercase">
            The Artisans
          </h3>
          
          <h2 ref={headlineRef} className="font-heading text-5xl md:text-6xl font-light leading-tight">
            Masters of their <br />
            <span className="italic text-foreground/80">chosen craft.</span>
          </h2>
        </div>

        {/* Artists Roster */}
        <div className="space-y-32 md:space-y-40">
          {artists.map((artist, index) => {
            // Alternate layout directions for editorial feel
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={artist.id} 
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center`}
              >
                {/* Portrait */}
                <motion.div 
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="w-full md:w-1/2 aspect-[3/4] relative rounded-[var(--radius-xl)] overflow-hidden group"
                >
                  <img 
                    src={artist.image} 
                    alt={artist.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 opacity-[0.02] mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                  
                  {/* Subtle, minimal hover effect as requested */}
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-1000" />
                </motion.div>

                {/* Biography */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="w-full md:w-1/2 space-y-10"
                >
                  <div className="space-y-2">
                    <span className="font-sans text-primary tracking-widest text-xs uppercase">
                      {artist.role}
                    </span>
                    <h4 className="font-heading text-4xl md:text-5xl text-foreground/90 font-light">
                      {artist.name}
                    </h4>
                  </div>
                  
                  <p className="font-sans text-lg text-foreground/90 font-light leading-relaxed max-w-md">
                    {artist.bio}
                  </p>
                  
                  <div className="pt-4 border-t border-border/30">
                    <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-foreground/90 mb-4 block">
                      Specialties
                    </span>
                    <div className="flex flex-wrap gap-4">
                      {artist.specialties.map((spec) => (
                        <span key={spec} className="font-sans text-sm text-foreground/80 font-light">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button className="group flex items-center gap-4 mt-8 font-sans text-xs uppercase tracking-widest text-primary hover:text-primary transition-colors">
                    <span>Book with {artist.name.split(' ')[0]}</span>
                    <div className="w-8 h-px bg-primary/50 group-hover:w-12 transition-all duration-300" />
                  </button>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
