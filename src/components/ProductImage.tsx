"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

/**
 * Drop-in replacement for next/image that fades an image in once it has
 * actually finished loading, instead of letting it pop in mid-scroll —
 * the "text loaded, images still catching up" effect this replaces.
 */
export default function ProductImage({ className, priority, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...props}
      priority={priority}
      className={`${className ?? ""} transition-opacity duration-700 ease-out ${
        loaded || priority ? "opacity-100" : "opacity-0"
      }`}
      onLoad={(e) => {
        setLoaded(true);
        props.onLoad?.(e);
      }}
    />
  );
}
