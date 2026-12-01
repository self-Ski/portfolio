export type Category = "All" | "Dealership Accelerator" | "Brand Work" | "AI-Native" | "WhipSkiMaroc" | "Motion Graphics & 3D";

export interface WorkItem {
  title: string;
  subtitle?: string;
  categories: Category[];
  context: string;
  views?: string;
  thumbnail: string;
  videoUrl?: string;
  vertical?: boolean;
  previewUrl?: string;
  /** The actual video frame ratio, used to crop previews without player bars. */
  previewAspect?: number;
}

function getYouTubeId(videoUrl?: string): string | null {
  if (!videoUrl) return null;
  const ytMatch = videoUrl.match(/youtube\.com\/embed\/([^?&]+)/);
  return ytMatch ? ytMatch[1] : null;
}

const LOCAL_THUMBNAILS = new Set([
  "/thumbnails/carvertical.jpg",
  "/thumbnails/glovo.jpg",
  "/thumbnails/iphone_20_ultra.jpg",
  "/thumbnails/Jumia.jpg",
  "/thumbnails/naviguide.jpg",
  "/thumbnails/5m_whipski.jpg",
]);

export function getThumbnailSrc(item: { thumbnail: string; videoUrl?: string }): string {
  if (item.thumbnail.startsWith("https://www.editbay.ma/")) return item.thumbnail;
  if (LOCAL_THUMBNAILS.has(item.thumbnail)) return item.thumbnail;
  const ytId = getYouTubeId(item.videoUrl);
  if (ytId) return `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
  return item.thumbnail;
}

function short(id: string, title: string, context: string, category: Category, aspect = 9 / 16): WorkItem {
  return { title, context, categories: [category], thumbnail: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`, videoUrl: `https://www.youtube.com/embed/${id}?rel=0`, vertical: true, previewAspect: aspect };
}

// IDs are unique even when a source filename was reused for another cut.
export const dealershipAds: WorkItem[] = [
  short("dN8ZGpF8zkc", "Dealer testimonials", "Testimonial compilation edited for Dealership Accelerator.", "Dealership Accelerator"),
  short("BgxjmlfTsj0", "Keep bike leads warm", "Interview ad edited for Dealership Accelerator.", "Dealership Accelerator"),
  short("nFKAXa7ymsc", "Dealer check-in", "Check-in interview edited into a direct-response ad for Dealership Accelerator.", "Dealership Accelerator"),
  short("bZPWz9ZB0UI", "Untouched leads", "Lead follow-up ad edited for Dealership Accelerator.", "Dealership Accelerator"),
  short("XQqikPdnNjQ", "Three problems in automotive", "Keenan explains three problems in automotive. Edited for Dealership Accelerator.", "Dealership Accelerator"),
  short("1ck7YgOoHwM", "Why dealerships need AI", "Dealer results ad edited for Dealership Accelerator.", "Dealership Accelerator"),
  short("a2tko6HimJw", "Viral AI, serious money", "UGC-style ad edited for Dealership Accelerator.", "Dealership Accelerator"),
  short("wzRAfaCbx3Y", "Stop choosing between buyers", "Square ad edited for Dealership Accelerator. The full player keeps the original square framing.", "Dealership Accelerator", 1),
];

export const brandUploads: WorkItem[] = [
  short("poiRt7sBlXE", "Qinnovation Product Ad", "Product ad editing for Qinnovation.", "Brand Work"),
  { ...short("kC69hRdf33U", "Verena Perfume Ad", "Perfume ad editing for Verena.", "Brand Work"), previewUrl: "https://www.editbay.ma/videos/verena-perfume-ad-1.mp4", thumbnail: "https://www.editbay.ma/videos/posters/verena-perfume-ad-1.webp" },
  short("G-pOGvtfNJM", "TODA Clothing Ad", "Short-form clothing ad for TODA.", "Brand Work"),
  short("OsIEA6bJPKI", "The M Center Ad", "Short-form brand ad for The M Center.", "Brand Work"),
  { ...short("cwApmVzC6ls", "Healthy Reel", "Short-form editing for Healthy.", "Brand Work"), previewUrl: "https://www.editbay.ma/videos/healthy-3.mp4" },
];

