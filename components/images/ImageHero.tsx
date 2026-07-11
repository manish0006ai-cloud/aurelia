"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ImageHeroProps extends Omit<ImageProps, "alt"> {
  alt: string; // Force alt prop for accessibility
  containerClassName?: string;
}

export function ImageHero({
  src,
  alt,
  className,
  containerClassName,
  priority = false, // Set true for hero images above the fold
  ...props
}: ImageHeroProps) {
  const [isLoading, setLoading] = useState(true);

  return (
    <div className={cn("relative overflow-hidden w-full h-full bg-surface", containerClassName)}>
      <Image
        src={src}
        alt={alt}
        priority={priority}
        quality={90}
        fill
        className={cn(
          "object-cover duration-700 ease-in-out",
          isLoading ? "scale-105 blur-md grayscale" : "scale-100 blur-0 grayscale-0",
          className
        )}
        onLoad={() => setLoading(false)}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
        {...props}
      />
      {/* Optional luxury noise overlay could go here */}
    </div>
  );
}
