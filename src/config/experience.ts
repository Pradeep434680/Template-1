import type { BookPage, WeddingConfig, WeddingEvent, WeddingFeatures } from "@/types/wedding";

export const defaultFeatures: WeddingFeatures = {
  opening: true, openingAnimation: true, backgroundMusic: true, ceremonyMusic: true,
  weddingTimeline: true, cinematicVideos: true, weddingReels: false, digitalFlipbook: true,
  memoryNotebook: true, photoGallery: true, cinematicSlideshow: true, decorativeAnimations: true,
  chapterProgress: true, sharing: true, closing: true, promises: true,
};

export function createBook(wedding: WeddingConfig, events: WeddingEvent[]): BookPage[] {
  if (wedding.bookPages) return wedding.bookPages;
  const { couple } = wedding;
  return [
    { id: "front", chapter: "Cover", title: wedding.title, date: wedding.date, photos: [wedding.cover], layout: "cover" },
    { id: "couple", chapter: "The couple", title: "The two of us", text: [couple.bride.introduction, couple.groom.introduction].join("\n\n"), photos: [couple.bride.portrait, couple.groom.portrait], layout: "story" },
    { id: "story", chapter: "Our story", title: "Our story", text: couple.story, photos: couple.photos.slice(0, 1), layout: "story" },
    ...events.flatMap((event): BookPage[] => {
      const photos = event.photos.filter(photo => photo.src !== event.cover.src);
      return [
        { id: event.id, chapter: event.title, title: event.title, date: event.date, text: event.description, photos: [event.cover], color: event.colors.background, layout: "chapter" },
        ...Array.from({ length: Math.ceil(photos.length / 4) }, (_, index): BookPage => {
          const group = photos.slice(index * 4, index * 4 + 4);
          return { id: `${event.id}-photos-${index}`, chapter: event.title, title: event.subtitle, date: event.date, photos: group, layout: group.length === 1 ? "photo" : group.length === 2 ? "pair" : "collage" };
        }),
      ];
    }),
    { id: "family", chapter: "Family", title: "The people who made our day beautiful", photos: wedding.family.slice(0, 4).map(member => member.photo), layout: "collage" },
    ...wedding.memories.map((memory, index): BookPage => ({ id: `note-${index}`, chapter: "Family", title: memory.title, text: memory.text, photos: memory.photo ? [memory.photo] : undefined, layout: "note" })),
    { id: "closing", chapter: "Closing", title: "And So, Forever Begins...", text: wedding.closingMessage, photos: [wedding.closingPhoto], layout: "closing" },
    { id: "back", chapter: "Back cover", title: couple.initials, text: wedding.closingQuote ?? wedding.tagline, layout: "cover" },
  ];
}
