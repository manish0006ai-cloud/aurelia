import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center space-y-6">
      <h2 className="font-heading text-6xl text-primary font-light">404</h2>
      <p className="font-sans text-foreground/80 text-lg uppercase tracking-[0.2em]">
        Page Not Found
      </p>
      <Link 
        href="/"
        className="mt-8 px-6 py-3 border border-border text-foreground font-buttons rounded-full hover:bg-surface transition-colors"
      >
        Return to Experience
      </Link>
    </div>
  );
}
