"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { AudioLines, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import type { Song } from "@/types/wedding";

type Chapter = { id: string; title: string; song?: string };
type Preferences = { volume: number; muted: boolean; repeat: boolean; automatic: boolean; enabled: boolean };
const defaults: Preferences = { volume: 0.55, muted: false, repeat: false, automatic: true, enabled: true };

const Playback = createContext<{
  start: (explicit?: boolean) => void;
  choose: (src: string, manual?: boolean) => void;
  pauseVideos: () => void;
  active: string;
}>({ start: () => {}, choose: () => {}, pauseVideos: () => {}, active: "" });
export const usePlayback = () => useContext(Playback);

export function PlaybackProvider({ children, songs, chapters, automatic, progress, storageKey }: {
  children: ReactNode; songs: Song[]; chapters: Chapter[]; automatic: boolean; progress: boolean; storageKey: string;
}) {
  const player = useRef<HTMLAudioElement>(null);
  const activeVideo = useRef<HTMLVideoElement | null>(null);
  const resume = useRef(false);
  const unlocked = useRef(false);
  const animation = useRef(0);
  const source = useRef(songs[0]?.src);
  const [track, setTrack] = useState(songs[0]?.src);
  const [preferences, setPreferences] = useState(defaults);
  const settings = useRef(defaults);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("");
  const fraction = useRef(0);
  const progressBar = useRef<HTMLProgressElement>(null);
  const bindProgress = useCallback((node: HTMLProgressElement | null) => {
    progressBar.current = node;
    if (node) node.value = fraction.current;
  }, []);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) settings.current = { ...defaults, ...JSON.parse(saved) };
      } catch {}
      setPreferences(settings.current);
      if (player.current) {
        player.current.volume = settings.current.volume;
        player.current.muted = settings.current.muted;
        player.current.loop = settings.current.repeat;
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(animation.current);
    };
  }, [storageKey]);

  function update(patch: Partial<Preferences>) {
    const next = { ...settings.current, ...patch };
    settings.current = next;
    setPreferences(next);
    const audio = player.current;
    if (audio) {
      audio.volume = next.volume;
      audio.muted = next.muted;
      audio.loop = next.repeat;
    }
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch {}
  }

  const pauseVideos = useCallback(() => {
    document.querySelectorAll("video").forEach(video => video.pause());
  }, []);

  function start(explicit = false) {
    const audio = player.current;
    if (!audio || (!settings.current.enabled && !explicit)) return;
    if (explicit) {
      unlocked.current = true;
      update({ enabled: true });
      pauseVideos();
    }
    unlocked.current = true;
    setError(false);
    void audio.play().catch((reason: DOMException) => {
      if (reason.name !== "AbortError") setError(true);
    });
  }

  function stop() {
    resume.current = false;
    cancelAnimationFrame(animation.current);
    player.current?.pause();
    update({ enabled: false });
  }

  function choose(src: string, manual = true) {
    const audio = player.current;
    if (!audio || !songs.some(song => song.src === src)) return;
    if (manual) update({ automatic: false });
    cancelAnimationFrame(animation.current);
    if (source.current === src) {
      audio.volume = settings.current.volume;
      return;
    }
    const running = !audio.paused;
    const swap = () => {
      source.current = src;
      audio.src = src;
      setTrack(src);
      setTime(0);
      setDuration(0);
      setError(false);
    };
    if (manual || !running) {
      swap();
      audio.volume = settings.current.volume;
      if (running) start();
      return;
    }
    const began = performance.now();
    const originalVolume = audio.volume;
    let switched = false;
    const fade = (now: number) => {
      const elapsed = now - began;
      if (elapsed >= 280 && !switched) {
        switched = true;
        audio.volume = 0;
        swap();
        if (!activeVideo.current && unlocked.current && settings.current.enabled) start();
      }
      audio.volume = elapsed < 280 ? originalVolume * (1 - elapsed / 280) :
        settings.current.volume * Math.min(1, (elapsed - 280) / 420);
      if (elapsed < 700) animation.current = requestAnimationFrame(fade);
    };
    animation.current = requestAnimationFrame(fade);
  }

  useEffect(() => {
    const sections = chapters.flatMap(chapter => {
      const element = document.getElementById(chapter.id);
      return element ? [element] : [];
    });
    let pending = 0;
    let candidate = "";
    let frame = 0;
    const read = () => {
      const line = window.innerHeight * 0.37;
      const current = sections.find(section => {
        const box = section.getBoundingClientRect();
        return box.top <= line && box.bottom > line;
      });
      if (current && progress) {
        const box = current.getBoundingClientRect();
        fraction.current = Math.min(1, Math.max(0, (line - box.top) / box.height));
        if (progressBar.current) progressBar.current.value = fraction.current;
      }
      const id = current?.id ?? "";
      if (id === candidate) return;
      candidate = id;
      clearTimeout(pending);
      pending = window.setTimeout(() => setActive(id), 340);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    const observer = new IntersectionObserver(schedule, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
    if (progress) window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    read();
    return () => {
      observer.disconnect();
      clearTimeout(pending);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters, progress]);

  useEffect(() => {
    const song = chapters.find(chapter => chapter.id === active)?.song;
    if (!song || !automatic || !preferences.automatic || !unlocked.current) return;
    const frame = requestAnimationFrame(() => choose(song, false));
    return () => cancelAnimationFrame(frame);
    // Selection reads the current audio element and mutable preferences.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, automatic, chapters, preferences.automatic]);

  function coordinate(event: SyntheticEvent) {
    if (!(event.target instanceof HTMLVideoElement)) return;
    const video = event.target;
    if (!video.paused && !video.ended && !video.muted && video.volume > 0) {
      const audio = player.current;
      activeVideo.current = video;
      resume.current ||= Boolean(audio && !audio.paused);
      cancelAnimationFrame(animation.current);
      if (audio) {
        audio.pause();
        audio.volume = settings.current.volume;
      }
      document.querySelectorAll("video").forEach(other => {
        if (other !== video) other.pause();
      });
    } else if (activeVideo.current === video) {
      activeVideo.current = null;
      if (resume.current) {
        resume.current = false;
        start();
      }
    }
  }

  function adjacent(direction: number) {
    const index = songs.findIndex(song => song.src === source.current);
    return songs[(index + direction + songs.length) % songs.length]?.src;
  }

  const current = songs.find(song => song.src === track);
  const chapterIndex = chapters.findIndex(chapter => chapter.id === active);
  return <Playback.Provider value={{ start, choose, pauseVideos, active }}>
    {current && <audio ref={player} src={songs[0].src} preload="none" onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)} onError={() => setError(true)}
      onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
      onDurationChange={event => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
      onEnded={() => {
        const next = adjacent(1);
        if (next) {
          choose(next, false);
          start();
        }
      }} />}
    <div className="playback-shell" onPlayCapture={coordinate} onPauseCapture={coordinate} onEndedCapture={coordinate} onVolumeChangeCapture={coordinate}>
      {children}
      {progress && chapterIndex >= 0 && <aside className="chapter-progress" aria-label="Chapter progress">
        <a href="#chapters">{chapterIndex + 1} / {chapters.length} <span>{chapters[chapterIndex].title}</span></a>
        <progress ref={bindProgress} max={1} aria-label="Current chapter progress" />
      </aside>}
    </div>
    {current && <aside className="music-dock" aria-label="Background music" data-book-controls>
      {expanded && <div className="music-panel">
        <label>Playlist <select aria-label="Choose song" value={track} onChange={event => choose(event.target.value)}>
          {songs.map(song => <option key={song.src} value={song.src}>{song.title}</option>)}
        </select></label>
        <label className="volume-label">Seek <input type="range" min="0" max={duration || 1} step="0.1" value={Math.min(time, duration)} disabled={!duration}
          onChange={event => { if (player.current) player.current.currentTime = Number(event.target.value); }} /></label>
        <p className="track-time">{clock(time)} / {clock(duration)}</p>
        <div className="music-controls">
          <button aria-label="Previous song" onClick={() => { const src = adjacent(-1); if (src) choose(src); }}><SkipBack size={17} /></button>
          <button aria-label="Next song" onClick={() => { const src = adjacent(1); if (src) choose(src); }}><SkipForward size={17} /></button>
          <button aria-pressed={preferences.muted} onClick={() => update({ muted: !preferences.muted })}>{preferences.muted ? "Unmute" : "Mute"}</button>
          <button aria-pressed={preferences.repeat} onClick={() => update({ repeat: !preferences.repeat })}>Repeat</button>
        </div>
        <label className="volume-label">Volume <input type="range" min="0" max="1" step="0.05" value={preferences.volume} onChange={event => update({ volume: Number(event.target.value) })} /></label>
        {automatic && <label className="auto-music"><input type="checkbox" checked={preferences.automatic} onChange={event => update({ automatic: event.target.checked })} /> Follow chapters</label>}
        {error && <p role="status">This track could not be played.</p>}
      </div>}
      <div className="dock-toggle">
        <button aria-expanded={expanded} aria-label="Toggle music controls" onClick={() => setExpanded(!expanded)}><AudioLines size={19} /></button>
        <button aria-label={playing ? "Pause music" : "Play music"} title={playing ? (preferences.muted ? "Playing · Muted" : "Pause music") : "Music paused · Play"} onClick={() => playing ? stop() : start(true)}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
      </div>
    </aside>}
  </Playback.Provider>;
}

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function ChapterLink({ id, children }: { id: string; children: ReactNode }) {
  const { active } = usePlayback();
  return <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>{children}</a>;
}
