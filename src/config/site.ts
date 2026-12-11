import type { WeddingConfig } from "../types/wedding";

export function productionWeddingUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return undefined;
    if (url.hostname.endsWith(".localhost") || url.hostname === "localhost" ||
      url.hostname === "127.0.0.1" || url.hostname === "[::1]" || !url.hostname.includes(".")) return undefined;
    return url.href;
  } catch {
    return undefined;
  }
}

export function weddingUrl(wedding: WeddingConfig) {
  return productionWeddingUrl(process.env.WEDDING_PUBLIC_URL || wedding.seo?.url);
}
