"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUp, BookOpen, ChevronDown, Flower2, Share2 } from "lucide-react";
import type { Photo, WeddingFeatures } from "@/types/wedding";
import { usePlayback } from "./playback";
import { Photograph } from "./photo";

const ShareDialog = dynamic(() => import("./share-dialog"), { ssr: false, loading: () => <p role="status">Preparing sharing…</p> });

export function Experience({ children, cover, initials, names, subtitle, date, location, hasMusic, chapters, features, openingStyle }: {
  children: ReactNode; cover: Photo; initials: string; names: [string, string]; subtitle: string; date: string;
  location: string; hasMusic: boolean; chapters: { id: string; title: string }[]; features: WeddingFeatures;
  openingStyle: "fold" | "fade";
}) {
  const [entered, setEntered] = useState(!features.opening);
  const [exiting, setExiting] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const content = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const mainFocus = useRef<HTMLAnchorElement>(null);
  const { start, active } = usePlayback();
  const sessionKey = `wedding-open:${date}:${names.join("|")}`;

  useEffect(() => {
    const target = document.getElementById(decodeURIComponentSafe(window.location.hash.slice(1)));
    let alreadyOpened = false;
    try { alreadyOpened = sessionStorage.getItem(sessionKey) === "yes"; } catch {}
    if (!target && !alreadyOpened) return;
    let scrollFrame = 0;
    const frame = requestAnimationFrame(() => {
      setEntered(true);
      if (target) scrollFrame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    });
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(scrollFrame); };
  }, [sessionKey]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const root = content.current;
    if (!root) return;
    const recover = (image: HTMLImageElement) => {
      const picture = image.closest<HTMLPictureElement>("picture[data-story-photo]");
      if (!picture || picture.dataset.failed) return;
      const alternatives = picture.querySelectorAll("source[srcset]");
      if (image.srcset || alternatives.length) {
        alternatives.forEach(source => source.removeAttribute("srcset"));
        image.removeAttribute("srcset");
        return;
      }
      picture.dataset.failed = "true";
    };
    const onError = (event: Event) => {
      if (event.target instanceof HTMLImageElement) recover(event.target);
    };
    root.addEventListener("error", onError, true);
    root.querySelectorAll<HTMLImageElement>("picture[data-story-photo] img").forEach(image => {
      if (image.complete && image.currentSrc && image.naturalWidth === 0) recover(image);
    });
    return () => root.removeEventListener("error", onError, true);
  }, []);

  function open(withMusic: boolean, immediately = false) {
    if (exiting) return;
    try { sessionStorage.setItem(sessionKey, "yes"); } catch {}
    if (withMusic) start();
    setEntered(true);
    if (!immediately && features.openingAnimation && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setExiting(true);
      timer.current = window.setTimeout(() => setExiting(false), 540);
    }
    requestAnimationFrame(() => mainFocus.current?.focus({ preventScroll: true }));
  }

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <>
      <noscript><style>{".book .opening, .book .music-dock, .book .launch-actions, .book #memory-book, .book #relive, .book .gallery-load, .book .site-header a[href='#memory-book'] { display:none!important } .book .experience-content[data-locked] { display:block!important }"}</style></noscript>
      {(!entered || exiting) && <main inert={exiting} className={`opening opening-${openingStyle}`} data-exiting={exiting} aria-labelledby="cover-title">
          <div className="opening-paper">
            <div className="opening-frame" aria-hidden><i /><i /><i /><i /></div>
            <div className="opening-copy">
              <div className="monogram"><span>{initials}</span></div>
              <p className="eyebrow">The wedding memory book</p>
              <h1 id="cover-title">{names[0]} <em>&amp;</em> {names[1]}</h1>
              <p className="opening-subtitle">{subtitle}</p>
              <div className="ornament" aria-hidden><Flower2 size={19} strokeWidth={1.15} /></div>
              <p className="opening-date tabular-nums">{date}</p>
              <button type="button" className="button button-primary" onClick={() => open(hasMusic)}>
                Watch Your Memories <ArrowDownRight size={17} />
              </button>
              <div className="entry-options">
                {hasMusic && <button type="button" className="quiet-button" onClick={() => open(false)}>Open without music</button>}
                <button type="button" className="quiet-button" onClick={() => open(false, true)}>Skip opening</button>
              </div>
            </div>
          </div>
          <div className="opening-visual">
            <Photograph photo={cover} eager sizes="(max-width: 760px) 124vw, 57vw" />
            <div className="visual-frame" aria-hidden />
            <span className="visual-caption"><span /> {location}</span>
          </div>
      </main>}
      <div className="experience-content" ref={content} data-locked={!entered || undefined}>
        <a className="skip-link" href="#beginning">Skip to memories</a>
        <header className="site-header">
          <a href="#beginning" ref={mainFocus} className="brand"><Flower2 size={19} strokeWidth={1.4} /> {initials}</a>
          <nav aria-label="Memory book">
            {features.weddingTimeline && <a className="desktop-link" href="#story">Our story</a>}
            {chapters.length > 0 && <details ref={menu} className="chapter-menu" onKeyDown={e => {
              if (e.key === "Escape" && menu.current?.open) {
                closeMenu();
                menu.current.querySelector("summary")?.focus();
              }
            }}>
              <summary><BookOpen size={16} /> <span className="header-chapter">{chapters.find(chapter => chapter.id === active)?.title ?? "Chapters"}</span> <ChevronDown size={14} /></summary>
              <div className="chapter-popover">
                <a href="#chapters" onClick={closeMenu}>All chapters</a>
                {chapters.map(chapter => <a key={chapter.id} href={`#${chapter.id}`} onClick={closeMenu} aria-current={active === chapter.id ? "location" : undefined}>{chapter.title}</a>)}
              </div>
            </details>}
            {features.photoGallery && <a href="#album">Album</a>}{features.digitalFlipbook && <a href="#memory-book">Book</a>}
          </nav>

        </header>
        {children}
      </div>
    </>
  );
}

function decodeURIComponentSafe(hash: string) {
  try { return decodeURIComponent(hash); } catch { return hash; }
}

export function ClosingActions({ title, features, publicUrl }: { title: string; features: WeddingFeatures; publicUrl?: string }) {
  const [sharing, setSharing] = useState(false);
  return <div className="closing-actions">
    {features.cinematicSlideshow && <a className="button button-outline" href="#relive">Relive Our Wedding</a>}
    {features.digitalFlipbook && <a className="button button-outline" href="#memory-book">Open Our Album</a>}
    {features.sharing && <button className="button button-primary" type="button" onClick={event => { event.currentTarget.focus(); setSharing(true); }}><Share2 size={16} /> Share Our Memories</button>}
    <a className="closing-back" href="#beginning"><ArrowUp size={16} /> Return to Beginning</a>
    {sharing && <ShareDialog title={title} publicUrl={publicUrl} onClose={() => setSharing(false)} />}
  </div>;
}
