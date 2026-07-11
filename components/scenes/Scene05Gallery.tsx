"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";

export default function Scene05Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const subtitleRef = useReveal("up", 0.0);
  const headlineRef = useReveal("up", 0.2);

  const [selectedImage, setSelectedImage] = useState<{id: string, title: string, category: string, image: string, description: string} | null>(null);

  // Placeholder data for the gallery
  const portfolioItems = [
    {
      id: "p1",
      title: "The Platinum Architect",
      category: "Bespoke Color",
      span: "md:col-span-8 md:row-span-2",
      height: "h-[500px] md:h-[700px]",
      image: "/images/luxury_editorial.png",
      description: "A masterclass in ultra-high lift. We spent 4 hours meticulously lifting the base pigment while protecting the structural integrity of the hair fiber, resulting in a pristine, icy platinum that catches the light like spun glass."
    },
    {
      id: "p2",
      title: "Structural Bob",
      category: "Signature Cut",
      span: "md:col-span-4 md:row-span-1",
      height: "h-[350px]",
      image: "/images/salon_cut.png",
      description: "Precision meets effortless movement. This cut was engineered to follow the client's jawline exactly, utilizing internal layering to provide volume without bulk. It looks flawless whether air-dried or styled with high heat."
    },
    {
      id: "p3",
      title: "Glass Hair Repair",
      category: "Treatment",
      span: "md:col-span-4 md:row-span-1",
      height: "h-[318px]",
      image: "/images/macro_hair.png",
      description: "A complete restorative journey. Using our signature alchemy serums, we resealed the hair cuticles that had been damaged by environmental stress, instantly returning a mirror-like shine and incredible softness."
    },
    {
      id: "p4",
      title: "Balayage Revival",
      category: "Before & After",
      span: "md:col-span-6 md:row-span-1",
      height: "h-[450px]",
      isBeforeAfter: true,
      image: "/images/gallery_balayage.png",
      description: "We corrected a brassy, overgrown base by introducing a seamless, multi-dimensional sweep of champagne and honey tones. The contrast at the root grounds the look, while the ends are luminous and bright."
    },
    {
      id: "p5",
      title: "Textural Movement",
      category: "Signature Cut",
      span: "md:col-span-6 md:row-span-1",
      height: "h-[450px]",
      image: "/images/gallery_textural.png",
      description: "Designed for a client who wanted 'lived-in' luxury. We utilized razor-cutting techniques to shatter the ends, creating a soft, tactile texture that encourages natural wave and effortless volume."
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-background flex flex-col items-center py-32 px-6"
    >
      <div className="max-w-7xl w-full flex flex-col gap-16 md:gap-24">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-6">
          <h3 ref={subtitleRef} className="font-sans text-primary tracking-[0.3em] text-xs uppercase">
            The Portfolio
          </h3>
          
          <h2 ref={headlineRef} className="font-heading text-5xl md:text-6xl font-light leading-tight max-w-3xl">
            A testament to <br />
            <span className="italic text-foreground/80">vision and execution.</span>
          </h2>
        </div>

        {/* Masonry-Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-min">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-100px" }}
              className={`group relative overflow-hidden rounded-[var(--radius-lg)] w-full ${item.span} ${item.height} cursor-pointer`}
            >
              {/* Image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-surface/10 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.1),_transparent_60%)]" />
              <div className="absolute inset-0 opacity-[0.03] mix-blend-screen pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              
              {/* Overlay for cinematic contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700" />
              
              {item.isBeforeAfter && (
                <div className="absolute top-6 right-6 bg-background/50 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full z-10">
                  <span className="font-sans text-[10px] tracking-widest uppercase text-white/80">Before & After</span>
                </div>
              )}

              {/* Text Content */}
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col">
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-primary/90 mb-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  {item.category}
                </span>
                <h4 className="font-heading text-2xl md:text-3xl font-light text-foreground/90 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-8">
          <motion.button 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="group relative flex items-center justify-center w-32 h-32 rounded-full border border-primary/20 hover:border-primary/50 transition-colors duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-primary/5 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            <span className="font-sans text-xs uppercase tracking-widest text-primary z-10">View All</span>
          </motion.button>
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-background/90 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-5xl h-[80vh] bg-[#0a0a0a] rounded-[var(--radius-xl)] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/5"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white/50 hover:text-white transition-colors border border-white/10"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
              
              <div className="w-full md:w-3/5 h-64 md:h-full relative">
                <img src={selectedImage.image} alt={selectedImage.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent md:hidden" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a] hidden md:block" />
              </div>
              
              <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-primary mb-4 block">
                  {selectedImage.category}
                </span>
                <h3 className="font-heading text-3xl md:text-5xl font-light text-white mb-8">
                  {selectedImage.title}
                </h3>
                
                <p className="font-sans text-foreground/80 leading-relaxed font-light text-sm md:text-base">
                  {selectedImage.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
