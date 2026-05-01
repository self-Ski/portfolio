"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

type Category = "All" | "Brand Work" | "AI-Native" | "WhipSkiMaroc" | "Motion Graphics & 3D" | "Long Form";

interface WorkItem {
  title: string;
  subtitle?: string;
  categories: Category[];
  context: string;
  views?: string;
  thumbnail: string;
  videoUrl?: string;
  vertical?: boolean;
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

function getThumbnailSrc(item: { thumbnail: string; videoUrl?: string }): string {
  if (LOCAL_THUMBNAILS.has(item.thumbnail)) return item.thumbnail;
  const ytId = getYouTubeId(item.videoUrl);
  if (ytId) return `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
  return item.thumbnail;
}

const categories: Category[] = [
  "All",
  "Brand Work",
  "AI-Native",
  "WhipSkiMaroc",
  "Motion Graphics & 3D",
  "Long Form",
];

const categoryColors: Record<Category, string> = {
  "All": "",
  "Brand Work": "bg-blue-500/20 border-blue-400/20 text-blue-200",
  "AI-Native": "bg-purple-500/20 border-purple-400/20 text-purple-200",
  "WhipSkiMaroc": "bg-emerald-500/20 border-emerald-400/20 text-emerald-200",
  "Motion Graphics & 3D": "bg-amber-500/20 border-amber-400/20 text-amber-200",
  "Long Form": "bg-rose-500/20 border-rose-400/20 text-rose-200",
};

const works: WorkItem[] = [
  // Row 1: Al Marssa (col1), Hanoverian (col2), Jumia (col3)
  {
    title: "Al Marssa Restaurant Ad",
    categories: ["Brand Work"],
    context: "Shot and edited for KSTM agency. Restaurant ad for Al Marssa.",
    thumbnail: "/thumbnails/al-marssa.jpg",
    videoUrl: "https://www.youtube.com/embed/vK85P3rGbMA?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Hanoverian Ad",
    categories: ["Brand Work"],
    context: "Short-form ad. Edited in DaVinci Resolve.",
    thumbnail: "/thumbnails/haniverian.jpg",
    videoUrl: "https://www.youtube.com/embed/KOd6Suw8liQ?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Jumia Motion Graphics",
    categories: ["Motion Graphics & 3D"],
    context: "Product animation for Jumia. Built in Fusion.",
    thumbnail: "/thumbnails/Jumia.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7434972409256009729?compact=1",
  },
  // Row 2: Glovo (col1), iPhone 20 Ultra (col2), Garmin (col3)
  {
    title: "Glovo Motion Graphics",
    categories: ["Motion Graphics & 3D"],
    context: "Motion graphics for Glovo. 2D animation in Fusion.",
    thumbnail: "/thumbnails/glovo.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7412511103051759616?compact=1",
  },
  {
    title: "iPhone 20 Ultra Motion Graphics",
    subtitle: "Spec / parody — motion graphics showcase",
    categories: ["Motion Graphics & 3D"],
    context: "3D product concept. Modeled and animated in Fusion.",
    thumbnail: "/thumbnails/iphone_20_ultra.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7373839948182917120?compact=1",
  },
  {
    title: "Garmin Qatar Campaign Reel",
    categories: ["Brand Work"],
    context: "Edited for Garmin Qatar's Instagram. Ran as a paid Meta ad.",
    thumbnail: "/thumbnails/garmin.jpg",
    videoUrl: "https://www.youtube.com/embed/ayTs9GSkH0U?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  // Row 3: NaviGuide (col1), SkillCapped (col2), Fully Generated AI (col3)
  {
    title: "NaviGuide App Ad",
    categories: ["Brand Work"],
    context: "Short-form ad for NaviGuide. Edited in DaVinci Resolve.",
    thumbnail: "/thumbnails/naviguide.jpg",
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
    title: "AI-Native Sample — Higgsfield × ElevenLabs",
    categories: ["AI-Native"],
    context: "Cinematic AI character generation. Made in 20 minutes — Higgsfield, ElevenLabs, DaVinci Resolve.",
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
  // Long Form
  {
    title: "Car Reveal Vlog",
    categories: ["Long Form"],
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
    title: "WhipSkiMaroc — 5M+ Views",
    categories: ["WhipSkiMaroc"],
    context: "Shot, edited, published. 5M+ views organically.",
    views: "5M+ views",
    thumbnail: "/thumbnails/5m_whipski.jpg",
    videoUrl: "https://www.instagram.com/reel/DGAu4AGNfmX/embed",
    vertical: true,
  },
];

export default function Work() {
  const [active, setActive] = useState<Category>("All");
  const [playing, setPlaying] = useState<Set<string>>(new Set());

  const filtered = active === "All" ? works : works.filter((w) => w.categories.includes(active));

  const handlePlay = (title: string) => {
    setPlaying((prev) => new Set(prev).add(title));
  };

  return (
    <section id="work" className="py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-center text-foreground">
            Selected Work
          </h2>
        </FadeIn>

        {/* Filter tabs */}
        <FadeIn delay={0.1}>
          <div className="mt-12 flex flex-wrap justify-center gap-2 bg-card/50 backdrop-blur-md p-1.5 rounded-full w-fit mx-auto border border-border/50">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActive(cat); setPlaying(new Set()); }}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${active === cat
                  ? "text-[#f5f5f7]"
                  : "text-muted hover:text-foreground"
                  }`}
              >
                {active === cat && (
                  <motion.div
                    layoutId="filter-indicator"
                    className="absolute inset-0 bg-foreground rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Masonry Grid */}
        <div className="mt-12 flex flex-col lg:flex-row gap-6">
          {(() => {
            const cols: WorkItem[][] = [[], [], []];
            filtered.forEach((item, i) => cols[i % 3].push(item));
            return cols.map((col, colIdx) => (
              <div key={colIdx} className="flex-1 flex flex-col gap-6">
                <AnimatePresence mode="popLayout">
                  {col.map((item) => (
                    <motion.div
                      key={item.title}
                      layout
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="group relative rounded-[2rem] overflow-hidden bg-card border border-border transition-all duration-500 hover:scale-[1.01]"
                    >
                      {/* Thumbnail / Embed */}
                      <div className={`relative ${item.vertical ? "aspect-[9/16]" : "aspect-video"} bg-card z-10 overflow-hidden rounded-[2rem]`}>
                        {item.videoUrl && playing.has(item.title) ? (
                          <iframe
                            src={item.videoUrl + (item.videoUrl.includes("?") ? "&autoplay=1" : "?autoplay=1")}
                            className={`absolute border-0 ${item.videoUrl.includes("instagram.com")
                              ? "w-full h-[180%] -top-[12%] left-0"
                              : "inset-0 w-full h-full"
                              }`}
                            allowFullScreen
                            allow="autoplay"
                            title={item.title}
                            scrolling="no"
                          />
                        ) : item.videoUrl ? (
                          <button
                            type="button"
                            className="absolute inset-0 w-full h-full cursor-pointer bg-transparent"
                            onClick={() => handlePlay(item.title)}
                            aria-label={`Play ${item.title}`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getThumbnailSrc(item)}
                              alt={item.title}
                              className="absolute inset-0 w-full h-full object-cover"
                              loading="lazy"
                              onError={(e) => {
                                const img = e.currentTarget;
                                const ytId = getYouTubeId(item.videoUrl);
                                if (ytId && img.src.includes("maxresdefault")) {
                                  img.src = `https://img.youtube.com/vi/${ytId}/sddefault.jpg`;
                                } else if (ytId && !img.src.includes("youtube.com")) {
                                  img.src = `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
                                }
                              }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/10 transition-colors duration-300">
                              <div className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/25 group-hover:scale-110 transition-all duration-300">
                                <svg
                                  className="w-6 h-6 text-white ml-0.5"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </div>
                            </div>
                          </button>
                        ) : (
                          <div className="absolute inset-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={getThumbnailSrc(item)}
                              alt={item.title}
                              className="absolute inset-0 w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                        )}
                        {/* Overlays (Fade out gracefully when video plays) */}
                        <div className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${playing.has(item.title) ? 'opacity-0' : 'opacity-100'}`}>
                          {/* Category badges */}
                          <div className="absolute top-5 left-5 flex flex-wrap gap-2 pointer-events-auto">
                            {item.categories.map((cat) => (
                              <span key={cat} className={`px-3 py-1.5 backdrop-blur-[20px] bg-black/40 rounded-full text-[11px] font-medium tracking-wide text-white border border-white/10`}>
                                {cat}
                              </span>
                            ))}
                          </div>

                          {/* Views badge (Apple native style) */}
                          {item.views && (
                            <div className="absolute top-5 right-5 flex items-center gap-1.5 px-3 py-1.5 backdrop-blur-[20px] bg-black/40 rounded-full text-[11px] font-medium tracking-wide text-white border border-white/10 shadow-sm pointer-events-auto">
                              <svg className="w-3.5 h-3.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                              {item.views}
                            </div>
                          )}

                          {/* Title + description overlay */}
                          <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{item.title}</h3>
                              {item.subtitle && (
                                <p className="mt-1 text-xs italic text-white/60">{item.subtitle}</p>
                              )}

                              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                                <div className="overflow-hidden">
                                  <p className="pt-3 text-sm sm:text-base text-white/80 leading-relaxed font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-[50ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                                    {item.context}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ));
          })()}
        </div>
      </div>
    </section>
  );
}
