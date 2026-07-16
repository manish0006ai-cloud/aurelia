"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { servicesData } from "@/data/services";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

export default function BookPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col bg-[#050505] min-h-screen text-[#FFFFF0]">
      <Header />
      
      <main className="flex-grow pt-32 pb-24 px-6 md:px-12 flex items-center justify-center">
        <div className="max-w-4xl w-full">
          
          <div className="text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl text-[#D4AF37] tracking-widest uppercase mb-4">
              Book Your Appointment
            </h1>
            <p className="font-sans text-[#FFFFF0]/70 font-light max-w-xl mx-auto">
              Reserve your exclusive time at Aurélia Salon. Please fill out the form below and our concierge will contact you shortly to confirm your booking.
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-[#0a0a0a] border border-[#D4AF37]/20 p-8 md:p-12"
          >
            {isSubmitted ? (
              <div className="text-center space-y-6 py-12">
                <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-heading text-3xl text-[#D4AF37] tracking-widest uppercase">Request Received</h2>
                <p className="text-[#FFFFF0]/70 font-light max-w-md mx-auto">
                  Thank you for choosing Aurélia Salon. Our concierge team has received your request and will contact you shortly to confirm your appointment time.
                </p>
                <div className="pt-8">
                  <Link href="/" className="inline-block bg-[#D4AF37] text-[#050505] font-semibold text-sm tracking-widest uppercase px-8 py-4 hover:bg-[#F3E5AB] transition-colors">
                    Return to Homepage
                  </Link>
                </div>
              </div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-sans text-xs tracking-widest uppercase text-[#D4AF37]">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full bg-transparent border-b border-[#262626] focus:border-[#D4AF37] outline-none py-3 text-sm transition-colors"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-sans text-xs tracking-widest uppercase text-[#D4AF37]">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full bg-transparent border-b border-[#262626] focus:border-[#D4AF37] outline-none py-3 text-sm transition-colors"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                {/* Phone & Service Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="font-sans text-xs tracking-widest uppercase text-[#D4AF37]">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full bg-transparent border-b border-[#262626] focus:border-[#D4AF37] outline-none py-3 text-sm transition-colors"
                      placeholder="Your Phone Number"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="font-sans text-xs tracking-widest uppercase text-[#D4AF37]">Service of Interest</label>
                    <select 
                      id="service" 
                      className="w-full bg-transparent border-b border-[#262626] focus:border-[#D4AF37] outline-none py-3 text-sm transition-colors text-[#FFFFF0]/70 focus:text-[#FFFFF0]"
                      required
                    >
                      <option value="" className="bg-[#050505]">Select a Service</option>
                      {servicesData.map((service) => (
                        <option key={service.id} value={service.id} className="bg-[#050505]">
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="date" className="font-sans text-xs tracking-widest uppercase text-[#D4AF37]">Preferred Date</label>
                    <input 
                      type="date" 
                      id="date" 
                      className="w-full bg-transparent border-b border-[#262626] focus:border-[#D4AF37] outline-none py-3 text-sm transition-colors text-[#FFFFF0]/70"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="time" className="font-sans text-xs tracking-widest uppercase text-[#D4AF37]">Preferred Time</label>
                    <select 
                      id="time" 
                      className="w-full bg-transparent border-b border-[#262626] focus:border-[#D4AF37] outline-none py-3 text-sm transition-colors text-[#FFFFF0]/70 focus:text-[#FFFFF0]"
                    >
                      <option value="" className="bg-[#050505]">Any Time</option>
                      <option value="morning" className="bg-[#050505]">Morning (9AM - 12PM)</option>
                      <option value="afternoon" className="bg-[#050505]">Afternoon (12PM - 4PM)</option>
                      <option value="evening" className="bg-[#050505]">Evening (4PM - 7PM)</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <label htmlFor="notes" className="font-sans text-xs tracking-widest uppercase text-[#D4AF37]">Additional Notes</label>
                  <textarea 
                    id="notes" 
                    rows={4}
                    className="w-full bg-transparent border-b border-[#262626] focus:border-[#D4AF37] outline-none py-3 text-sm transition-colors resize-none"
                    placeholder="Tell us about your hair goals..."
                  ></textarea>
                </div>

                {/* Submit */}
                <div className="pt-8">
                  <button 
                    type="submit"
                    className="w-full bg-[#D4AF37] text-[#050505] font-semibold text-sm tracking-widest uppercase py-5 hover:bg-[#F3E5AB] transition-colors"
                  >
                    Request Appointment
                  </button>
                  <p className="text-center text-xs text-[#FFFFF0]/40 mt-4">
                    * This is a demo form. No actual booking will be made.
                  </p>
                </div>

              </form>
            )}
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
