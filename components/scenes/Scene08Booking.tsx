"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useReveal } from "@/hooks/useReveal";

export default function Scene08Booking() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const headerRef = useReveal("up", 0.0);
  const formRef = useReveal("up", 0.3);

  return (
    <section 
      id="booking"
      ref={containerRef}
      className="relative min-h-screen w-full bg-surface flex flex-col items-center py-32 px-6 overflow-hidden"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left: Contact Info & Philosophy */}
        <div className="space-y-16 flex flex-col justify-between">
          <div ref={headerRef} className="space-y-6">
            <h3 className="font-sans text-primary tracking-[0.3em] text-xs uppercase">
              Reservations
            </h3>
            
            <h2 className="font-heading text-5xl md:text-6xl font-light leading-tight">
              Secure your <br />
              <span className="italic text-foreground/80">sanctuary.</span>
            </h2>
            
            <p className="font-sans text-lg text-foreground/90 font-light leading-relaxed max-w-md pt-4">
              Our calendar is curated to ensure every guest receives our undivided artistic focus. Request an appointment below or contact our concierge directly.
            </p>
          </div>

          <div className="space-y-10">
            <div className="space-y-2">
              <h4 className="font-sans text-xs uppercase tracking-widest text-primary/80">Location</h4>
              <p className="font-sans text-sm text-foreground/80 leading-relaxed">
                142 Luxury Ave, Suite 400<br />
                Design District, NY 10012
              </p>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-sans text-xs uppercase tracking-widest text-primary/80">Direct Inquiries</h4>
              <p className="font-sans text-sm text-foreground/80 leading-relaxed">
                concierge@zenxsalon.com<br />
                +1 (212) 555-0198
              </p>
            </div>
            
            <div className="flex items-center gap-4 pt-4 border-t border-border/30 max-w-xs">
              <span className="font-sans text-[10px] uppercase tracking-widest text-primary">WhatsApp Concierge</span>
              <div className="w-8 h-px bg-primary/50" />
            </div>
          </div>
        </div>

        {/* Right: Booking Form */}
        <div ref={formRef} className="relative">
          {/* Glass background for form */}
          <div className="absolute inset-0 bg-background/50 backdrop-blur-xl border border-white/5 rounded-[var(--radius-xl)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.05),_transparent_60%)] rounded-[var(--radius-xl)]" />
          
          <div className="relative z-10 p-8 md:p-12 space-y-8">
            <h4 className="font-heading text-2xl font-light text-foreground/90">Request an Appointment</h4>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-foreground/80">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-border/40 pb-2 font-sans text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-foreground/80">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-border/40 pb-2 font-sans text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Enter your surname"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-sans text-[10px] uppercase tracking-widest text-foreground/80">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-border/40 pb-2 font-sans text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="name@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="font-sans text-[10px] uppercase tracking-widest text-foreground/80">Service Category</label>
                <select className="w-full bg-transparent border-b border-border/40 pb-2 font-sans text-sm text-foreground/80 focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer">
                  <option value="" className="bg-background text-foreground">Select a service</option>
                  <option value="cut" className="bg-background text-foreground">Signature Cut</option>
                  <option value="color" className="bg-background text-foreground">Bespoke Color</option>
                  <option value="treatment" className="bg-background text-foreground">Restorative Treatment</option>
                  <option value="consultation" className="bg-background text-foreground">Private Consultation</option>
                </select>
              </div>

              <div className="space-y-2 pb-6">
                <label className="font-sans text-[10px] uppercase tracking-widest text-foreground/80">Preferred Date (Optional)</label>
                <input 
                  type="date" 
                  className="w-full bg-transparent border-b border-border/40 pb-2 font-sans text-sm text-foreground/80 focus:outline-none focus:border-primary transition-colors cursor-pointer"
                />
              </div>

              <button className="w-full group relative overflow-hidden bg-primary/10 border border-primary/20 hover:border-primary/50 text-primary py-4 rounded-sm transition-colors duration-500">
                <div className="absolute inset-0 bg-primary/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <span className="relative z-10 font-sans text-xs uppercase tracking-widest">Submit Request</span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
