import type { WeddingConfig, WeddingEvent } from "@/types/wedding";
import { royalRajasthan } from "@/config/themes";

const samplePhoto = (name: string, alt: string) => ({ src: `/media/${name}.webp`, alt });
const cover = samplePhoto("couple/cover", "The couple together on their wedding day");
const chapters = [
  ["engagement", "Engagement", "editorial"], ["mehndi", "Mehndi", "scrapbook"],
  ["haldi", "Haldi", "scrapbook"], ["sangeet", "Sangeet", "video"],
  ["baraat", "Baraat", "cinematic"], ["varmala", "Varmala", "cinematic"],
  ["phere", "Saat Phere", "cinematic"], ["vidaai", "Vidaai", "emotional"],
  ["reception", "Reception", "editorial"],
] as const;

const ceremonies: WeddingEvent[] = chapters.map(([id, title, layout], index) => ({
  id, title, layout, enabled: false, order: index + 1, date: "", subtitle: "", description: "",
  cover: samplePhoto(`${id}/cover`, `${title} celebration`), photos: [],
  colors: { background: "#f5ebdd", ink: "#382820", accent: "#651d32" },
}));

export const wedding: WeddingConfig = {
  title: "Our Wedding Memory Book", subtitle: "A Journey to Forever", date: "", location: "",
  tagline: "The moments we will always remember", welcome: "Welcome to our wedding memories.",
  cover, closingPhoto: cover, theme: royalRajasthan, ceremonies, timeline: [],
  couple: {
    initials: "A & B", story: "",
    bride: { name: "Bride", firstName: "Bride", introduction: "", portrait: samplePhoto("couple/bride", "Portrait of the bride") },
    groom: { name: "Groom", firstName: "Groom", introduction: "", portrait: samplePhoto("couple/groom", "Portrait of the groom") },
    photos: [cover],
  },
  family: [], memories: [], songs: [], diary: [], closingMessage: "Thank you for sharing these memories with us.",
  seo: { index: false },
};
