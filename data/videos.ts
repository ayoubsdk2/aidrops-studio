export const categories = [
  "All Ads",
  "Food & Restaurants",
  "Luxury & E-Commerce",
  "Real Estate & Spaces",
  "SaaS & Apps",
] as const;

export type Category = (typeof categories)[number];

export type VideoCategory = Exclude<Category, "All Ads">;

export type AspectRatio = "9:16" | "16:9";

export interface StudioVideo {
  id: string;
  title: string;
  client: string;
  category: VideoCategory;
  videoUrl: string;
  posterUrl: string;
  hookDescription: string;
  duration: string;
  aspectRatio: AspectRatio;
  platforms: string[];
  niche: string;
  accent: string;
}

export const videos: StudioVideo[] = [
  {
    id: "smash",
    title: "The First Bite",
    client: "SMASH & CO. Burgers",
    category: "Food & Restaurants",
    videoUrl: "/media/smash.mp4",
    posterUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=90",
    hookDescription:
      "An extreme close-up of a stacked burger pulls the viewer straight into the first bite.",
    duration: "00:08",
    aspectRatio: "9:16",
    platforms: ["TikTok", "Reels"],
    niche: "Fast-casual dining",
    accent: "#F97316",
  },
  {
    id: "veloura",
    title: "An Invisible Signature",
    client: "VELOURA Parfums",
    category: "Luxury & E-Commerce",
    videoUrl: "/media/veloura.mp4",
    posterUrl:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1600&q=90",
    hookDescription:
      "A slow macro reveal turns the fragrance bottle into an object of desire.",
    duration: "00:08",
    aspectRatio: "9:16",
    platforms: ["Reels", "Meta"],
    niche: "Luxury fragrance",
    accent: "#D4AD69",
  },
  {
    id: "aurelia",
    title: "A Different View",
    client: "AURELIA Estates",
    category: "Real Estate & Spaces",
    videoUrl: "/media/aurelia.mp4",
    posterUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90",
    hookDescription:
      "A cinematic architectural reveal opens with the lifestyle, not the listing.",
    duration: "00:08",
    aspectRatio: "9:16",
    platforms: ["Reels", "Meta"],
    niche: "Luxury real estate",
    accent: "#A7C4DA",
  },
  {
    id: "apex",
    title: "Find Your Flow",
    client: "APEX FLOW",
    category: "SaaS & Apps",
    videoUrl: "/media/apex.mp4",
    posterUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=90",
    hookDescription:
      "A rapid push into a performance dashboard puts the product outcome front and center.",
    duration: "00:08",
    aspectRatio: "9:16",
    platforms: ["TikTok", "Reels"],
    niche: "Productivity SaaS",
    accent: "#818CF8",
  },
];

export const showreels: Record<AspectRatio, StudioVideo> = {
  "9:16": {
    ...videos[0],
    id: "showreel-vertical",
    title: "The Vertical Cut",
    client: "AIDrops Studio",
    videoUrl: "/media/showreel-vertical.mp4",
    duration: "00:16",
    aspectRatio: "9:16",
  },

  "16:9": {
    ...videos[0],
    id: "showreel-wide",
    title: "The Cinema Cut",
    client: "AIDrops Studio",
    videoUrl: "/media/showreel-wide.mp4",
    duration: "00:16",
    aspectRatio: "16:9",
  },
};
