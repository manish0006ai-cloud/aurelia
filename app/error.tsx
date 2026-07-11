"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service like Sentry
    console.error(error);
  }, [error]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center space-y-6">
      <h2 className="font-heading text-4xl text-primary">Something went wrong</h2>
      <p className="font-sans text-foreground/80 max-w-md text-center">
        An unexpected error has occurred in our digital experience. Our team has been notified.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-primary text-primary-foreground font-buttons rounded-full hover:opacity-90 transition-opacity"
      >
        Try Again
      </button>
    </div>
  );
}
