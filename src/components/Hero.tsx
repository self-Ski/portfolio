"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "5M+", label: "views on a single reel" },
  { value: "130K+", label: "followers on WhipSkiMaroc" },
  { value: "500K+", label: "subs on SkillCapped" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="relative z-20 max-w-5xl mx-auto text-center mt-12">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-none text-foreground"
        >
          Yahya Allaoui.
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-xl sm:text-2xl md:text-3xl text-muted font-medium tracking-tight"
        >
          Video Editor. <span className="text-foreground">AI Workflows.</span>
        </motion.p>

        {/* Sub-tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-base sm:text-lg text-muted/60 max-w-2xl mx-auto"
        >
          Edited for Garmin Qatar, SkillCapped, Carvertical, and Mayfair. Built WhipSkiMaroc to 130K followers. Based in Marrakech, available worldwide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="mailto:yahyaallaoui5@gmail.com"
            className="px-8 py-3.5 bg-foreground text-background text-base font-semibold rounded-full hover:scale-[1.02] active:scale-95 transition-transform duration-300"
          >
            Get in touch
          </a>
          <a
            href="/CV_Yahya_Allaoui_EN.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-transparent text-foreground text-base font-medium rounded-full hover:bg-white/10 active:scale-95 transition-all duration-300"
          >
            Download CV &rarr;
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 flex flex-wrap justify-center gap-12 sm:gap-24"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
                {stat.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm text-muted font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
