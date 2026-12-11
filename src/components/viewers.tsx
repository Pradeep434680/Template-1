"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Music2, Play } from "lucide-react";
import { usePlayback } from "./playback";
import type { AlbumGroup } from "./album";
import type { BookPage, Slide, SlideshowSettings } from "@/types/wedding";

const Flipbook = dynamic(() => import("./flipbook"), { ssr: false, loading: () => <p role="status">Opening the book…</p> });
const Slideshow = dynamic(() => import("./slideshow"), { ssr: false, loading: () => <p role="status">Preparing the slideshow…</p> });

export function BookLauncher({ pages, initials }: { pages: BookPage[]; initials: string }) {
  const [open, setOpen] = useState(false);
  return <>
    <button className="button button-primary" onClick={event => { event.currentTarget.focus(); setOpen(true); }}><BookOpen size={19} /> Open book</button>
    {open && <Flipbook pages={pages} initials={initials} onClose={() => setOpen(false)} />}
  </>;
}

export function SlideshowLauncher({ slides, settings }: { slides: Slide[]; settings: SlideshowSettings }) {
  const [open, setOpen] = useState(false);
  const { choose, start } = usePlayback();
  return <>
    <div className="launch-actions">
      <button className="button button-primary" onClick={event => { event.currentTarget.focus(); setOpen(true); }}><Play size={19} /> Start slideshow</button>
      {settings.song && <button className="button slideshow-music-entry" onClick={event => {
        event.currentTarget.focus();
        if (settings.song) choose(settings.song.src, false);
        start(true);
        setOpen(true);
      }}><Music2 size={18} /> Start with music</button>}
    </div>
    {open && <Slideshow slides={slides} settings={settings} onClose={() => setOpen(false)} />}
  </>;
}

const Gallery = dynamic(() => import("./album").then(module => module.Album), { ssr: false });

export function DeferredAlbum({ groups }: { groups: AlbumGroup[] }) {
  const [near, setNear] = useState(false);
  const target = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!target.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: "650px" });
    observer.observe(target.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={target}>
    {!near && <button type="button" className="button gallery-load" onClick={() => setNear(true)}>Browse photographs</button>}
    {near && <Gallery groups={groups} />}
    <noscript><p>Photographs and their captions are available in each wedding chapter.</p></noscript>
  </div>;
}
