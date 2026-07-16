"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Scene06Artists() {
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);

  const artists = [
    {
      id: "a1",
      name: "Elena Rostova",
      role: "Creative Director",
      bio: "With over a decade of mastery in architectural cutting, Elena approaches hair as a sculptural medium, finding perfect equilibrium between structure and effortless movement.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1528&auto=format&fit=crop"
    },
    {
      id: "a2",
      name: "Marcus Chen",
      role: "Master Colorist",
      bio: "Marcus specializes in creating seamless, multi-dimensional color that mimics natural light, ensuring absolute integrity of the hair fiber during every transformation.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1588&auto=format&fit=crop"
    },
    {
      id: "a3",
      name: "Sophia Laurent",
      role: "Senior Stylist",
      bio: "Sophia brings a distinct, editorial eye to everyday styles. She is renowned for her intuitive ability to harmonize an individual's lifestyle with their unique aesthetic.",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1528&auto=format&fit=crop"
    }
  ];

  return (
    <section id="team" className="w-full bg-[#050505] py-24 px-6 md:px-12 flex items-center justify-center">
      <div className="container mx-auto max-w-7xl flex flex-col items-center">
        
        <h2 className="font-heading text-4xl md:text-5xl text-[#FFFFF0] uppercase tracking-widest mb-16 text-center">
          Meet the Stylists
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 w-full">
          {artists.map((artist) => (
            <div 
              key={artist.id} 
              onClick={() => setSelectedArtistId(selectedArtistId === artist.id ? null : artist.id)}
              className="border border-[#D4AF37]/40 p-4 relative group hover:border-[#D4AF37] transition-colors duration-300 bg-[#0a0a0a] cursor-pointer overflow-hidden"
            >
              <div className="w-full aspect-[3/4] relative overflow-hidden">
                <img 
                  src={artist.image} 
                  alt={artist.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
              </div>
              
              <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <div className="bg-[#050505]/80 backdrop-blur-sm inline-block px-6 py-2 border border-[#D4AF37]/50">
                  <span className="font-heading text-lg text-[#FFFFF0] uppercase tracking-widest">
                    {artist.name}
                  </span>
                </div>
              </div>

              {/* Bio Overlay */}
              <AnimatePresence>
                {selectedArtistId === artist.id && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-[#050505]/95 backdrop-blur-md p-8 flex flex-col justify-center items-center text-center z-20 border-[4px] border-[#D4AF37]/20"
                  >
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedArtistId(null);
                      }}
                      className="absolute top-6 right-6 text-[#D4AF37] hover:text-white transition-colors"
                    >
                      <X className="w-6 h-6" strokeWidth={1.5} />
                    </button>

                    <h3 className="font-heading text-2xl text-[#FFFFF0] uppercase tracking-widest mb-2">
                      {artist.name}
                    </h3>
                    <p className="font-sans text-[10px] text-[#D4AF37] tracking-[0.2em] uppercase mb-8">
                      {artist.role}
                    </p>
                    <p className="font-sans text-sm text-[#FFFFF0]/80 leading-relaxed font-light">
                      {artist.bio}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
