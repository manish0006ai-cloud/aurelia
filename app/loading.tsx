export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center space-y-4">
        {/* Simple elegant loader */}
        <div className="w-16 h-[1px] bg-border overflow-hidden relative">
          <div className="absolute top-0 left-0 h-full w-full bg-primary animate-[luxury-loading_1.5s_ease-in-out_infinite]" />
        </div>
        <span className="font-sans text-xs tracking-[0.2em] uppercase text-primary/80">
          Loading Experience
        </span>
      </div>
    </div>
  );
}
