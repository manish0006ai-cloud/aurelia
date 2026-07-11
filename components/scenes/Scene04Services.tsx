"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";

export default function Scene04Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const subtitleRef = useReveal("up", 0.0);
  const headlineRef = useReveal("up", 0.2);
  const gridRef = useReveal("up", 0.4);

  const [selectedService, setSelectedService] = useState<{id: string, title: string, description: string, price: string, image: string} | null>(null);

  const services = [
    {
      id: "cut",
      title: "Signature Cut",
      description: "A precise, structural approach tailored to your natural bone structure and lifestyle.",
      price: "From $150",
      image: "/images/salon_cut.png"
    },
    {
      id: "color",
      title: "Bespoke Color",
      description: "Custom-blended pigments engineered to enhance your complexion with seamless dimension.",
      price: "From $220",
      image: "/images/service_color.png"
    },
    {
      id: "styling",
      title: "Architectural Styling",
      description: "Sculpted finishing that balances volume, movement, and effortless grace.",
      price: "From $95",
      image: "/images/service_styling.png"
    },
    {
      id: "treatment",
      title: "Restorative Alchemy",
      description: "Targeted molecular treatments to rebuild bonds and restore absolute integrity to the hair fiber.",
      price: "From $120",
      image: "/images/service_treatment.png"
    }
  ];

  return (
    <section 
      id="services"
      ref={containerRef}
      className="relative min-h-screen w-full bg-surface flex flex-col items-center justify-center py-32 px-6"
    >
      <div className="max-w-7xl w-full flex flex-col gap-16 md:gap-24">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-6 max-w-2xl">
            <h3 ref={subtitleRef} className="font-sans text-primary tracking-[0.3em] text-xs uppercase">
              The Craft
            </h3>
            
            <h2 ref={headlineRef} className="font-heading text-5xl md:text-6xl font-light leading-tight">
              Curated experiences <br />
              <span className="italic text-foreground/80">executed with precision.</span>
            </h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="pb-2"
          >
            <button 
              onClick={() => {
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex items-center gap-4 font-sans text-xs uppercase tracking-widest text-primary/80 hover:text-primary transition-colors"
            >
              <span>View Full Menu</span>
              <div className="w-8 h-px bg-primary/50 group-hover:w-12 transition-all duration-300" />
            </button>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group relative h-[400px] sm:h-[450px] w-full rounded-[var(--radius-lg)] overflow-hidden cursor-pointer"
            >
              {/* Image / Background Placeholder */}
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-700" 
              />
              <div className="absolute inset-0 bg-background/50 transition-colors duration-700 group-hover:bg-background/20" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08),_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-0 opacity-[0.02] mix-blend-screen pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              
              {/* Subtle hover lighting effect */}
              <div className="absolute inset-0 ring-1 ring-white/5 group-hover:ring-primary/20 transition-all duration-700 rounded-[var(--radius-lg)]" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <h4 className="font-heading text-2xl md:text-3xl font-light text-foreground/90 group-hover:text-white transition-colors duration-500">
                    {service.title}
                  </h4>
                  <span className="font-sans text-xs tracking-widest text-primary/90">{service.price}</span>
                </div>
                
                <div className="space-y-6 transform translate-y-4 opacity-70 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <p className="font-sans text-sm leading-relaxed max-w-sm text-foreground/80">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-primary">Discover</span>
                    <div className="h-px w-6 bg-primary/50 group-hover:w-10 transition-all duration-500" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-background/80 backdrop-blur-md"
            onClick={() => setSelectedService(null)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl bg-[#141414] border border-border/50 rounded-[var(--radius-xl)] overflow-hidden flex flex-col md:flex-row shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 z-10 text-white/50 hover:text-white transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
              
              <div className="w-full md:w-1/2 h-64 md:h-[500px] relative">
                <img src={selectedService.image} alt={selectedService.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent md:hidden" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#141414] hidden md:block" />
              </div>
              
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="font-heading text-3xl md:text-4xl font-light mb-2">{selectedService.title}</h3>
                <span className="font-sans text-sm tracking-widest text-primary mb-8 block">{selectedService.price}</span>
                
                <p className="font-sans text-foreground/80 leading-relaxed mb-8 font-light">
                  {selectedService.description}
                  <br/><br/>
                  This service is tailored specifically to your individual aesthetic and structure, ensuring a flawless and long-lasting result. Our master artisans utilize industry-leading techniques and premium formulations to elevate your natural beauty.
                </p>
                
                <button 
                  onClick={() => {
                    setSelectedService(null);
                    setTimeout(() => {
                      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                    }, 300);
                  }}
                  className="self-start px-8 py-3 bg-primary text-primary-foreground font-buttons rounded-full hover:opacity-90 transition-opacity"
                >
                  Book This Service
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
