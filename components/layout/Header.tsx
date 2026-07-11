import Link from "next/link";
import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6 h-24 flex items-center justify-between">
        <Link href="/" className="font-heading text-2xl font-light text-white flex items-baseline tracking-wide">
          ZEN<span className="text-4xl text-primary font-normal leading-none ml-[2px] drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]">X</span>
        </Link>
        <button className="p-2 text-white hover:text-primary transition-colors">
          <Menu className="w-6 h-6" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
