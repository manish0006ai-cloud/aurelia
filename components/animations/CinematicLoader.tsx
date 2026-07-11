"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { motion } from "@/lib/motion";

export default function CinematicLoader() {
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // 0.0s Black Screen (initial state via CSS)
    
    const tl = gsap.timeline({
      onComplete: () => setIsComplete(true),
    });

    // 0.5s: Soft ambient glow & Logo emergence
    tl.to(".loader-logo", {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: motion.ease.luxury,
    }, "+=0.2"); // Slight delay to ensure black screen is perceived

    // 1.0s: Luxury particle movement (simulated via subtle noise/gradient shift)
    tl.to(".loader-bg", {
      backgroundPosition: "100% 100%",
      opacity: 0.8,
      duration: 1.5,
      ease: "linear",
    }, "-=1.0");

    // 1.8s: Progress bar completes
    tl.to(".loader-progress", {
      scaleX: 1,
      duration: 1.5,
      ease: motion.ease.luxury,
    }, "-=1.5");

    // 2.2s: Loader fades out to reveal Hero
    tl.to(".loader-wrapper", {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      delay: 0.2, // Small pause at 100%
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (isComplete) return null;

  return (
    <div className="loader-wrapper fixed inset-0 z-[100] flex flex-col items-center justify-center bg-matte-black text-ivory-white overflow-hidden">
      {/* Subtle ambient noise/glow background */}
      <div 
        className="loader-bg absolute inset-0 opacity-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"
        style={{ backgroundSize: "200% 200%" }}
      />
      
      {/* Logo */}
      <h1 className="loader-logo font-heading text-4xl tracking-[0.3em] uppercase opacity-0 scale-95 relative z-10 text-white flex items-baseline">
        ZEN<span className="text-6xl text-primary font-normal leading-none ml-2 drop-shadow-[0_0_25px_rgba(212,175,55,1)]">X</span>
      </h1>

      {/* Progress Line */}
      <div className="absolute bottom-12 w-48 h-[1px] bg-border overflow-hidden">
        <div className="loader-progress w-full h-full bg-primary origin-left scale-x-0" />
      </div>
    </div>
  );
}
