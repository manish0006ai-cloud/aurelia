"use client";

import { useRef } from "react";
import { useReveal } from "@/hooks/useReveal";

export default function Scene03Transformation() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Staggered reveals for typography and timeline
  const subtitleRef = useReveal("up", 0.0);
  const headlineRef = useReveal("up", 0.2);
  const paragraphRef = useReveal("up", 0.4);
  const stepsRef = useReveal("up", 0.6);

  const steps = [
    {
      number: "01",
      title: "Consultation",
      description: "An intimate dialogue to understand your aesthetic aspirations and lifestyle context."
    },
    {
      number: "02",
      title: "Architecture",
      description: "Crafting a bespoke design blueprint factoring in your bone structure and natural texture."
    },
    {
      number: "03",
      title: "Execution",
      description: "Precision cutting and coloring, executed with silent focus and absolute technical mastery."
    },
    {
      number: "04",
      title: "Refinement",
      description: "The final polish and product education to maintain your equilibrium long after you leave."
    }
  ];

  return (
    <section 
      id="transformation"
      ref={containerRef}
      className="relative min-h-screen w-full bg-background flex flex-col items-center justify-center py-32 px-6 overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Process Reveal / Macro Photography */}
        <div className="order-2 lg:order-1 relative h-[60vh] lg:h-[85vh] w-full glass rounded-[var(--radius-xl)] overflow-hidden group">
          
          <img 
            src="/images/macro_hair.png" 
            alt="Macro Hair Texture" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105 group-hover:rotate-1"
          />
          
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          
          <div className="absolute inset-x-0 bottom-0 p-8 lg:p-12 flex flex-col justify-end h-full bg-gradient-to-t from-background/90 via-background/40 to-transparent">
            <p className="font-heading text-2xl lg:text-3xl text-foreground/90 font-light leading-snug">
              &quot;It is not about changing who you are. It is about removing the noise so your true form can be seen.&quot;
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-px w-12 bg-primary/50" />
              <span className="font-sans tracking-widest uppercase text-[10px] text-primary">The Process</span>
            </div>
          </div>
        </div>

        {/* Right Side: Editorial Content & Timeline */}
        <div className="order-1 lg:order-2 space-y-16">
          <div className="space-y-6">
            <h3 ref={subtitleRef} className="font-sans text-primary tracking-[0.3em] text-xs uppercase">
              The Transformation
            </h3>
            
            <h2 ref={headlineRef} className="font-heading text-5xl lg:text-6xl font-light leading-tight">
              An evolution of <br />
              <span className="italic text-foreground/80">self and style.</span>
            </h2>
            
            <p ref={paragraphRef} className="text-foreground/90 font-sans text-lg font-light leading-relaxed max-w-md">
              Every transformation at ZenX is a guided journey. We discard fleeting trends in favor of timeless, bespoke design that harmonizes perfectly with your unique architecture.
            </p>
          </div>

          <div ref={stepsRef} className="space-y-2">
            {steps.map((step, index) => (
              <div key={step.number} className="group relative flex gap-8">
                <div className="flex flex-col items-center">
                  <span className="font-sans text-xs text-primary/90 tracking-widest">{step.number}</span>
                  {index !== steps.length - 1 && (
                    <div className="w-px h-full bg-border/30 mt-4 mb-2 transition-colors duration-500 group-hover:bg-primary/40" />
                  )}
                </div>
                <div className="pb-10">
                  <h4 className="font-heading text-xl text-foreground/90 mb-3">{step.title}</h4>
                  <p className="font-sans text-sm text-foreground/80 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