export const workArchive: WorkItem[] = [
  ...dealershipAds,
  ...brandUploads,
  // Row 1: Al Marssa (col1), Hanoverian (col2), Jumia (col3)
  {
    title: "Al Marssa Restaurant Ad",
    previewUrl: "https://www.editbay.ma/videos/almarsa-girls-interview.mp4",
    categories: ["Brand Work"],
    context: "Edited and color graded for KSTM agency. Restaurant ad for Al Marssa.",
    thumbnail: "https://www.editbay.ma/videos/posters/almarsa-girls-interview.webp",
    videoUrl: "https://www.editbay.ma/videos/almarsa-girls-interview.mp4",
    vertical: true,
  },
  {
    title: "Hanoverian Ad",
    previewUrl: "https://www.editbay.ma/videos/hanoverian-3-cake-blurred.mp4",
    categories: ["Brand Work"],
    context: "Short-form ad. Edited in DaVinci Resolve.",
    thumbnail: "https://www.editbay.ma/videos/posters/hanoverian-3-cake-blurred.webp",
    videoUrl: "https://www.youtube.com/embed/KOd6Suw8liQ?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Jumia 3D Motion Graphics",
    previewUrl: "https://www.editbay.ma/videos/jumia-ad.mp4",
    categories: ["Motion Graphics & 3D"],
    context: "3D UI animations for Jumia. Built in Fusion.",
    thumbnail: "/thumbnails/Jumia.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7434972409256009729?compact=1",
  },
  // Row 2: Glovo (col1), iPhone 20 Ultra (col2), Garmin (col3)
  {
    title: "Glovo Motion Graphics",
    previewUrl: "/previews/glovo.mp4",
    categories: ["Motion Graphics & 3D"],
    context: "Motion graphics for Glovo. 2D animation in Fusion.",
    thumbnail: "/thumbnails/glovo.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7412511103051759616?compact=1",
  },
  {
    title: "iPhone 20 Ultra Motion Graphics",
    previewUrl: "https://www.editbay.ma/videos/iphone-20-ultra.mp4",
    subtitle: "Spec / parody - motion graphics showcase",
    categories: ["Motion Graphics & 3D"],
    context: "3D product concept. Modeled and animated in Fusion.",
    thumbnail: "/thumbnails/iphone_20_ultra.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7373839948182917120?compact=1",
  },
  {
    title: "Garmin Qatar Campaign Reel",
    previewUrl: "https://www.editbay.ma/videos/garmin-venu-x.mp4",
    categories: ["Brand Work"],
    context: "Edited for Garmin Qatar's Instagram. Ran as a paid Meta ad.",
    thumbnail: "https://www.editbay.ma/videos/posters/garmin-venu-x.webp",
    videoUrl: "https://www.youtube.com/embed/ayTs9GSkH0U?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  // Row 3: NaviGuide (col1), SkillCapped (col2), Fully Generated AI (col3)
  {
    title: "NaviGuide App Ad",
    previewUrl: "https://www.editbay.ma/videos/naviguide.mp4",
    categories: ["Brand Work"],
    context: "Short-form ad for NaviGuide. Edited in DaVinci Resolve.",
    thumbnail: "https://www.editbay.ma/videos/posters/naviguide.webp",
    videoUrl: "https://www.youtube.com/embed/K2SV4qD4j4U?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "SkillCapped Script & Content Strategy",
    categories: ["Brand Work"],
    context: "Wrote the script. SkillCapped, 500K+ subscribers.",
    views: "200K+ views",
    thumbnail: "/thumbnails/skillcapped.jpg",
    videoUrl: "https://www.youtube.com/embed/2ohuCKrk_yM?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "AI-Native Sample - Higgsfield",
    categories: ["AI-Native"],
    context: "UGC-style AI character generation. Created with Higgsfield, then edited into a short video sample.",
    thumbnail: "/thumbnails/ai-lifestyle.jpg",
    videoUrl: "https://www.youtube.com/embed/UUsMPv-Z4ac?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  // Row 4: WhipSkiMaroc Motion Graphics (col1), Carvertical (col2), Mayfair (col3)
  {
    title: "WhipSkiMaroc Motion Graphics",
    categories: ["WhipSkiMaroc", "Motion Graphics & 3D"],
    context: "Fusion animation for WhipSkiMaroc YouTube. 360K+ views.",
    views: "360K+ views",
    thumbnail: "/thumbnails/whipski-motion.jpg",
    videoUrl: "https://www.youtube.com/embed/X-l0LB6qY48?modestbranding=1&rel=0&controls=1&showinfo=0",
  },
  {
    title: "Carvertical Ad Spot",
    categories: ["Brand Work", "WhipSkiMaroc"],
    context: "Edited for Carvertical via WhipSkiMaroc. ~1M organic views.",
    views: "~1M views",
    thumbnail: "/thumbnails/carvertical.jpg",
    videoUrl: "https://www.instagram.com/reel/DKKD5zWImeO/embed",
    vertical: true,
  },
  {
    title: "Mayfair Ad",
    categories: ["Brand Work"],
    context: "Main editor for Mayfair. Color graded in DaVinci Resolve.",
    thumbnail: "/thumbnails/mayfair.jpg",
    videoUrl: "https://www.youtube.com/embed/-6nBUsHj6Bg?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Car Reveal Vlog",
    categories: ["Brand Work"],
    context: "Edited for a 350K+ subscriber channel.",
    thumbnail: "/thumbnails/car-reveal-vlog.jpg",
    videoUrl: "https://www.youtube.com/embed/b0BC9QKJLx8?modestbranding=1&rel=0&controls=1&showinfo=0",
  },
  // Row 5: WhipSkiMaroc Short (col1)
  {
    title: "WhipSkiMaroc Short",
    categories: ["WhipSkiMaroc"],
    context: "Shot and edited for WhipSkiMaroc. 2.3M+ views.",
    views: "2.3M+ views",
    thumbnail: "/thumbnails/whipski-short.jpg",
    videoUrl: "https://www.youtube.com/embed/fHfJXEMEej8?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "WhipSkiMaroc - 5M+ Views",
    categories: ["WhipSkiMaroc"],
    context: "Shot, edited, published. 5M+ views organically.",
    views: "5M+ views",
    thumbnail: "/thumbnails/5m_whipski.jpg",
    videoUrl: "https://www.instagram.com/reel/DGAu4AGNfmX/embed",
    vertical: true,
  },
];

