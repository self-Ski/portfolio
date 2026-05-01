"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

type Category = "All" | "Brand Work" | "AI-Native" | "WhipSkiMaroc" | "Motion Graphics & 3D";

interface WorkItem {
  title: string;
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

const categories: Category[] = [
  "All",
  "Brand Work",
  "AI-Native",
  "WhipSkiMaroc",
  "Motion Graphics & 3D",
];

const categoryColors: Record<Category, string> = {
  "All": "",
  "Brand Work": "bg-blue-500/20 border-blue-400/20 text-blue-200",
  "AI-Native": "bg-purple-500/20 border-purple-400/20 text-purple-200",
  "WhipSkiMaroc": "bg-emerald-500/20 border-emerald-400/20 text-emerald-200",
  "Motion Graphics & 3D": "bg-amber-500/20 border-amber-400/20 text-amber-200",
};

const works: WorkItem[] = [
  // Row 1: Al Marssa (col1), Hanoverian (col2), Jumia (col3)
  {
    title: "Al Marssa Restaurant Ad",
    categories: ["Brand Work"],
    context: "Restaurant advertising spot for Al Marssa, produced under KSTM.",
    thumbnail: "/thumbnails/al-marssa.jpg",
    videoUrl: "https://www.youtube.com/embed/vK85P3rGbMA?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Hanoverian Ad",
    categories: ["Brand Work"],
    context: "Ad spot produced for Hanoverian.",
    thumbnail: "/thumbnails/haniverian.jpg",
    videoUrl: "https://www.youtube.com/embed/KOd6Suw8liQ?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Jumia Motion Graphics",
    categories: ["Motion Graphics & 3D"],
    context: "Motion graphics showcase shared on LinkedIn.",
    thumbnail: "/thumbnails/Jumia.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7434972409256009729?compact=1",
  },
  // Row 2: Glovo (col1), iPhone 20 Ultra (col2), Garmin (col3)
  {
    title: "Glovo Motion Graphics",
    categories: ["Motion Graphics & 3D"],
    context: "Motion graphics showcase shared on LinkedIn.",
    thumbnail: "/thumbnails/glovo.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7412511103051759616?compact=1",
  },
  {
    title: "iPhone 20 Ultra Motion Graphics",
    categories: ["Motion Graphics & 3D"],
    context: "Motion graphics showcase shared on LinkedIn.",
    thumbnail: "/thumbnails/iphone_20_ultra.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7373839948182917120?compact=1",
  },
  {
    title: "Garmin Qatar Campaign Reel",
    categories: ["Brand Work"],
    context: "Edited for Garmin Qatar's official Instagram. Selected for paid Meta ad rotation.",
    thumbnail: "/thumbnails/garmin.jpg",
    videoUrl: "https://www.youtube.com/embed/ayTs9GSkH0U?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  // Row 3: WhipSkiMaroc Viral (col1), SkillCapped (col2), Fully Generated AI (col3)
  {
    title: "WhipSkiMaroc Viral Reel",
    categories: ["WhipSkiMaroc"],
    context: "Peak reel reaching 5M+ views. Shot, edited, and published independently.",
    views: "5M+ views",
    thumbnail: "/thumbnails/whipski-viral.jpg",
    videoUrl: "https://www.instagram.com/reel/DGAu4AGNfmX/embed",
    vertical: true,
  },
  {
    title: "SkillCapped Script & Content Strategy",
    categories: ["Brand Work"],
    context: "Wrote scripts, directed content strategy for SkillCapped's 500K+ subscriber channel.",
    views: "200K+ views",
    thumbnail: "/thumbnails/skillcapped.jpg",
    videoUrl: "https://www.youtube.com/embed/2ohuCKrk_yM?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Fully Generated with AI — No Real Person, No Edits",
    categories: ["AI-Native"],
    context: "AI-generated video using Higgsfield. No real person — fully AI-generated.",
    thumbnail: "/thumbnails/ai-lifestyle.jpg",
    videoUrl: "https://www.youtube.com/embed/UUsMPv-Z4ac?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  // Row 4: WhipSkiMaroc Motion Graphics (col1), Carvertical (col2), Mayfair (col3)
  {
    title: "WhipSkiMaroc Motion Graphics",
    categories: ["WhipSkiMaroc", "Motion Graphics & 3D"],
    context: "Motion graphics content for WhipSkiMaroc YouTube channel.",
    views: "360K+ views",
    thumbnail: "/thumbnails/whipski-motion.jpg",
    videoUrl: "https://www.youtube.com/embed/X-l0LB6qY48?modestbranding=1&rel=0&controls=1&showinfo=0",
  },
  {
    title: "Carvertical Ad Spot",
    categories: ["Brand Work", "WhipSkiMaroc"],
    context: "Short-form ad for Carvertical. Nearly 1M organic views.",
    views: "~1M views",
    thumbnail: "/thumbnails/carvertical.jpg",
    videoUrl: "https://www.instagram.com/reel/DKKD5zWImeO/embed",
    vertical: true,
  },
  {
    title: "Mayfair Ad",
    categories: ["Brand Work"],
    context: "Campaign video for Mayfair. Full post-production and color grading.",
    thumbnail: "/thumbnails/mayfair.jpg",
    videoUrl: "https://www.youtube.com/embed/-6nBUsHj6Bg?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  // Row 5: WhipSkiMaroc Short (col1)
  {
    title: "WhipSkiMaroc Short",
    categories: ["WhipSkiMaroc"],
    context: "Original short-form content for WhipSkiMaroc channel.",
    views: "2.3M+ views",
    thumbnail: "/thumbnails/whipski-short.jpg",
    videoUrl: "https://www.youtube.com/embed/fHfJXEMEej8?modestbranding=1&rel=0&controls=1&showinfo=0",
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
                onClick={() => setActive(cat)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                  active === cat
                    ? "text-background"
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

        <p className="mt-8 text-center text-sm text-muted/60 italic">
          Some videos lack background music per client&apos;s request.
        </p>

        {/* Masonry Grid */}
        <div className="mt-6 flex flex-col lg:flex-row gap-6">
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
                      className={`absolute border-0 ${
                        item.videoUrl.includes("instagram.com")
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
                      {getYouTubeId(item.videoUrl) ? (
                        <img
                          src={`https://img.youtube.com/vi/${getYouTubeId(item.videoUrl)}/maxresdefault.jpg`}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            const img = e.currentTarget;
                            if (!img.src.includes("sddefault")) {
                              img.src = `https://img.youtube.com/vi/${getYouTubeId(item.videoUrl)}/sddefault.jpg`;
                            }
                          }}
                        />
                      ) : (
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                        />
                      )}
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
                        src={item.thumbnail}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                  {/* Category badges */}
                  <div className="absolute top-5 left-5 z-20 flex flex-wrap gap-2">
                    {item.categories.map((cat) => (
                      <span key={cat} className={`px-3 py-1.5 backdrop-blur-[20px] bg-black/40 rounded-full text-[11px] font-medium tracking-wide text-white`}>
                        {cat}
                      </span>
                    ))}
                  </div>

                  {/* Title + description overlay */}
                  <div className="absolute inset-0 z-10 p-8 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end">
                    <motion.div 
                      initial={{ y: 10, opacity: 0 }} 
                      whileInView={{ y: 0, opacity: 1 }} 
                      transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    >
                      <h3 className="text-2xl font-bold tracking-tight text-white mb-2">{item.title}</h3>
                      {item.views && (
                        <p className="inline-block px-3 py-1 bg-white/20 backdrop-blur-[20px] rounded-full text-xs font-semibold text-white mb-3">{item.views}</p>
                      )}
                      <p className="text-base text-white/80 leading-relaxed font-medium">
                        {item.context}
                      </p>
                    </motion.div>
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
