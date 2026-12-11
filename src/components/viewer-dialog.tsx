"use client";

import { usePlayback } from "./playback";
import { Maximize, Minimize, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from "react";

export function ViewerDialog({ children, title, onClose, onKeyDown }: {
  children: ReactNode; title: string; onClose: () => void; onKeyDown: (event: KeyboardEvent) => void;
}) {
  const { pauseVideos } = usePlayback();
  const dialog = useRef<HTMLDialogElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const element = dialog.current;
    const fullscreenTarget = surface.current;
    const trigger = document.activeElement;
    if (!element || !fullscreenTarget) return;
    pauseVideos();
    element.showModal();
    const changed = () => setFullscreen(document.fullscreenElement === fullscreenTarget);
    document.addEventListener("fullscreenchange", changed);
    const frame = requestAnimationFrame(() => setSupported(Boolean(document.fullscreenEnabled && fullscreenTarget.requestFullscreen)));
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("fullscreenchange", changed);
      if (document.fullscreenElement === fullscreenTarget) void document.exitFullscreen().catch(() => {});
      if (element.open) element.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [pauseVideos]);

  async function toggleFullscreen() {
    try {
      if (fullscreen) await document.exitFullscreen();
      else await surface.current?.requestFullscreen();
    } catch {}
  }

  return <dialog className="viewer-dialog" aria-label={title} ref={dialog} onCancel={event => { event.preventDefault(); onClose(); }}
    onKeyDown={event => {
      if (event.target instanceof HTMLElement && event.target.matches("input, select, textarea")) return;
      onKeyDown(event);
    }}>
    <div className="viewer-surface" ref={surface}>
    <header className="viewer-header">
      <h2>{title}</h2>
      <div>{supported && <button aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"} onClick={toggleFullscreen}>{fullscreen ? <Minimize /> : <Maximize />}</button>}
        <button aria-label={`Close ${title}`} onClick={onClose}><X /></button></div>
    </header>
    {children}
    </div>
  </dialog>;
}
