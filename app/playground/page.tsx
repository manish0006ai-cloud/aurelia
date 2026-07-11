import React from "react";

export default function Playground() {
  return (
    <div className="pt-32 pb-24 px-6 container mx-auto space-y-24">
      <header className="space-y-4">
        <p className="font-sans text-primary tracking-[0.2em] text-sm uppercase">Internal</p>
        <h1 className="font-heading text-5xl font-light">Design System Playground</h1>
      </header>

      {/* Typography */}
      <section className="space-y-8 border-t border-border pt-12">
        <h2 className="font-heading text-2xl text-foreground/80">Typography</h2>
        <div className="space-y-12">
          <div>
            <span className="text-xs text-foreground/80 mb-2 block font-sans">Heading 1 (Cormorant Garamond)</span>
            <h1 className="font-heading text-6xl md:text-8xl font-light">The Quick Brown Fox</h1>
          </div>
          <div>
            <span className="text-xs text-foreground/80 mb-2 block font-sans">Heading 2 (Cormorant Garamond)</span>
            <h2 className="font-heading text-4xl md:text-6xl font-light">The Quick Brown Fox</h2>
          </div>
          <div>
            <span className="text-xs text-foreground/80 mb-2 block font-sans">Body (Inter)</span>
            <p className="font-sans text-lg max-w-2xl text-foreground/80 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div>
            <span className="text-xs text-foreground/80 mb-2 block font-sans">Numbers (Space Grotesk)</span>
            <p className="font-numbers text-4xl font-light tracking-wider">01 23 45 67 89</p>
          </div>
        </div>
      </section>

      {/* Colors */}
      <section className="space-y-8 border-t border-border pt-12">
        <h2 className="font-heading text-2xl text-foreground/80">Colors</h2>
        <div className="flex flex-wrap gap-6">
          <div className="space-y-2">
            <div className="w-24 h-24 rounded-full bg-background border border-border"></div>
            <p className="text-xs font-sans text-center">Background</p>
          </div>
          <div className="space-y-2">
            <div className="w-24 h-24 rounded-full bg-surface border border-border"></div>
            <p className="text-xs font-sans text-center">Surface</p>
          </div>
          <div className="space-y-2">
            <div className="w-24 h-24 rounded-full bg-primary border border-border"></div>
            <p className="text-xs font-sans text-center">Primary</p>
          </div>
          <div className="space-y-2">
            <div className="w-24 h-24 rounded-full bg-secondary border border-border"></div>
            <p className="text-xs font-sans text-center">Secondary</p>
          </div>
          <div className="space-y-2">
            <div className="w-24 h-24 rounded-full bg-foreground border border-border"></div>
            <p className="text-xs font-sans text-center">Foreground</p>
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="space-y-8 border-t border-border pt-12">
        <h2 className="font-heading text-2xl text-foreground/80">Components</h2>
        <div className="flex flex-wrap gap-8 items-center">
          <button className="px-8 py-4 bg-primary text-primary-foreground font-buttons rounded-full hover:opacity-90 transition-opacity">
            Primary Button
          </button>
          <button className="px-8 py-4 bg-transparent border border-border text-foreground font-buttons rounded-full hover:bg-surface transition-colors">
            Secondary Button
          </button>
        </div>
        
        <div className="pt-8">
          <div className="w-full max-w-md p-8 glass rounded-[var(--radius-xl)] space-y-4">
            <h3 className="font-heading text-2xl">Glass Card</h3>
            <p className="font-sans text-foreground/90 text-sm">
              Used for floating structural elements with a frosted background.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
