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
    href: "https://linkedin.com/in/yahyaallaoui",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Open to remote work worldwide
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-6 text-muted text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            Available for creators, agencies, and brands. Short-form, long-form, motion graphics,
            AI-augmented workflows. Based in Marrakech, working globally.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between p-5 rounded-md border border-border hover:border-white/20 hover:bg-white/[0.03] transition-all duration-200"
              >
                <span className="text-xs uppercase tracking-widest text-muted">{link.label}</span>
                <span className="text-sm font-medium text-white group-hover:text-accent transition-colors duration-200">
                  {link.value}
                </span>
              </a>
            ))}
          </div>
        </FadeIn>

        {/* Big CTA */}
        <FadeIn delay={0.3}>
          <div className="mt-14">
            <a
              href="mailto:yahyaallaoui5@gmail.com"
              className="inline-block px-10 py-4 bg-white text-black text-sm font-semibold rounded-md hover:bg-white/90 transition-colors duration-200"
            >
              Get in touch
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Footer */}
      <div className="mt-24 text-center">
        <p className="text-xs text-muted/50">
          &copy; 2026 Yahya Allaoui — Marrakech, Morocco
        </p>
      </div>
    </section>
  );
}
