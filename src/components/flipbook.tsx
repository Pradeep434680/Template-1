"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import type { BookPage } from "@/types/wedding";
import { Photograph } from "./photo";
import { ViewerDialog } from "./viewer-dialog";

export default function Flipbook({ pages, initials, onClose }: { pages: BookPage[]; initials: string; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [spread, setSpread] = useState(true);
  const [direction, setDirection] = useState(1);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 760px) and (min-height: 520px)");
    const update = () => setSpread(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const last = pages.length - 1;
  const visibleIndex = spread && index > 0 && index < last ? index - (index + 1) % 2 : index;
  const second = spread && visibleIndex > 0 && visibleIndex + 1 < last;
  const visible = second ? [visibleIndex, visibleIndex + 1] : [visibleIndex];

  function openPage(target: number) {
    setDirection(target < visibleIndex ? -1 : 1);
    setIndex(Math.max(0, Math.min(last, target)));
  }

  function step(delta: number) {
    if (delta > 0) openPage(visibleIndex + visible.length);
    else openPage(visibleIndex - 1);
  }

  return <ViewerDialog title="Our Wedding Memory Book" onClose={onClose} onKeyDown={event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  }}>
    <div className="book-spread" data-spread={second} onTouchStart={event => { touch.current = event.changedTouches[0].clientX; }}
      onTouchEnd={event => {
        if (touch.current !== null) {
          const offset = event.changedTouches[0].clientX - touch.current;
          if (Math.abs(offset) > 55) step(offset < 0 ? 1 : -1);
        }
        touch.current = null;
      }}>
      {visible.map((pageIndex, side) => {
        const page = pages[pageIndex];
        if (!page) return null;
        return <article key={page.id} className={`book-leaf leaf-${page.layout}`} data-turn={direction} data-side={side} style={{ backgroundColor: page.color }}>
          <div className="leaf-content">
            {pageIndex === 0 && <p className="leaf-monogram">{initials}</p>}
            <p className="eyebrow">{page.date ?? page.chapter}</p>
            <h3>{page.title}</h3>
            {page.photos?.length ? <div className="leaf-photos">{page.photos.map((photo, photoIndex) => <figure key={`${photo.src}-${photoIndex}`}>
              <div className="leaf-image"><Photograph photo={photo} eager sizes="(max-width: 759px) 85vw, 42vw" /></div>
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>)}</div> : null}
            {page.text && <p className="leaf-text">{page.text}</p>}
          </div>
          <span className="leaf-number">{pageIndex + 1}</span>
        </article>;
      })}
      {visibleIndex > 0 && <button className="page-corner corner-previous" aria-label="Turn previous page corner" onClick={() => step(-1)}><ChevronLeft size={15} /></button>}
      {!visible.includes(last) && <button className="page-corner corner-next" aria-label="Turn next page corner" onClick={() => step(1)}><ChevronRight size={15} /></button>}
    </div>
    <nav className="viewer-controls" aria-label="Book controls">
      <button aria-label="First page" disabled={!visibleIndex} onClick={() => openPage(0)}><ChevronsLeft /></button>
      <button aria-label="Previous page" disabled={!visibleIndex} onClick={() => step(-1)}><ChevronLeft /></button>
      <span role="status">{visible.map(page => page + 1).join("–")} / {pages.length}</span>
      <button aria-label="Next page" disabled={visible.includes(last)} onClick={() => step(1)}><ChevronRight /></button>
      <button aria-label="Last page" disabled={visible.includes(last)} onClick={() => openPage(last)}><ChevronsRight /></button>
      <select aria-label="Book chapter" value={pages[visibleIndex]?.chapter} onChange={event => openPage(pages.findIndex(page => page.chapter === event.target.value))}>
        {[...new Set(pages.map(page => page.chapter))].map(chapter => <option key={chapter}>{chapter}</option>)}
      </select>
    </nav>
  </ViewerDialog>;
}
