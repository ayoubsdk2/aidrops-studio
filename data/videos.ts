export const categories = [
  "All Ads",
  "Food & Restaurants",
  "Luxury & E-Commerce",
  "Beverages & FMCG",
] as const;

export type Category = (typeof categories)[number];

export type VideoCategory = Exclude<Category, "All Ads">;

export type AspectRatio = "9:16" | "16:9";

export interface StudioVideo {
  id: string;
  title: string;
  shortTitle: string;
  client: string;
  category: VideoCategory;
  videoUrl: string;
  posterUrl: string;
  hookDescription: string;
  description: string;
  duration: string;
  aspectRatio: AspectRatio;
  platforms: string[];
  niche: string;
  accent: string;
}

export const videos: StudioVideo[] = [
  {
    id: "smash-and-co",
    title: 'SMASH & CO. — "Too Good To Share"',
    shortTitle: "SMASH & CO.",
    client: "SMASH & CO.",
    category: "Food & Restaurants",
    videoUrl: "/videos/smash-and-co.mp4",
    posterUrl: "/videos/smash-and-co.jpg",
    hookDescription:
      "Macro burger reflection in a golden retriever's eye leading into a comedic pet heist",
    description:
      "A 30-second comedic storytelling commercial following a golden retriever waiting for his shot at a double-smash cheeseburger—only to get outsmarted by a cat before a bold red studio hero shot.",
    duration: "0:30",
    aspectRatio: "9:16",
    platforms: ["TikTok", "Reels", "Meta"],
    niche: "Food & Restaurants",
    accent: "#F97316",
  },
  {
    id: "velora",
    title: 'VELORA — "A Memory In Every Drop"',
    shortTitle: "VELORA",
    client: "VELORA Parfums",
    category: "Luxury & E-Commerce",
    videoUrl: "/videos/velora.mp4",
    posterUrl: "/videos/velora.jpg",
    hookDescription:
      "Suspended golden fragrance droplet refracting a romantic Parisian hotel encounter",
    description:
      "A 30-second luxury fragrance film tracing a couple's 10-year love story in Paris, blending golden liquid macro visuals, crimson rose petals, and an anniversary gift reveal.",
    duration: "0:30",
    aspectRatio: "9:16",
    platforms: ["Reels", "Meta", "TikTok"],
    niche: "Luxury Fragrance",
    accent: "#D4AD69",
  },
  {
    id: "volt",
    title: 'VOLT — "The World Can Wait"',
    shortTitle: "VOLT",
    client: "VOLT Beverages",
    category: "Beverages & FMCG",
    videoUrl: "/videos/volt.mp4",
    posterUrl: "/videos/volt.jpg",
    hookDescription:
      "Falling water droplet refracting a city plaza before a bullet-time freeze",
    description:
      "A 30-second high-energy beverage commercial where cracking open an ice-cold can of VOLT freezes a bustling city square in bullet-time—until another VOLT drinker walks through the stillness.",
    duration: "0:30",
    aspectRatio: "9:16",
    platforms: ["TikTok", "Reels", "YouTube Shorts"],
    niche: "Beverages & FMCG",
    accent: "#38BDF8",
  },
];

export const featuredHeroVideo: StudioVideo = videos[0];
