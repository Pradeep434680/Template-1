import type { WeddingTheme } from "../types/wedding";

export const royalRajasthan: WeddingTheme = {
  id: "royal", name: "Royal Rajasthan", paper: "#fff9ef", ink: "#382820",
  accent: "#651d32", gold: "#876634", cream: "#f5ebdd", rose: "#d6a0a5",
  border: "#b89a5e", radius: "0px", shadow: "0 12px 34px #3e211b24",
  divider: "double", photoStyle: "edge", openingStyle: "fold", animationLevel: "cinematic",
  display: '"Wedding Display", Georgia, serif', script: '"Wedding Display", Georgia, serif', body: "system-ui, sans-serif",
};

export const eternalRomance: WeddingTheme = {
  ...royalRajasthan, id: "romance", name: "Eternal Romance", paper: "#fff9f8", ink: "#482733",
  accent: "#803753", gold: "#89616b", cream: "#f5e6e8", rose: "#e1aab3", border: "#bd8899",
  radius: "24px", shadow: "0 14px 36px #74405224", divider: "floral", photoStyle: "soft",
  openingStyle: "fade", animationLevel: "standard",
};

export const vintageNotebook: WeddingTheme = {
  ...royalRajasthan, id: "vintage", name: "Vintage Memory Notebook", paper: "#f8efd9", ink: "#362d24",
  accent: "#40533b", gold: "#76552f", cream: "#ebe0c3", rose: "#b39783", border: "#a58b62",
  radius: "3px", shadow: "3px 8px 18px #56452c30", divider: "stitched", photoStyle: "print",
  display: 'Georgia, "Wedding Display", serif', body: "Georgia, serif",
  openingStyle: "fold", animationLevel: "minimal",
};

export function previewTheme(theme: WeddingTheme): WeddingTheme {
  if (process.env.NODE_ENV !== "development") return theme;
  const options = { royal: royalRajasthan, romance: eternalRomance, vintage: vintageNotebook };
  return Object.values(options).find(option => option.id === process.env.WEDDING_THEME_PREVIEW) ?? theme;
}
