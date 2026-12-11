"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { Video } from "@/types/wedding";
import { Photograph } from "./photo";

export function Film({ video, style = "card" }: { video: Video; style?: "card" | "wide" | "reel" }) {
  const [activated, setActivated] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const element = useRef<HTMLVideoElement>(null);
  const previewTarget = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    const target = element.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !target.ownerDocument.fullscreenElement && target.ownerDocument.pictureInPictureElement !== target) target.pause();
    }, { threshold: 0.08 });
    observer.observe(target);
    return () => { observer.disconnect(); target.pause(); };
  }, [activated, failed]);

  useEffect(() => {
    const target = previewTarget.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!video.mutedPreview || activated || failed || !target || connection?.saveData ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setPreview(entry.isIntersecting && entry.intersectionRatio >= 0.7), { threshold: [0, 0.7] });
    observer.observe(target);
    return () => observer.disconnect();
  }, [activated, failed, video.mutedPreview]);

  return <figure className={`film film-${style} film-${video.orientation ?? "landscape"}`}>
    <div className="film-screen" ref={previewTarget}>
      {activated && !failed
        ? <>
          <video ref={element} poster={video.poster.src} aria-label={video.title} controls playsInline autoPlay preload="metadata"
            onPlaying={() => setLoading(false)} onCanPlay={() => setLoading(false)} onWaiting={() => setLoading(true)}
            onError={() => { element.current?.pause(); setFailed(true); }}>
            {video.webm && <source src={video.webm} type="video/webm" />}
            <source src={video.src} type="video/mp4" onError={() => { element.current?.pause(); setFailed(true); }} />
          </video>
          {loading && <p className="film-loading" role="status">Loading film…</p>}
        </>
        : <>
          <Photograph photo={video.poster} sizes={style === "wide" ? "100vw" : "(max-width: 650px) 100vw, 430px"} />
          {preview && !failed && <video className="film-muted-preview" src={video.webm ?? video.src} muted autoPlay loop playsInline
            preload="none" aria-hidden tabIndex={-1} onError={() => setPreview(false)} />}
          {failed ? <p className="film-error" role="status">This film is unavailable.</p> :
            <button type="button" className="film-play" aria-label={`Play ${video.title}`} onClick={() => { setPreview(false); setLoading(true); setActivated(true); }}><Play size={24} fill="currentColor" /></button>}
        </>}
    </div>
    <figcaption><h3>{video.title}</h3><p>{video.description}</p></figcaption>
  </figure>;
}

export function Reels({ videos }: { videos: Video[] }) {
  const [index, setIndex] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  if (!videos.length) return null;
  const video = videos[index];

  function step(delta: number) {
    const player = container.current?.querySelector("video");
    if (player && !player.paused) {
      player.pause();
      player.dispatchEvent(new Event("pause"));
    }
    setIndex((index + delta + videos.length) % videos.length);
  }

  return <section className="reel-viewer" aria-label="Wedding reels" ref={container}>
    <h3>Wedding reels</h3>
    <Film key={video.id} video={video} style="reel" />
    <div className="viewer-controls">
      <button aria-label="Previous reel" disabled={videos.length < 2} onClick={() => step(-1)}><ChevronLeft /></button>
      <span role="status">{index + 1} / {videos.length}</span>
      <button aria-label="Next reel" disabled={videos.length < 2} onClick={() => step(1)}><ChevronRight /></button>
    </div>
  </section>;
}
