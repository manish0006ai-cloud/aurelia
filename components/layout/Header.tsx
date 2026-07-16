import Link from "next/link";
import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-[#262626] bg-[#050505]/90 backdrop-blur-md">
      <div className="container mx-auto px-6 h-24 flex items-center justify-between">
        <Link 
          href="/" 
          className="font-heading text-3xl text-[#D4AF37] tracking-widest uppercase"
          style={{ textShadow: '0 0 10px #D4AF37, 0 0 20px #D4AF37, 0 0 40px rgba(212, 175, 55, 0.6)' }}
        >
          AURÉLIA
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#services" className="text-sm tracking-[0.2em] text-[#FFFFF0] hover:text-[#D4AF37] transition-colors uppercase">
            Services
          </Link>
          <Link href="/gallery" className="text-sm tracking-[0.2em] text-[#FFFFF0] hover:text-[#D4AF37] transition-colors uppercase">
            Gallery
          </Link>
          <Link href="/#team" className="text-sm tracking-[0.2em] text-[#FFFFF0] hover:text-[#D4AF37] transition-colors uppercase">
            Team
          </Link>
          <Link href="/book" className="text-sm tracking-[0.2em] text-[#FFFFF0] hover:text-[#D4AF37] transition-colors uppercase">
            Book Now
          </Link>
          <Link href="/#contact" className="text-sm tracking-[0.2em] text-[#FFFFF0] hover:text-[#D4AF37] transition-colors uppercase">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/book" className="hidden md:block bg-[#D4AF37] text-[#050505] font-semibold text-sm tracking-widest uppercase px-6 py-3 hover:bg-[#F3E5AB] transition-colors">
            Book Now
          </Link>
          <button className="p-2 md:hidden text-white hover:text-primary transition-colors">
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
