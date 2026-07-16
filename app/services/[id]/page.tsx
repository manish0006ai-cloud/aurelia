import { notFound } from "next/navigation";
import { servicesData } from "@/data/services";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ServicePage({ params }: { params: { id: string } }) {
  const service = servicesData.find((s) => s.id === params.id);

  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col bg-[#050505] min-h-screen">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative w-full h-[60vh] mt-24">
          <div className="absolute inset-0 bg-[#050505]/40 z-10" />
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
            <div className="mb-6">{service.icon}</div>
            <h1 className="font-heading text-5xl md:text-6xl text-[#D4AF37] tracking-widest uppercase mb-4">
              {service.title}
            </h1>
            <p className="font-sans text-[#FFFFF0]/80 tracking-[0.2em] uppercase text-sm max-w-xl">
              {service.description}
            </p>
          </div>
        </div>

        {/* Content Section */}
        <section className="container mx-auto max-w-3xl py-24 px-6 md:px-12 text-center">
          <h2 className="font-heading text-3xl text-[#FFFFF0] mb-12">The Experience</h2>
          
          <p className="font-sans text-lg text-[#FFFFF0]/80 leading-relaxed font-light mb-16">
            {service.fullDescription}
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link 
              href="/book"
              className="bg-[#D4AF37] text-[#050505] font-semibold text-sm tracking-widest uppercase px-10 py-4 hover:bg-[#F3E5AB] transition-colors w-full md:w-auto text-center"
            >
              Book Appointment
            </Link>
            <Link 
              href="/#services" 
              className="text-[#D4AF37] font-semibold text-sm tracking-widest uppercase px-10 py-4 border border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors flex items-center justify-center gap-2 w-full md:w-auto"
            >
              <ArrowLeft className="w-4 h-4" />
              All Services
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
