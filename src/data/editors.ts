import type { Editor } from "@/types";

/*
 * Real editors working with TC Hybrid — content only, components just render this.
 * Photos are hotlinked from each editor's own portfolio (Carrd) for now;
 * swap to Cloudinary (tc-hybrid/team/) once we have proper headshots.
 */

export const editors: Editor[] = [
  {
    id: "raj-shah",
    name: "Raj Shah",
    role: "Content Producer & Video Editor",
    photo: "https://rajshah.carrd.co/assets/images/image01.jpg?v=0174deb5",
    portfolioUrl: "https://rajshah.carrd.co/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/rajshaah_/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/rajshaah/" },
    ],
  },
  {
    id: "abhishek",
    name: "Abhishek",
    role: "Video Editor",
    photo: "https://abhishek02.carrd.co/assets/images/image01.jpg?v=d009cda2",
    portfolioUrl: "https://abhishek02.carrd.co/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/upsc_life_1212" },
      { label: "YouTube", url: "https://youtube.com/@thehindueditorials501" },
    ],
  },
];