import type { ProofItem } from "@/types";

/*
 * All proof/portfolio assets live here — components only render this data.
 * Real assets from Cloudinary (cloud: lnklvbhg). Categories without real
 * work yet use comingSoon placeholders — never fabricate client names.
 */

const V = "https://res.cloudinary.com/lnklvbhg/video/upload";
const I = "https://res.cloudinary.com/lnklvbhg/image/upload";

export const proofItems: ProofItem[] = [
  // Short-form content
    {
    id: "shortform-4",
    type: "video",
    src: `${V}/v1785055821/1_ddusud.mp4`,
    caption: "Short-form Content",
    category: "Short-form",
  },
  {
    id: "shortform-6",
    type: "video",
    src: `${V}/v1785057141/3_xakrkp.mp4`,
    caption: "Short-form Content",
    category: "Short-form",
  },
  {
    id: "shortform-5",
    type: "video",
    src: `${V}/v1785056400/2_li2vtn.mp4`,
    caption: "Short-form Content",
    category: "Short-form",
  },
  {
    id: "shortform-1",
    type: "video",
    src: `${V}/v1784114305/short_form_1_u472p7.mp4`,
    caption: "Short-form Content",
    category: "Short-form",
  },
  {
    id: "shortform-2",
    type: "video",
    src: `${V}/v1784114295/1_qtc6cr.mp4`,
    caption: "Short-form Content",
    category: "Short-form",
  },
  {
    id: "shortform-3",
    type: "video",
    src: `${V}/v1784114290/2_alzrlz.mp4`,
    caption: "Short-form Content",
    category: "Short-form",
  },

  // Long-form / motion graphics
  {
    id: "longform-motion",
    type: "video",
    src: `${V}/v1784114281/long_form_motion_graphics_qiiqob.mp4`,
    caption: "Motion Graphics — Long-form",
    category: "Motion Graphics",
  },
  {
    id: "grow-udyog",
    type: "video",
    src: `${V}/v1784114272/Grow_udyog_typography_work_hcr2ir.mp4`,
    caption: "Grow Udyog — Typography Work",
    category: "Motion Graphics",
  },

    // 3D / Product videos
  {
    id: "arcelor-mittal",
    type: "video",
    src: `${V}/v1784114415/Arcelor_Mittal_Oceane_1_1b635e4998_urgjbf.mp4`,
    caption: "Arcelor Mittal — Product Visualization",
    category: "3D Production",
  },
  {
    id: "jk-maxx-pro-fix",
    type: "video",
    src: `${V}/v1784114393/JKMAXX_Pro_Fix_b801c51bfb_u2kmjr.mp4`,
    caption: "JK Maxx Pro Fix — Product Film",
    category: "3D Production",
  },
  {
    id: "hindware-element-plus",
    type: "video",
    src: `${V}/v1784114378/hindware_element_plus_design_box_666d9d16e2_utfyhf.mp4`,
    caption: "Hindware Element Plus",
    category: "3D Production",
  },

  // Graphic design
  {
    id: "graphic-43",
    type: "image",
    src: `${I}/v1784114313/43_v6bvj9.jpg`,
    caption: "Graphic Design",
    category: "Graphic Design",
  },
  {
    id: "adarsh-atta",
    type: "image",
    src: `${I}/v1784114313/Adarsh_Atta_j3yxid.jpg`,
    caption: "Adarsh Atta — Branding",
    category: "Graphic Design",
  },
  {
    id: "hindware-fabio",
    type: "image",
    src: `${I}/v1784114312/H_Indware_fabio_b10600fb95_my8ixt.jpg`,
    caption: "Hindware Fabio",
    category: "Graphic Design",
  },
  {
    id: "kohler-showering",
    type: "image",
    src: `${I}/v1784114311/kohler_showering_c011536431_wibudo.jpg`,
    caption: "Kohler Showering",
    category: "Graphic Design",
  },
  {
    id: "ayushman-bharat",
    type: "image",
    src: `${I}/v1784114311/Ayushman_Bharat_1464c71b4b_d8soy9.jpg`,
    caption: "Ayushman Bharat",
    category: "Graphic Design",
  },

  // Honest placeholders — no real work yet
  {
    id: "placeholder-web",
    type: "placeholder",
    caption: "Case Study Coming Soon",
    category: "Web Development",
    comingSoon: true,
  },
  {
    id: "placeholder-ai",
    type: "placeholder",
    caption: "Case Study Coming Soon",
    category: "AI Agents & Chatbots",
    comingSoon: true,
  },
  {
    id: "placeholder-uiux",
    type: "placeholder",
    caption: "Case Study Coming Soon",
    category: "UI/UX Design",
    comingSoon: true,
  },
];
