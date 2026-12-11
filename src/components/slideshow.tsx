"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Music2 } from "lucide-react";
import type { Slide, SlideshowSettings } from "@/types/wedding";
import { Photograph } from "./photo";
import { usePlayback } from "./playback";
import { ViewerDialog } from "./viewer-dialog";

export default function Slideshow({ slides, settings, onClose }: { slides: Slide[]; settings: SlideshowSettings; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const [running, setRunning] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const { start, choose } = usePlayback();
  const duration = Math.max(1, settings.duration ?? 5) * 1000;
  const repeat = settings.repeat ?? true;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setElapsed(value => Math.min(duration, value + 100)), 100);
    return () => clearInterval(timer);
  }, [duration, running]);

  useEffect(() => {
    if (elapsed < duration || !running) return;
    const frame = requestAnimationFrame(() => {
      if (index === slides.length - 1 && !repeat) {
        setRunning(false);
        return;
      }
      setOutgoing(index);
      setIndex((index + 1) % slides.length);
      setElapsed(0);
    });
    return () => cancelAnimationFrame(frame);
  }, [duration, elapsed, index, repeat, running, slides.length]);

  useEffect(() => {
    if (outgoing === null) return;
    const timer = window.setTimeout(() => setOutgoing(null), Math.max(0, settings.transition ?? 0.8) * 1000);
    return () => clearTimeout(timer);
  }, [outgoing, settings.transition]);

  function step(delta: number) {
    setOutgoing(index);
    setIndex((index + delta + slides.length) % slides.length);
    setElapsed(0);
  }

  const slide = slides[index];
  if (!slide) return null;
  return <ViewerDialog title="Relive Our Wedding" onClose={onClose} onKeyDown={event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") step(event.key === "ArrowRight" ? 1 : -1);
  }}>
    <div className="slideshow-frame" style={{ "--slide-transition": `${Math.max(0, settings.transition ?? 0.8)}s`, "--slide-duration": `${duration}ms` } as CSSProperties}>
      {outgoing !== null && slides[outgoing] && <div className="slideshow-photo slideshow-outgoing" key={outgoing} aria-hidden="true"><Photograph photo={slides[outgoing].photo} eager /></div>}
      <div className="slideshow-photo" key={index} data-running={running}><Photograph photo={slide.photo} eager /></div>
      <div className="slideshow-caption" aria-live="polite"><h3>{slide.title}</h3>{settings.captions !== false && slide.photo.caption && <p>{slide.photo.caption}</p>}</div>
    </div>
    {settings.progress !== false && <progress className="slide-progress" max={duration} value={elapsed} aria-label="Slide progress" />}
    <nav className="viewer-controls" aria-label="Slideshow controls">
      <button aria-label="Previous slide" onClick={() => step(-1)}><ChevronLeft /></button>
      <button aria-label={running ? "Pause slideshow" : "Play slideshow"} onClick={() => {
        if (!running && elapsed >= duration) { setIndex(0); setElapsed(0); }
        setRunning(!running);
      }}>{running ? <Pause /> : <Play />}</button>
      <button aria-label="Next slide" onClick={() => step(1)}><ChevronRight /></button>
      <span>{index + 1} / {slides.length}</span>
      {settings.song && <button aria-label="Play slideshow soundtrack" onClick={() => { if (settings.song) choose(settings.song.src, false); start(true); }}><Music2 /></button>}
    </nav>
  </ViewerDialog>;
}
