export interface Photo {
  src: string;
  alt: string;
  caption?: string;
  position?: string;
  fullSrc?: string;
  variants?: { src: string; width: number }[];
  thumbnail?: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  src: string;
  poster: Photo;
  webm?: string;
  orientation?: "portrait" | "landscape";
  mutedPreview?: boolean;
}

export interface Song {
  title: string;
  src: string;
}

export interface Couple {
  bride: { name: string; firstName: string; introduction: string; portrait: Photo };
  groom: { name: string; firstName: string; introduction: string; portrait: Photo };
  initials: string;
  story: string;
  photos: Photo[];
}

export interface WeddingTheme {
  name: string;
  paper: string;
  ink: string;
  accent: string;
  gold: string;
  id?: "royal" | "romance" | "vintage";
  cream?: string;
  rose?: string;
  border?: string;
  display?: string;
  script?: string;
  body?: string;
  radius?: string;
  shadow?: string;
  divider?: "double" | "floral" | "stitched";
  photoStyle?: "edge" | "soft" | "print";
  openingStyle?: "fold" | "fade";
  animationLevel?: "minimal" | "standard" | "cinematic";
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  photo: Photo;
}

export interface FamilyMember {
  name: string;
  relationship: string;
  photo: Photo;
}

export interface Memory {
  title: string;
  text: string;
  photo?: Photo;
}

export interface WeddingEvent {
  id: string;
  order: number;
  time?: string;
  transition?: "soft" | "rise" | "zoom";
  composition?: "duet" | "triptych" | "cascade" | "polaroids" | "ribbon" | "portraits" | "comparison";
  quote?: string;
  enabled: boolean;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  cover: Photo;
  photos: Photo[];
  colors: { background: string; ink: string; accent: string };
  layout: "editorial" | "scrapbook" | "cinema" | "panorama" | "portrait" | "cinematic" | "video" | "emotional";
  decoration?: "petals" | "marigold" | "lights" | "henna" | "gold" | "diya" | "sparkles";
  videos?: Video[];
  music?: Song[];
  promises?: Memory[];
}

export interface WeddingConfig {
  title: string;
  date: string;
  location: string;
  subtitle: string;
  demo?: boolean;
  tagline: string;
  welcome: string;
  couple: Couple;
  cover: Photo;
  closingPhoto: Photo;
  timeline: TimelineEvent[];
  ceremonies: WeddingEvent[];
  family: FamilyMember[];
  memories: Memory[];
  closingMessage: string;
  songs: Song[];
  theme: WeddingTheme;
  features?: Partial<WeddingFeatures>;
  animationLevel?: "minimal" | "standard" | "cinematic";
  openingStyle?: "fold" | "fade";
  featuredPhotos?: Photo[];
  featuredVideos?: Video[];
  bookPages?: BookPage[];
  diary?: DiaryEntry[];
  slideshow?: SlideshowSettings;
  closingQuote?: string;
  sectionOrder?: StorySection[];
  hero?: { desktop?: Photo; mobile?: Photo; desktopPosition?: string; mobilePosition?: string };
  seo?: { title?: string; description?: string; socialTitle?: string; socialDescription?: string;
    socialPhoto?: Photo; favicon?: string; url?: string; index?: boolean };
}

export interface WeddingFeatures {
  opening: boolean;
  openingAnimation: boolean;
  backgroundMusic: boolean;
  ceremonyMusic: boolean;
  weddingTimeline: boolean;
  cinematicVideos: boolean;
  weddingReels: boolean;
  digitalFlipbook: boolean;
  memoryNotebook: boolean;
  photoGallery: boolean;
  cinematicSlideshow: boolean;
  decorativeAnimations: boolean;
  chapterProgress: boolean;
  sharing: boolean;
  closing: boolean;
  promises: boolean;
}

export interface BookPage {
  id: string;
  chapter: string;
  title: string;
  date?: string;
  text?: string;
  photos?: Photo[];
  color?: string;
  layout: "cover" | "photo" | "pair" | "collage" | "story" | "note" | "chapter" | "closing";
}

export interface DiaryEntry extends Memory {
  date: string;
  author: string;
  video?: Video;
  style?: "lined" | "letter" | "portrait" | "double";
  photos?: Photo[];
}

export interface Slide {
  photo: Photo;
  title: string;
}

export interface SlideshowSettings {
  slides?: Slide[];
  duration?: number;
  transition?: number;
  song?: Song;
  captions?: boolean;
  repeat?: boolean;
  progress?: boolean;
}

export type StorySection = "welcome" | "couple" | "timeline" | "ceremonies" | "family" |
  "notebook" | "book" | "gallery" | "films" | "slideshow" | "closing";
