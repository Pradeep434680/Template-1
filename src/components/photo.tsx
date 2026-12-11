"use client";

import { useState, type CSSProperties } from "react";
import { Flower2 } from "lucide-react";
import type { Photo } from "@/types/wedding";

function sources(photo: Photo) {
  return photo.variants?.map(variant => `${variant.src} ${variant.width}w`).join(", ");
}

export function Photograph({ photo, mobile, mobilePosition, eager = false, sizes = "100vw" }: {
  photo: Photo; mobile?: Photo; mobilePosition?: string; eager?: boolean; sizes?: string;
}) {
  const [failedSource, setFailedSource] = useState<string>();
  const [fallbackOriginal, setFallbackOriginal] = useState(false);

  if (!photo.src || failedSource === photo.src) {
    return <div className="photo-fallback" role="img" aria-label={photo.alt}><Flower2 aria-hidden /></div>;
  }

  return <picture>
    {mobile?.src && !fallbackOriginal && <source media="(max-width: 760px)" srcSet={sources(mobile) || mobile.src} sizes={sizes} />}
    {/* Static, pre-generated variants keep art direction available without an image server. */}
    <img src={photo.src} srcSet={fallbackOriginal ? undefined : sources(photo)} sizes={sources(photo) ? sizes : undefined}
      alt={photo.alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
      style={{ "--photo-position": photo.position, "--mobile-position": mobilePosition ?? mobile?.position } as CSSProperties}
      onError={() => {
        if (!fallbackOriginal && (mobile?.src || photo.variants?.length)) setFallbackOriginal(true);
        else setFailedSource(photo.src);
      }} />
  </picture>;
}
