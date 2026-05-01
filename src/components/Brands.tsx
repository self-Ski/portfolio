"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

const brands = [
  {
    name: "Garmin Qatar",
    shortName: "GARMIN",
    description: "Global GPS and wearable tech brand. Edited multiple reels and ad creatives for their Qatar market — several ran as paid Meta ads.",
  },
  {
    name: "Mayfair",
    shortName: "MAYFAIR",
    description: "One of the biggest clothing brands in Qatar. Main editor — handle all their video content.",
  },
  {
    name: "KSTM Marketing Agency",
    shortName: "KSTM",
    description: "Qatar-based marketing agency with 60+ clients — gyms, restaurants, travel centers. Produced video ads under their direction.",
  },
  {
    name: "SkillCapped",
    shortName: "SKILLCAPPED",
    description: "Valorant coaching channel, 500K+ subscribers. Wrote scripts and directed short-form content strategy.",
  },
  {
    name: "Carvertical",
    shortName: "CARVERTICAL",
    description: "Vehicle history report platform. Short-form ad hit ~1M organic views via WhipSkiMaroc.",
  },
];

export default function Brands() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="brands" className="py-24 sm:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="flex items-center justify-center mb-16">
            <p className="text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Trusted By
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-10 items-center">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="relative group flex items-center justify-center h-12 transition-opacity duration-300 opacity-50 hover:opacity-100"
                onMouseEnter={() => setHovered(brand.shortName)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className="text-sm sm:text-base font-bold tracking-[0.15em] text-foreground select-none cursor-default">
                  {brand.shortName}
                </span>

                <AnimatePresence>
                  {hovered === brand.shortName && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-64 p-4 rounded-2xl bg-card backdrop-blur-xl border border-border shadow-2xl z-50 pointer-events-none hidden sm:block"
                    >
                      <p className="text-xs font-semibold text-foreground mb-1.5">{brand.name}</p>
                      <p className="text-[11px] leading-relaxed text-muted">{brand.description}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Divider */}
        <div className="mt-24 h-px bg-border/50 max-w-sm mx-auto" />
      </div>
    </section>
  );
}
