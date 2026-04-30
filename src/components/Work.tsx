"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

type Category = "All" | "Brand Work" | "AI-Native" | "WhipSkiMaroc" | "Motion Graphics & 3D";

interface WorkItem {
  title: string;
  category: Category;
  context: string;
  views?: string;
  thumbnail: string;
  videoUrl?: string;
  vertical?: boolean;
}

const categories: Category[] = [
  "All",
  "Brand Work",
  "AI-Native",
  "WhipSkiMaroc",
  "Motion Graphics & 3D",
];

const works: WorkItem[] = [
  {
    title: "Al Marssa Restaurant Ad",
    category: "Brand Work",
    context: "Restaurant advertising spot for Al Marssa, produced under KSTM.",
    thumbnail: "/thumbnails/al-marssa.jpg",
    videoUrl: "https://www.youtube.com/embed/vK85P3rGbMA?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Jumia Motion Graphics",
    category: "Motion Graphics & 3D",
    context: "Motion graphics showcase shared on LinkedIn.",
    thumbnail: "/thumbnails/linkedin-motion.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7434972409256009729?compact=1",
  },
  {
    title: "Garmin Qatar Campaign Reel",
    category: "Brand Work",
    context: "Edited for Garmin Qatar's official Instagram. Selected for paid Meta ad rotation.",
    views: "5.1M views",
    thumbnail: "/thumbnails/garmin.jpg",
    videoUrl: "https://www.youtube.com/embed/ayTs9GSkH0U?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "Mayfair Brand Video",
    category: "Brand Work",
    context: "Campaign video for Mayfair. Full post-production and color grading.",
    thumbnail: "/thumbnails/mayfair.jpg",
  },
  {
    title: "SkillCapped YouTube Edit",
    category: "Brand Work",
    context: "Edited long-form educational content for SkillCapped's 500K+ subscriber channel.",
    views: "500K+ subs",
    thumbnail: "/thumbnails/skillcapped.jpg",
  },
  {
    title: "Carvertical Ad Spot",
    category: "Brand Work",
    context: "Short-form ad for Carvertical. Nearly 1M organic views.",
    views: "~1M views",
    thumbnail: "/thumbnails/carvertical.jpg",
    videoUrl: "https://www.instagram.com/reel/DKKD5zWImeO/embed",
    vertical: true,
  },
  {
    title: "AI Lifestyle Concept",
    category: "AI-Native",
    context: "AI-generated video concept using Kling and Seedance 2.0. Full creative direction.",
    thumbnail: "/thumbnails/ai-lifestyle.jpg",
  },
  {
    title: "AI Product Visualization",
    category: "AI-Native",
    context: "Product visualization using AI image generation and video synthesis workflows.",
    thumbnail: "/thumbnails/ai-product.jpg",
  },
  {
    title: "WhipSkiMaroc Highlights",
    category: "WhipSkiMaroc",
    context: "Original content for WhipSkiMaroc channel. 130K+ followers built organically.",
    views: "130K+ followers",
    thumbnail: "/thumbnails/whipski-highlights.jpg",
  },
  {
    title: "WhipSkiMaroc Viral Reel",
    category: "WhipSkiMaroc",
    context: "Peak reel reaching 5M+ views. Shot, edited, and published independently.",
    views: "5M+ views",
    thumbnail: "/thumbnails/whipski-viral.jpg",
    videoUrl: "https://www.instagram.com/reel/DGAu4AGNfmX/embed",
    vertical: true,
  },
  {
    title: "WhipSkiMaroc Short",
    category: "WhipSkiMaroc",
    context: "Original short-form content for WhipSkiMaroc channel.",
    views: "2.3M+ views",
    thumbnail: "/thumbnails/whipski-short.jpg",
    videoUrl: "https://www.youtube.com/embed/fHfJXEMEej8?modestbranding=1&rel=0&controls=1&showinfo=0",
    vertical: true,
  },
  {
    title: "LinkedIn Motion Reel 2",
    category: "Motion Graphics & 3D",
    context: "Motion graphics showcase shared on LinkedIn.",
    thumbnail: "/thumbnails/linkedin-motion-2.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7412511103051759616?compact=1",
  },
  {
    title: "LinkedIn Motion Reel 3",
    category: "Motion Graphics & 3D",
    context: "Motion graphics showcase shared on LinkedIn.",
    thumbnail: "/thumbnails/linkedin-motion-3.jpg",
    videoUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7373839948182917120?compact=1",
  },
];

export default function Work() {
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? works : works.filter((w) => w.category === active);

  return (
    <section id="work" className="py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-center">
            Selected Work
          </h2>
        </FadeIn>

        {/* Filter tabs */}
        <FadeIn delay={0.1}>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 text-sm rounded-md transition-all duration-200 ${
                  active === cat
                    ? "bg-white text-black font-semibold"
                    : "text-muted hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        <p className="mt-8 text-center text-sm text-muted/60 italic">
          Some videos lack background music per client&apos;s request.
        </p>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)] [grid-auto-flow:dense]">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className={`group bg-card rounded-md overflow-hidden border border-border hover:border-white/20 transition-all duration-300 hover:scale-[1.02] flex flex-col ${item.vertical ? "row-span-2" : ""}`}
              >
                {/* Thumbnail / Embed */}
                <div className={`relative ${item.vertical ? "flex-1 min-h-0" : "aspect-video"} bg-gradient-to-br from-white/5 to-white/[0.02] overflow-hidden`}>
                  {item.videoUrl ? (
                    <iframe
                      src={item.videoUrl}
                      className={`absolute border-0 ${
                        item.videoUrl.includes("instagram.com")
                          ? "w-full h-[180%] -top-[12%] left-0"
                          : "inset-0 w-full h-full"
                      }`}
                      allowFullScreen
                      title={item.title}
                      scrolling="no"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                        <svg
                          className="w-5 h-5 text-white/70 ml-0.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}
                  {item.views && (
                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 rounded text-xs text-white/80 backdrop-blur-sm">
                      {item.views}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <p className="text-xs uppercase tracking-widest text-muted/60 mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-base font-semibold leading-tight">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{item.context}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
