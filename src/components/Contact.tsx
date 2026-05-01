"use client";

import FadeIn from "./FadeIn";

const contactLinks = [
  {
    label: "Email",
    value: "yahyaallaoui5@gmail.com",
    href: "mailto:yahyaallaoui5@gmail.com",
  },
  {
    label: "Phone",
    value: "+212 665 18 44 81",
    href: "tel:+212665184481",
  },
  {
    label: "Instagram",
    value: "@WhipSkiMaroc",
    href: "https://instagram.com/whipskimaroc",
  },
  {
    label: "LinkedIn",
    value: "Yahya Allaoui",
    href: "https://www.linkedin.com/in/john-allaoui/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
            Let's work together.
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-6 text-lg text-muted font-medium max-w-xl mx-auto">
            Remote worldwide. DaVinci Resolve, Fusion, Higgsfield, Seedance 2.0. Short-form, long-form, motion graphics, AI video.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between p-6 rounded-2xl bg-card border border-border hover:bg-card-hover transition-colors duration-300"
              >
                <span className="text-sm font-semibold text-muted">{link.label}</span>
                <span className="text-[15px] font-medium text-foreground">
                  {link.value}
                </span>
              </a>
            ))}
          </div>
        </FadeIn>

        {/* Big CTA */}
        <FadeIn delay={0.3}>
          <div className="mt-16">
            <a
              href="mailto:yahyaallaoui5@gmail.com"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#f5f5f7] bg-foreground rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              Start a Project
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Footer */}
      <div className="mt-32 text-center pb-8">
        <div className="h-px w-full max-w-xs mx-auto bg-border mb-8" />
        <p className="text-xs text-muted font-medium tracking-wide">
          &copy; {new Date().getFullYear()} YAHYA ALLAOUI. ALL RIGHTS RESERVED.
        </p>
      </div>
    </section>
  );
}
