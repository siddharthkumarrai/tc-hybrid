import type { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  icon: LucideIcon;
  subItems: string[];
}

export type ProofMediaType = "video" | "image" | "placeholder";

export interface ProofItem {
  id: string;
  type: ProofMediaType;
  /** Full Cloudinary URL for video/image; unused for placeholders */
  src?: string;
  caption: string;
  category: string;
  /** True when no real asset exists yet — renders "Case Study Coming Soon" */
  comingSoon?: boolean;
}


export interface EditorSocial {
  label: string;
  url: string;
}

export interface Editor {
  id: string;
  name: string;
  role: string;
  photo: string;
  portfolioUrl: string;
  socials: EditorSocial[];
}