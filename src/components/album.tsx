"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Photo } from "@/types/wedding";
import { usePlayback } from "./playback";
import { Photograph } from "./photo";

export interface AlbumGroup {
  id: string;
  title: string;
  photos: Photo[];
}

export function Album({ groups }: { groups: AlbumGroup[] }) {
  const { pauseVideos } = usePlayback();
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const [layout, setLayout] = useState<"masonry" | "editorial">("masonry");
  const trigger = useRef<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const selected = filter === "all" ? groups.flatMap(group => group.photos) : groups.find(group => group.id === filter)?.photos ?? [];
  const photos = [...new Map(selected.map(photo => [photo.src, photo])).values()];
  const current = active === null ? undefined : photos[active];
  const count = photos.length;

  useEffect(() => {
    const element = dialog.current;
    if (!element || active === null || element.open) return;
    pauseVideos();
    element.showModal();
  }, [active, pauseVideos]);

  function step(delta: number) {
    setZoom(false);
    setActive(index => index === null || !count ? null : (index + delta + count) % count);
  }

  return <>
    <div className="album-layout"><label>Gallery layout <select value={layout} onChange={event => setLayout(event.target.value === "editorial" ? "editorial" : "masonry")}><option value="masonry">Masonry</option><option value="editorial">Editorial</option></select></label></div>
    <div className="album-filters" role="group" aria-label="Filter by ceremony">
      {[{ id: "all", title: "All photographs" }, ...groups].map(group => <button type="button" key={group.id}
        aria-pressed={filter === group.id} onClick={() => { setFilter(group.id); setActive(null); }}>{group.title}</button>)}
    </div>
    {count ? <div className={layout === "masonry" ? "masonry" : "gallery-editorial"}>
      {photos.map((photo, index) => <button type="button" className="album-photo" key={photo.src}
        aria-label={`Enlarge ${photo.alt}`} onClick={event => { trigger.current = event.currentTarget; setActive(index); }}>
        <Photograph photo={photo} sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 290px" />
        <span className="expand-icon"><Expand size={17} /></span>
      </button>)}
    </div> : <p className="empty-album">Photographs will appear here when they are added to the book.</p>}
    <dialog ref={dialog} className="lightbox" aria-label="Wedding photograph" onClose={() => { setActive(null); setZoom(false); trigger.current?.focus({ preventScroll: true }); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
      <button type="button" className="lightbox-close" aria-label="Close photograph" onClick={() => dialog.current?.close()}><X /></button>
      {current && <div className="lightbox-content" onTouchStart={event => { touch.current = event.changedTouches[0].clientX; }}
        onTouchEnd={event => {
          if (touch.current === null) return;
          const delta = event.changedTouches[0].clientX - touch.current;
          if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
          touch.current = null;
        }}>
        <div className="lightbox-image" data-zoom={zoom}><Photograph photo={current.fullSrc ? { ...current, src: current.fullSrc, variants: undefined } : current} eager /></div>
        <button className="lightbox-zoom" aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut /> : <ZoomIn />}</button>
        {count > 1 && <>
          <button type="button" className="lightbox-prev" aria-label="Previous photograph" onClick={() => step(-1)}><ChevronLeft /></button>
          <button type="button" className="lightbox-next" aria-label="Next photograph" onClick={() => step(1)}><ChevronRight /></button>
        </>}
        <p aria-live="polite">{current.caption ?? current.alt} <span>{(active ?? 0) + 1} / {count}</span></p>
        <div className="lightbox-thumbs" aria-label="Photograph thumbnails">
          {photos.slice(Math.max(0, Math.min((active ?? 0) - 2, count - 5)), Math.max(0, Math.min((active ?? 0) - 2, count - 5)) + 5).map(photo => {
            const index = photos.indexOf(photo);
            return <button key={photo.src} className="thumb" aria-current={index === active ? "true" : undefined} aria-label={`Photograph ${index + 1}`}
              onClick={() => { setZoom(false); setActive(index); }}><Photograph photo={photo.thumbnail ? { ...photo, src: photo.thumbnail, variants: undefined } : photo} sizes="52px" /></button>;
          })}
        </div>
      </div>}
    </dialog>
  </>;
}

