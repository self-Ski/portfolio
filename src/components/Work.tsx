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
    title: "Garmin Qatar Campaign Reel",
    category: "Brand Work",
    context: "Edited for Garmin Qatar's official Instagram. Selected for paid Meta ad rotation.",
    views: "5.1M views",
    thumbnail: "/thumbnails/garmin.jpg",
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
    context: "Short-form ad creative for Carvertical. Optimized for social conversion.",
    thumbnail: "/thumbnails/carvertical.jpg",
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
  },
  {
    title: "3D Logo Animation",
    category: "Motion Graphics & 3D",
    context: "3D logo reveal built in DaVinci Resolve Fusion. Used across brand deliverables.",
    thumbnail: "/thumbnails/3d-logo.jpg",
  },
  {
    title: "Motion Graphics Pack",
    category: "Motion Graphics & 3D",
    context: "Custom motion graphics and lower thirds. Built in Fusion for reusable deployment.",
    thumbnail: "/thumbnails/motion-pack.jpg",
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

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group bg-card rounded-md overflow-hidden border border-border hover:border-white/20 transition-all duration-300 hover:scale-[1.02]"
              >
                {/* Thumbnail placeholder */}
                <div className="relative aspect-video bg-gradient-to-br from-white/5 to-white/[0.02] overflow-hidden">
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
