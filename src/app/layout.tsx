import type { Metadata, Viewport } from "next";
import { wedding } from "@/config/wedding";
import { previewTheme } from "@/config/themes";
import { weddingUrl } from "@/config/site";
import "./globals.css";
import "./editorial.css";

const seo = wedding.seo;
const canonical = weddingUrl(wedding);
const title = seo?.title ?? wedding.title;
const description = seo?.description ?? wedding.tagline;
const social = seo?.socialPhoto ?? wedding.hero?.desktop ?? wedding.cover;
const socialTitle = seo?.socialTitle ?? title;
const socialDescription = seo?.socialDescription ?? description;
const socialImage = canonical && social.src ? new URL(social.src, canonical).href : undefined;

export const metadata: Metadata = {
  title, description,
  applicationName: wedding.subtitle,
  robots: { index: seo?.index === true, follow: seo?.index === true },
  alternates: canonical ? { canonical } : undefined,
  icons: { icon: seo?.favicon ?? "/icon.svg" },
  openGraph: { type: "website", title: socialTitle, description: socialDescription, url: canonical,
    images: socialImage ? [{ url: socialImage, alt: social.alt }] : undefined },
  twitter: { card: socialImage ? "summary_large_image" : "summary", title: socialTitle, description: socialDescription,
    images: socialImage ? [{ url: socialImage, alt: social.alt }] : undefined },
  other: { "wedding:couple": `${wedding.couple.groom.name} & ${wedding.couple.bride.name}`, "wedding:date": wedding.date },
};

export const viewport: Viewport = { themeColor: previewTheme(wedding.theme).paper, viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
