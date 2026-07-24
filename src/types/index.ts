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
