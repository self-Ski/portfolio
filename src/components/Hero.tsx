"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stats = [
  { value: "5M+", label: "views on a single reel" },
  { value: "130K+", label: "followers on WhipSkiMaroc" },
  { value: "30+", label: "brands edited across MENA" },
];

export default function Hero() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="relative z-20 max-w-5xl mx-auto text-center mt-12">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl sm:text-8xl lg:text-[9rem] font-semibold tracking-tighter leading-none text-foreground"
        >
          Yahya Allaoui.
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-2xl sm:text-3xl lg:text-4xl text-muted font-medium tracking-tight"
        >
          Video Editor. <span className="text-foreground">AI Workflows.</span>
        </motion.p>

        {/* Sub-tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-lg sm:text-xl text-muted/80 leading-relaxed max-w-2xl mx-auto"
        >
          Edited brand campaigns for Garmin Qatar and Mayfair. Wrote scripts for SkillCapped. Built WhipSkiMaroc to 130K followers, partnered with Carvertical. Based in Marrakech, available worldwide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="mailto:yahyaallaoui5@gmail.com"
            className="px-8 py-4 bg-foreground text-[#f5f5f7] text-sm sm:text-base font-semibold rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:scale-[1.02] active:scale-95 transition-all duration-300"
          >
            Get in touch
          </a>
          {/* Desktop: open modal */}
          <button
            onClick={() => {
              if (window.innerWidth < 768) {
                window.open("/CV_Yahya_Allaoui_EN.pdf", "_blank");
              } else {
                setCvOpen(true);
              }
            }}
            className="px-8 py-4 bg-transparent text-foreground text-sm sm:text-base font-medium rounded-full hover:bg-foreground/5 active:scale-95 transition-all duration-300 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            View CV
          </button>
        </motion.div>

        {/* CV Modal */}
        <AnimatePresence>
          {cvOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 bg-black/10 backdrop-blur-[20px] z-50"
                onClick={() => setCvOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ type: "spring", bounce: 0, duration: 0.6 }}
                className="fixed inset-4 sm:inset-10 md:inset-20 z-50 flex flex-col bg-card rounded-[2rem] shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_30px_60px_rgba(0,0,0,0.12)] overflow-hidden"
              >
                {/* Modal header */}
                <div className="flex items-center justify-between px-6 py-3 bg-card border-b border-black/[0.04] z-10">
                  <span className="text-[13px] font-semibold tracking-wide text-foreground">CV — Yahya Allaoui</span>
                  <div className="flex items-center gap-2">
                    <a
                      href="/CV_Yahya_Allaoui_EN.pdf"
                      download
                      className="flex items-center justify-center w-8 h-8 bg-foreground/[0.04] text-foreground rounded-full hover:bg-foreground/10 transition-colors"
                      title="Download PDF"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </a>
                    <button
                      onClick={() => setCvOpen(false)}
                      className="flex items-center justify-center w-8 h-8 bg-foreground/[0.04] text-foreground rounded-full hover:bg-foreground/10 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
                {/* PDF embed */}
                <div className="flex-1 bg-black/5">
                  <iframe
                    src="/CV_Yahya_Allaoui_EN.pdf#toolbar=0&navpanes=0&scrollbar=0"
                    className="w-full h-full border-0"
                    title="CV — Yahya Allaoui"
                  />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 max-w-4xl mx-auto"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter text-foreground">
                {stat.value}
              </div>
              <div className="mt-3 text-[13px] sm:text-sm text-muted font-medium tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
