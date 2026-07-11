"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion as motionTokens } from "@/lib/motion";

export function useReveal(
  direction: "up" | "down" | "left" | "right" | "fade" = "up",
  delay: number = 0
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!ref.current) return;
    
    const el = ref.current;
    
    let y = 0;
    let x = 0;
    
    switch (direction) {
      case "up": y = 40; break;
      case "down": y = -40; break;
      case "left": x = 40; break;
      case "right": x = -40; break;
    }

    gsap.fromTo(
      el,
      { opacity: 0, y, x },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: motionTokens.duration.slow,
        ease: "power4.out", // GSAP's equivalent to our luxury ease
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 85%", // Reveal when 15% into viewport
          toggleActions: "play none none reverse",
        },
      }
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [direction, delay]);

  return ref;
}
