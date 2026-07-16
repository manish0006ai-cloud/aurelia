"use client";

import Link from "next/link";
import { servicesData } from "@/data/services";

export default function Scene04Services() {
  return (
    <section id="services" className="w-full bg-[#050505] py-24 px-6 md:px-12 flex items-center justify-center">
      <div className="container mx-auto max-w-7xl flex flex-col items-center">
        
        <h2 className="font-heading text-4xl md:text-5xl text-[#FFFFF0] uppercase tracking-widest mb-16 text-center">
          Our Signature Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {servicesData.map((service) => (
            <Link href={`/services/${service.id}`} key={service.id} className="block group">
              <div className="border border-[#D4AF37]/40 bg-[#0a0a0a] p-6 flex flex-col items-center text-center hover:border-[#D4AF37] transition-colors duration-300 h-full relative overflow-hidden">
                {service.icon}
                <h3 className="font-heading text-xl text-[#FFFFF0] uppercase tracking-widest mb-6">
                  {service.title}
                </h3>
                
                <div className="w-full h-48 relative mb-6 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#050505]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-[#D4AF37] font-semibold tracking-widest uppercase text-sm border border-[#D4AF37] px-4 py-2">View Details</span>
                  </div>
                </div>
                
                <p className="text-xs text-[#FFFFF0]/70 leading-relaxed font-light px-2">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
