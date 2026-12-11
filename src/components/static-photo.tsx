import type { CSSProperties } from "react";
import type { Photo } from "@/types/wedding";

function variantSources(photo: Photo) {
  return photo.variants?.map(item => `${item.src} ${item.width}w`).join(", ");
}

export function StaticPhoto({ photo, mobile, mobilePosition, eager = false, sizes = "100vw" }: {
  photo: Photo; mobile?: Photo; mobilePosition?: string; eager?: boolean; sizes?: string;
}) {
  const variants = variantSources(photo);
  return <>
    {photo.src && <picture data-story-photo>
      {mobile?.src && <source media="(max-width: 760px)" srcSet={variantSources(mobile) || mobile.src} sizes={sizes} />}
      <img src={photo.src} srcSet={variants} sizes={variants ? sizes : undefined} alt={photo.alt}
        loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
        style={{ "--photo-position": photo.position, "--mobile-position": mobilePosition ?? mobile?.position } as CSSProperties} />
    </picture>}
    <div className="photo-fallback story-photo-fallback" data-no-photo={!photo.src || undefined} aria-hidden="true" />
    {!photo.src && <span className="sr-only">{photo.alt}</span>}
  </>;
}
