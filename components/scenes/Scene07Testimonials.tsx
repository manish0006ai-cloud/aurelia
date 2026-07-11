"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";
import { Star } from "lucide-react";

export default function Scene07Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const subtitleRef = useReveal("up", 0.0);
  const headlineRef = useReveal("up", 0.2);

  const testimonials = [
    {
      id: "t1",
      quote: "An entirely different echelon of service. Elena didn't just cut my hair; she architecturalized it. The precision is unmatched, and the space itself feels like a private sanctuary.",
      author: "Sofia Laurent",
      title: "Fashion Editor"
    },
    {
      id: "t2",
      quote: "I have traveled globally for color correction, and Marcus is the only artisan I trust. The health of my hair has never been better, and the color is impossibly seamless.",
      author: "Amara Davies",
      title: "Client since 2024"
    },
    {
      id: "t3",
      quote: "From the moment you enter, the noise of the city disappears. It is a deeply restorative experience that happens to result in the best haircut of your life.",
      author: "Jameson Wright",
      title: "Architect"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[80vh] w-full bg-background flex flex-col items-center justify-center py-32 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.03),_transparent_70%)]" />

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Side: Context */}
        <div className="lg:col-span-4 space-y-6">
          <h3 ref={subtitleRef} className="font-sans text-primary tracking-[0.3em] text-xs uppercase">
            Client Stories
          </h3>
          
          <h2 ref={headlineRef} className="font-heading text-4xl md:text-5xl font-light leading-tight">
            Words of <br />
            <span className="italic text-foreground/80">affirmation.</span>
          </h2>

          <div className="pt-8 flex gap-4">
            <button 
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-border/40 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
              aria-label="Previous testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button 
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-border/40 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-colors"
              aria-label="Next testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        {/* Right Side: The Carousel */}
        <div className="lg:col-span-8 relative min-h-[300px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10 w-full"
            >
              {/* Stars */}
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-primary text-primary" strokeWidth={0} />
                ))}
              </div>

              {/* Quote */}
              <p className="font-heading text-2xl md:text-3xl lg:text-4xl leading-snug font-light text-foreground/90">
                &quot;{testimonials[activeIndex].quote}&quot;
              </p>

              {/* Author & Counter */}
              <div className="flex items-center justify-between border-t border-border/30 pt-6">
                <div>
                  <div className="font-sans text-sm uppercase tracking-widest text-foreground/80 mb-1">
                    {testimonials[activeIndex].author}
                  </div>
                  <div className="font-sans text-xs text-primary/80">
                    {testimonials[activeIndex].title}
                  </div>
                </div>
                
                <div className="font-sans text-xs tracking-[0.3em] text-foreground/80">
                  0{activeIndex + 1} / 0{testimonials.length}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
