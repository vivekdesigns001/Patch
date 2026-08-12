"use client";

import Image, { ImageProps } from "next/image";
import { BLUR } from "./blurData";

/**
 * Wrapper around next/image for the product photography.
 *
 * Two deliberate differences from the default behavior:
 *
 * 1. `loading="eager"` — next/image lazy-loads by default and only starts
 *    fetching once an image is nearly in view. On a scroll-driven page
 *    that reads as "images arrive late": you reach a section and wait.
 *    The whole photo set is ~2.2MB, and the Preloader already holds the
 *    page until `window.load`, so fetching them up front means every
 *    section is ready the moment the loader lifts.
 *
 * 2. A real blur placeholder (a ~750-byte inline preview of the actual
 *    photo) so an image box is never empty — even on a cold cache or a
 *    slow connection, you see the composition immediately and it sharpens
 *    in, rather than staring at a blank panel.
 */
export default function ProductImage({
  priority,
  src,
  alt,
  ...props
}: ImageProps) {
  const key =
    typeof src === "string"
      ? src.split("/").pop()?.replace(/\.(jpg|png|webp)$/, "") ?? ""
      : "";
  const blurDataURL = BLUR[key];

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      priority={priority}
      loading={priority ? undefined : "eager"}
      {...(blurDataURL ? { placeholder: "blur" as const, blurDataURL } : {})}
    />
  );
}
