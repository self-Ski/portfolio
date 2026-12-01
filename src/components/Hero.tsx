"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";



export default function Hero() {
  const [cvOpen, setCvOpen] = useState(false);
  const cvDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!cvOpen) return;
    const node = cvDialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    node?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node?.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [cvOpen]);

  return (
    <section className="relative flex items-center justify-center px-6 pt-24 pb-8 sm:pt-28 sm:pb-10">
      <div className="relative z-20 max-w-5xl mx-auto text-center">
        {/* Name */}
        <motion.h1
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tighter leading-none text-foreground"
        >
          Yahya Allaoui.
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-xl sm:text-2xl text-muted font-medium tracking-tight"
        >
          Video Editor &amp; <span className="text-foreground">Creative Producer.</span>
        </motion.p>

        {/* Sub-tagline */}
        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-base text-muted leading-relaxed max-w-2xl mx-auto"
        >
          I build videos around what makes people watch—and what makes them buy. Recent work at Dealership Accelerator, with AI-assisted production, motion graphics, and sound design. Based in Marrakech, working remotely.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-6"
        >
          <a
            href="#contact"
            className="px-8 py-4 bg-foreground text-background text-sm sm:text-base font-semibold rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:scale-[1.02] active:scale-95 transition-all duration-300"
          >
            Contact me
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
                initial={false}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 bg-black/60 backdrop-blur-[20px] z-50"
                onClick={() => setCvOpen(false)}
              />
              <motion.dialog
                ref={cvDialog}
                aria-label="CV - Yahya Allaoui"
                onCancel={() => setCvOpen(false)}
                initial={false}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ type: "spring", bounce: 0, duration: 0.6 }}
                className="fixed inset-4 sm:inset-10 md:inset-20 m-0 w-auto h-auto max-w-none max-h-none z-50 flex flex-col bg-card text-foreground rounded-[2rem] shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_30px_60px_rgba(0,0,0,0.12)] overflow-hidden backdrop:bg-black/70"
              >
                {/* Modal header */}
                <div className="flex items-center justify-between px-6 py-3 bg-card z-10">
                  <span className="text-[13px] font-semibold tracking-wide text-foreground">CV - Yahya Allaoui</span>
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
                      aria-label="Close CV"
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
                    title="CV - Yahya Allaoui"
                  />
                </div>
              </motion.dialog>
            </>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
