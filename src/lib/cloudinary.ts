/*
 * Cloudinary helpers. Assets currently referenced by full delivery URL in
 * data/proof-items.ts (cloud: lnklvbhg). Once assets are re-uploaded into the
 * tc-hybrid/ folder structure, switch to public IDs + next-cloudinary.
 */

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "lnklvbhg";

/** Append Cloudinary transformations to a full delivery URL. */
export function withTransform(url: string, transform: string): string {
  return url.replace("/upload/", `/upload/${transform}/`);
}

/** Poster frame for a Cloudinary video URL (first frame as jpg). */
export function videoPoster(videoUrl: string): string {
  return withTransform(videoUrl, "so_0").replace(/\.mp4$/, ".jpg");
}
