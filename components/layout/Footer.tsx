"use client";

export default function Footer() {
  return (
    <footer className="relative w-full bg-background border-t border-border/20 pt-24 pb-12 px-6">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        
        {/* Brand */}
        <div className="md:col-span-1 space-y-6">
          <h2 className="font-heading text-4xl font-light text-white flex items-baseline">
            Zen<span className="text-6xl text-primary font-normal leading-none ml-1 drop-shadow-[0_0_20px_rgba(212,175,55,0.8)]">X</span>
          </h2>
          <p className="font-sans text-sm text-foreground/80 leading-relaxed max-w-xs">
            A sanctuary for uncompromising beauty and absolute equilibrium.
          </p>
        </div>

        {/* Links */}
        <div className="space-y-6">
          <h4 className="font-sans text-[10px] uppercase tracking-widest text-primary/80">Menu</h4>
          <ul className="space-y-4">
            {[
              { label: "The Philosophy", id: "philosophy" },
              { label: "The Transformation", id: "transformation" },
              { label: "Craft & Services", id: "services" },
              { label: "Artisans", id: "artisans" }
            ].map((link) => (
              <li key={link.id}>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="font-sans text-sm text-foreground/80 hover:text-primary transition-colors text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div className="space-y-6">
          <h4 className="font-sans text-[10px] uppercase tracking-widest text-primary/80">Connect</h4>
          <ul className="space-y-4">
            {["Instagram", "Editorial", "Pinterest"].map((link) => (
              <li key={link}>
                <a href="#" className="font-sans text-sm text-foreground/80 hover:text-primary transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-1 space-y-6">
          <h4 className="font-sans text-[10px] uppercase tracking-widest text-primary/80">The Journal</h4>
          <p className="font-sans text-sm text-foreground/80">Subscribe for insights on architectural hair design and editorial beauty.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Email address"
              className="w-full bg-transparent border-b border-border/40 pb-2 font-sans text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <button className="absolute right-0 bottom-2 text-primary hover:text-white transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl w-full mx-auto mt-24 pt-8 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/80">
          © {new Date().getFullYear()} ZenX Salon. All Rights Reserved.
        </span>
        <div className="flex gap-6">
          <a href="#" className="font-sans text-[10px] uppercase tracking-widest text-foreground/80 hover:text-foreground/80 transition-colors">Privacy</a>
          <a href="#" className="font-sans text-[10px] uppercase tracking-widest text-foreground/80 hover:text-foreground/80 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
