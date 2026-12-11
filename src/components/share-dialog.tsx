"use client";

import { useEffect, useRef, useState } from "react";
import { Clipboard, Download, ExternalLink, Printer, Share2 } from "lucide-react";
import { ViewerDialog } from "./viewer-dialog";

export default function ShareDialog({ title, publicUrl, onClose }: { title: string; publicUrl?: string; onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const link = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [nativeShare, setNativeShare] = useState(false);
  const [url, setUrl] = useState(publicUrl ?? "");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!publicUrl) setUrl(window.location.origin + window.location.pathname);
      setNativeShare(typeof navigator.share === "function");
    });
    return () => cancelAnimationFrame(frame);
  }, [publicUrl]);

  useEffect(() => {
    if (!publicUrl) return;
    let current = true;
    async function encode() {
      try {
        const { toCanvas } = await import("qrcode");
        if (!canvas.current || !current) return;
        await toCanvas(canvas.current, publicUrl!, { margin: 4, scale: 9, errorCorrectionLevel: "M" });
        if (current) setReady(true);
      } catch {
        if (current) setQrFailed(true);
      }
    }
    void encode();
    return () => { current = false; };
  }, [publicUrl]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      link.current?.select();
      setStatus("Select and copy the highlighted link.");
    }
  }

  async function share() {
    try { await navigator.share({ title, url }); } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setStatus("Sharing is unavailable. You can copy the link instead.");
    }
  }

  function download() {
    canvas.current?.toBlob(blob => {
      if (!blob) return;
      const href = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.download = "wedding-memory-book-qr.png";
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(href), 1000);
    });
  }

  return <ViewerDialog title="Share Our Memories" onClose={onClose} onKeyDown={() => {}}>
    <div className="share-sheet">
      <p className="share-title">{title}</p>
      <label className="share-link">Wedding link<input ref={link} value={url} readOnly onFocus={event => event.target.select()} /></label>
      <div className="share-tools">
        <button className="button button-primary" onClick={copy}><Clipboard size={16} /> Copy link</button>
        {nativeShare && <button className="button share-secondary" onClick={share}><Share2 size={16} /> Share link</button>}
        {url && <a className="button share-secondary" href={`https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> WhatsApp</a>}
      </div>
      {publicUrl ? <div className="share-qr">
        <canvas ref={canvas} role="img" aria-label="QR code for the wedding website" hidden={!ready} />
        {qrFailed ? <p role="status">The QR code could not be generated.</p> : !ready && <p role="status">Preparing QR code…</p>}
        {ready && <div className="share-tools">
          <button className="button share-secondary" onClick={download}><Download size={16} /> Download QR</button>
          <button className="button share-secondary" onClick={() => window.print()}><Printer size={16} /> Print QR</button>
        </div>}
      </div> : <p className="share-qr-note">A print-ready QR code will be available when the permanent wedding address is set.</p>}
      <p className="share-status" role="status">{status}</p>
    </div>
  </ViewerDialog>;
}
