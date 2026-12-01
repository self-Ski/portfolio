"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "./FadeIn";

interface Brand {
  name: string;
  shortName: string;
  description: string;
  logo?: string;
  logoWidth?: number;
  logoHeight?: number;
  spritePosition?: "left" | "right";
}

const brands: Brand[] = [
  {
    name: "Dealership Accelerator",
    shortName: "DEALERSHIP ACCELERATOR",
    logo: "https://dealershipaccelerator.io/images/logo-white.png",
    logoWidth: 180,
    logoHeight: 42,
    description: "Video Editor & Creative Producer. Direct-response ads, VSLs, and sales videos for the US and Canadian markets.",
  },
  {
    name: "Garmin Qatar",
    shortName: "GARMIN",
    logo: "/logos/garmin.svg",
    logoWidth: 145,
    logoHeight: 52,
    description: "Global GPS and wearable tech brand. Edited multiple reels and ad creatives for their Qatar market - several ran as paid Meta ads.",
  },
  {
    name: "Mayfair",
    shortName: "MAYFAIR",
    logo: "/logos/mayfair-kstm.png",
    logoWidth: 176,
    logoHeight: 64,
    spritePosition: "left",
    description: "Edited short-form fashion ads and social content for Mayfair in Qatar.",
  },
  {
    name: "KSTM Marketing Agency",
    shortName: "KSTM",
    logo: "/logos/mayfair-kstm.png",
    logoWidth: 86,
    logoHeight: 76,
    spritePosition: "right",
    description: "Qatar-based marketing agency with 60+ clients - gyms, restaurants, travel centers. Produced video ads under their direction.",
  },
  {
    name: "SkillCapped",
    shortName: "SKILLCAPPED",
    logo: "https://ik.imagekit.io/skillcapped/general/choose-game/gs-sc-top-logo_dM_PcR6zQ.png?tr=w-630,h-100,c-force",
    logoWidth: 160,
    logoHeight: 32,
    description: "Wrote short-form scripts. SkillCapped, 500K+ subscribers.",
  },
  {
    name: "Carvertical",
    shortName: "CARVERTICAL",
    logo: "/logos/carvertical.svg",
    logoWidth: 160,
    logoHeight: 32,
    description: "Vehicle history report platform. Short-form ad hit ~1M organic views via WhipSkiMaroc.",
  },
];

export default function Brands() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="brands" className="py-12 sm:py-16 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-6 items-center">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="relative group flex items-center justify-center h-20 transition-opacity duration-300 opacity-60 hover:opacity-100 focus-visible:opacity-100 outline-offset-4"
                tabIndex={0}
                title={brand.name}
                onMouseEnter={() => setHovered(brand.shortName)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(brand.shortName)}
                onBlur={() => setHovered(null)}
              >
                {brand.spritePosition ? (
                  <span role="img" aria-label={brand.name} className="block max-w-full bg-no-repeat"
                    style={{ width: brand.logoWidth, height: brand.logoHeight, backgroundImage: `url(${brand.logo})`, backgroundSize: "200% auto", backgroundPosition: `${brand.spritePosition} center` }} />
                ) : brand.logo ? (
                  /* Original brand artwork; the two raster-only originals stay PNG. */
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={brand.logo} alt={brand.name} width={brand.logoWidth} height={brand.logoHeight}
                    loading="lazy" decoding="async" className="max-w-full object-contain brightness-0 invert"
                    style={{ width: brand.logoWidth, height: brand.logoHeight }} />
                ) : (
                  <span className="text-sm sm:text-base font-bold tracking-[0.15em] text-white select-none cursor-default">
                    {brand.shortName}
                  </span>
                )}

                <AnimatePresence>
                  {hovered === brand.shortName && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-64 p-4 rounded-2xl bg-[#1a1a1e] backdrop-blur-xl border border-white/10 shadow-2xl z-50 pointer-events-none hidden sm:block"
                    >
                      <p className="text-xs font-semibold text-white mb-1.5">{brand.name}</p>
                      <p className="text-[11px] leading-relaxed text-white/65">{brand.description}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
